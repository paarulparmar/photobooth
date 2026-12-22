// Udaipur Photobooth server. Needs Node 18 or newer and nothing else.  Run: node server.js
const http = require("http"), fs = require("fs"), path = require("path"), crypto = require("crypto");

// Read settings from .env if it exists
try { for (const l of fs.readFileSync(path.join(__dirname, ".env"), "utf8").split(/\r?\n/)) { const m = l.match(/^\s*([A-Z_]+)\s*=\s*(.*?)\s*$/); if (m && m[2] && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, ""); } } catch {}
const E = process.env, PORT = +E.PORT || 3000, PUB = path.join(__dirname, "public");
const DATA = path.resolve(__dirname, E.DATA_DIR || "data"), UP = path.join(DATA, "uploads");
fs.mkdirSync(UP, { recursive: true });

let PIN = E.ADMIN_PIN;
if (!PIN) { // no PIN chosen yet: make a private one and remember it
  const f = path.join(DATA, "admin-pin.txt");
  try { PIN = fs.readFileSync(f, "utf8").trim(); } catch {}
  if (!PIN) { PIN = String(crypto.randomInt(1e7, 1e8)); fs.writeFileSync(f, PIN, { mode: 0o600 }); }
  console.log(`Admin PIN: ${PIN}  (set ADMIN_PIN in .env to choose your own)`);
}
const AI = !!(E.OPENAI_API_KEY && E.AI_EVENT_CODE);

const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".jpg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".xml": "application/xml", ".txt": "text/plain; charset=utf-8" };
const SEC = {
  "X-Content-Type-Options": "nosniff", "Referrer-Policy": "strict-origin-when-cross-origin", "X-Frame-Options": "SAMEORIGIN",
  "Content-Security-Policy": "default-src 'self'; img-src 'self' data: blob:; style-src 'self' 'unsafe-inline'; frame-src https://www.google.com https://maps.google.com; object-src 'none'; base-uri 'self'; form-action 'self'",
};
const OLD = { "/home": "/", "/index": "/", "/photobooth": "/about", "/inquiry-services-page": "/book-online" }; // addresses from the Wix site

const err = (code, msg) => Object.assign(new Error(msg), { code });
const json = (res, code, d, h = {}) => { res.writeHead(code, { "Content-Type": "application/json", "Cache-Control": "no-store", ...SEC, ...h }); res.end(JSON.stringify(d)); };
const body = (req, max) => new Promise((ok, no) => {
  const parts = []; let n = 0, over = false;
  req.on("data", c => { n += c.length; if (n > max) { over = true; parts.length = 0; } else if (!over) parts.push(c); });
  req.on("end", () => over ? no(err(413, "That's too large.")) : ok(Buffer.concat(parts))); req.on("error", no);
});
const parse = async (req, max = 2e4) => {
  if (!/^application\/json/.test(req.headers["content-type"] || "")) throw err(415, "Unsupported request.");
  let d; try { d = JSON.parse(await body(req, max)); } catch (e) { throw e.code ? e : err(400, "Unreadable request."); }
  if (!d || typeof d !== "object" || Array.isArray(d)) throw err(400, "Unreadable request."); return d;
};
const ip = req => (E.TRUST_PROXY === "1" && (req.headers["x-forwarded-for"] || "").split(",").pop().trim()) || req.socket.remoteAddress;

const hits = new Map();
const limit = (key, max, mins) => { const now = Date.now(), a = (hits.get(key) || []).filter(t => t > now - mins * 6e4); if (a.length >= max) throw err(429, "Too many tries. Please wait a few minutes."); a.push(now); hits.set(key, a); };
setInterval(() => { const old = Date.now() - 36e5; for (const [k, a] of hits) if (a[a.length - 1] < old) hits.delete(k); for (const [k, j] of jobs) if (j.at < old) jobs.delete(k); for (const [k, t] of sessions) if (t < Date.now()) sessions.delete(k); }, 6e5).unref();

const file = n => path.join(DATA, n);
const lines = n => { try { return fs.readFileSync(file(n), "utf8").split("\n").filter(Boolean).flatMap(l => { try { return [JSON.parse(l)]; } catch { return []; } }); } catch { return []; } };
const append = (n, d) => fs.appendFileSync(file(n), JSON.stringify(d) + "\n");
const photos = () => { try { return JSON.parse(fs.readFileSync(file("photos.json"), "utf8")); } catch { return []; } };
const savePhotos = p => { fs.writeFileSync(file("photos.tmp"), JSON.stringify(p, null, 1)); fs.renameSync(file("photos.tmp"), file("photos.json")); };

const sessions = new Map();
const same = (a, b) => { const h = s => crypto.createHash("sha256").update(String(s)).digest(); return crypto.timingSafeEqual(h(a), h(b)); };
const token = req => ((req.headers.cookie || "").match(/(?:^|;\s*)upb=([a-f0-9]{64})/) || [])[1];
const admin = req => { if (!((sessions.get(token(req)) || 0) > Date.now())) throw err(401, "Please sign in."); };
const cookie = (req, v, age) => ({ "Set-Cookie": `upb=${v}; HttpOnly; SameSite=Strict; Path=/; Max-Age=${age}${req.headers["x-forwarded-proto"] === "https" ? "; Secure" : ""}` });

const need = { booking: { booth: 40, boothName: 80, duration: 20, date: 10, time: 5, city: 40, venue: 120, name: 80, phone: 20, notes: 800 }, contact: { first: 60, last: 60, email: 120, subject: 120, message: 3000 } };
const optional = new Set(["notes", "last", "subject", "boothName"]);
const clean = (kind, d) => {
  const o = { id: crypto.randomUUID(), at: new Date().toISOString() };
  for (const [k, max] of Object.entries(need[kind])) { const v = typeof d[k] === "string" ? d[k].trim().slice(0, max) : ""; if (!v && !optional.has(k)) throw err(400, "Some details are missing."); o[k] = v; }
  if (kind === "booking" && (!/^\d{4}-\d\d-\d\d$/.test(o.date) || o.phone.replace(/\D/g, "").length < 10)) throw err(400, "Check the date and phone number.");
  if (kind === "contact" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(o.email)) throw err(400, "Check the email address.");
  return o;
};

/* ---------- AI portraits (optional) ---------- */
const jobs = new Map();
const KEEP = "Keep each person's face, identity, skin tone and expression recognisable and natural. Keep the same number of people. ";
const PROMPTS = {
  royal: KEEP + "Turn this photo into a photorealistic royal portrait in the style of old Mewar: fine Rajasthani royal clothing and jewellery, a carved palace interior, warm lamplight, rich reds and golds.",
  magazine: KEEP + "Turn this photo into a polished fashion editorial portrait with elegant Indian evening wear, studio lighting and a simple backdrop. No text or logos.",
  cyber: KEEP + "Turn this photo into a photorealistic cyberpunk portrait on a neon-lit futuristic city street at night, with magenta and cyan light and futuristic Indian-inspired clothing. No text or logos.",
  film: KEEP + "Turn this photo into a still from a 1960s Indian film: period clothing and hair, soft studio lighting, warm faded colour and gentle film grain. No text.",
};
async function runAI(job, theme, buf) {
  try {
    const f = new FormData();
    f.append("model", E.IMAGE_MODEL || "gpt-image-2.5-flare"); f.append("prompt", PROMPTS[theme]);
    f.append("size", "1024x1536"); f.append("quality", E.IMAGE_QUALITY || "medium"); f.append("output_format", "jpeg");
    f.append("image[]", new Blob([buf], { type: "image/jpeg" }), "guest.jpg");
    const r = await fetch("https://api.openai.com/v1/images/edits", { method: "POST", headers: { Authorization: "Bearer " + E.OPENAI_API_KEY }, body: f, signal: AbortSignal.timeout(2e5) });
    const d = await r.json().catch(() => ({})), b = d.data && d.data[0] && d.data[0].b64_json;
    if (!r.ok || !b) { console.error("OpenAI error", r.status, d.error && d.error.message); throw 0; }
    Object.assign(job, { status: "completed", image: "data:image/jpeg;base64," + b });
  } catch (e) { if (e) console.error("AI job failed:", e.message); Object.assign(job, { status: "failed", error: "The portrait couldn't be created. Try another photo." }); }
}

async function api(req, res, url) {
  const p = url.pathname, m = req.method, who = ip(req);
  if (m === "GET" && p === "/api/config") return json(res, 200, { ok: true, ai: AI });
  if (m === "GET" && p === "/api/gallery") return json(res, 200, { photos: photos().map(x => ({ ...x, src: "/uploads/" + x.file })) });
  const form = p.match(/^\/api\/(booking|contact)$/);
  if (m === "POST" && form) {
    limit("form" + who, 10, 15); const d = await parse(req);
    if (!d.website) append(form[1] + "s.jsonl", clean(form[1], d)); // hidden field filled in = spam bot
    return json(res, 200, { ok: true });
  }
  if (m === "POST" && p === "/api/ai") {
    if (!AI) throw err(404, "AI portraits are switched off."); limit("ai" + who, 12, 15);
    const d = await parse(req, 8e6); if (!same(d.code, E.AI_EVENT_CODE)) throw err(403, "That event code isn't right.");
    const im = /^data:image\/jpeg;base64,([A-Za-z0-9+/=]+)$/.exec(d.image || ""); if (!im || !Object.hasOwn(PROMPTS, d.theme)) throw err(400, "Choose a photo and a theme.");
    const id = crypto.randomUUID(), job = { status: "working", at: Date.now() }; jobs.set(id, job); runAI(job, d.theme, Buffer.from(im[1], "base64"));
    return json(res, 202, { job: id });
  }
  if (m === "GET" && p.startsWith("/api/ai/")) { const j = jobs.get(p.slice(8)); if (!j) throw err(404, "That portrait has expired."); return json(res, 200, j); }
  if (m === "POST" && p === "/api/admin/login") {
    limit("pin" + who, 6, 15); const d = await parse(req); if (!same(d.pin, PIN)) throw err(403, "Wrong PIN. Try again.");
    hits.delete("pin" + who); const t = crypto.randomBytes(32).toString("hex"); sessions.set(t, Date.now() + 288e5); return json(res, 200, { ok: true }, cookie(req, t, 28800));
  }
  if (m === "POST" && p === "/api/admin/logout") { sessions.delete(token(req)); return json(res, 200, { ok: true }, cookie(req, "", 0)); }
  if (p.startsWith("/api/admin/")) admin(req);
  if (m === "GET" && p === "/api/admin/inbox") return json(res, 200, { bookings: lines("bookings.jsonl").reverse(), messages: lines("contacts.jsonl").reverse() });
  if (m === "POST" && p === "/api/admin/photos") {
    const q = url.searchParams, cat = q.get("category"); if (!["wedding", "day", "party", "booth"].includes(cat)) throw err(400, "Choose a category.");
    const b = await body(req, 12e6); if (!(b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff)) throw err(400, "That isn't a JPG photo.");
    const id = crypto.randomUUID(), f = id + ".jpg"; fs.writeFileSync(path.join(UP, f), b);
    savePhotos([...photos(), { id, file: f, category: cat, caption: (q.get("caption") || "").slice(0, 140), ratio: +q.get("ratio") || 1.5, at: new Date().toISOString() }]); return json(res, 201, { id });
  }
  const del = p.match(/^\/api\/admin\/photos\/([\w-]+)$/);
  if (m === "DELETE" && del) { const all = photos(), x = all.find(y => y.id === del[1]); if (!x) throw err(404, "That photo is already gone."); savePhotos(all.filter(y => y !== x)); fs.rmSync(path.join(UP, x.file), { force: true }); return json(res, 200, { ok: true }); }
  throw err(404, "Not found.");
}

function send(req, res, f, code = 200) {
  fs.stat(f, (e, s) => {
    if (e || !s.isFile()) return code === 404 ? (res.writeHead(404), res.end("Not found")) : send(req, res, path.join(PUB, "404.html"), 404);
    const ext = path.extname(f), tag = `"${s.size.toString(36)}-${s.mtimeMs.toString(36)}"`;
    const h = { ...SEC, "Content-Type": TYPES[ext] || "application/octet-stream", "Content-Length": s.size, ETag: tag, "Cache-Control": /\.(jpg|woff2)$/.test(ext) ? "public, max-age=604800" : "no-cache" };
    if (code === 200 && req.headers["if-none-match"] === tag) { delete h["Content-Length"]; res.writeHead(304, h); return res.end(); }
    res.writeHead(code, h); if (req.method === "HEAD") return res.end();
    fs.createReadStream(f).on("error", () => res.destroy()).pipe(res);
  });
}

http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, "http://x"); let p;
    try { p = decodeURIComponent(url.pathname); } catch { throw err(400, "Bad address."); }
    if (p.startsWith("/api/")) return await api(req, res, url);
    if (!["GET", "HEAD"].includes(req.method)) throw err(405, "Not allowed.");
    const go = to => { res.writeHead(301, { Location: to }); res.end(); };
    if (p.length > 1 && p.endsWith("/")) p = p.slice(0, -1);
    if (OLD[p]) return go(OLD[p]); if (p.startsWith("/service-page/")) return go("/book-online");
    const base = p.startsWith("/uploads/") ? UP : PUB, rel = base === UP ? p.slice(8) : p;
    const f = path.join(base, rel === "/" ? "index.html" : path.extname(rel) ? rel : rel + ".html");
    if (!f.startsWith(base + path.sep) || f.includes("\0")) throw err(400, "Bad address.");
    if (p.startsWith("/post/") && !fs.existsSync(f)) { res.writeHead(302, { Location: "/blog" }); return res.end(); } // older articles not moved yet
    send(req, res, f);
  } catch (e) { if (!e.code || typeof e.code !== "number") console.error(e); if (!res.headersSent) json(res, typeof e.code === "number" ? e.code : 500, { error: typeof e.code === "number" ? e.message : "Something went wrong. Please try again." }); }
}).listen(PORT, () => console.log(`Udaipur Photobooth is running at http://localhost:${PORT}${AI ? "" : "  (AI portraits off: add OPENAI_API_KEY and AI_EVENT_CODE to .env)"}`));
