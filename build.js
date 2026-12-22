// Turns content.js into the finished pages in /public.  Run: node build.js
const fs = require("fs"), path = require("path");
const C = require("./content.js"), S = C.site;
const SZ = require("./sizes.json");
const OUT = path.join(__dirname, "public");
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const wa = t => `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(t)}`;
const WA = wa("Hi Udaipur Photobooth, I'd like to know about booking a photo booth for my event.");
const tel = p => "tel:" + p.replace(/\s/g, "");

const icon = {
  wa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.200-1.200l-.3-.2-3.100.8.8-3-.2-.3A8.200 8.200 0 1 1 12 20.200Zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.200-.3.200-.5.100a6.700 6.700 0 0 1-3.300-2.900c-.3-.4.2-.4.7-1.300.1-.2 0-.3 0-.4l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.300-.2.300-.9.900-.9 2.100 0 1.300.9 2.500 1 2.600.1.200 1.800 2.700 4.300 3.800 1.600.7 2.200.7 3 .6.500-.1 1.500-.6 1.700-1.200.2-.6.2-1.100.2-1.200-.1-.1-.3-.2-.5-.300Z"/></svg>',
  ig: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.300" cy="6.700" r=".6" fill="currentColor"/></svg>',
  yt: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21.600 7.200a2.500 2.500 0 0 0-1.800-1.800C18.200 5 12 5 12 5s-6.200 0-7.800.4a2.500 2.500 0 0 0-1.800 1.800A26 26 0 0 0 2 12a26 26 0 0 0 .4 4.800 2.500 2.500 0 0 0 1.800 1.800C5.800 19 12 19 12 19s6.200 0 7.800-.4a2.500 2.500 0 0 0 1.800-1.800A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.800ZM10 15V9l5.200 3L10 15Z"/></svg>',
  fb: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M22 12a10 10 0 1 0-11.600 9.900v-7H7.900V12h2.500V9.800c0-2.500 1.500-3.900 3.800-3.900 1.100 0 2.200.2 2.200.2v2.500h-1.300c-1.200 0-1.600.8-1.600 1.600V12h2.800l-.5 2.900h-2.300v7A10 10 0 0 0 22 12Z"/></svg>',
};
const social = () => `<ul class="social"><li><a href="${S.instagram}" aria-label="Instagram" rel="noopener" target="_blank">${icon.ig}</a></li><li><a href="${S.youtube}" aria-label="YouTube" rel="noopener" target="_blank">${icon.yt}</a></li><li><a href="${S.facebook}" aria-label="Facebook" rel="noopener" target="_blank">${icon.fb}</a></li></ul>`;
const logo = r => `<a class="logo" href="${r}index.html" aria-label="Udaipur Photobooth home"><b>U</b><span>Udaipur<br>Photobooth</span></a>`;

const img = (r, n, alt, o = {}) => {
  const [w, h] = SZ[n] || [1200, 800];
  const sw = Math.round(w * Math.min(1, 640 / w, 800 / h));
  return `<img src="${r}assets/img/${n}${o.small ? "-s" : ""}.jpg"${o.small ? "" : ` srcset="${r}assets/img/${n}-s.jpg ${sw}w, ${r}assets/img/${n}.jpg ${w}w" sizes="${o.sizes || "(max-width:700px) 92vw, 400px"}"`} width="${w}" height="${h}" alt="${esc(alt)}"${o.eager ? "" : ' loading="lazy"'} decoding="async">`;
};
const book = (r, label = "Book Now", booth = "", cls = "btn gold", hrs = "") =>
  `<a class="${cls}" href="${r}book-online.html" data-book="${booth}"${hrs ? ` data-hrs="${hrs}"` : ""}>${label}</a>`;

const bookingForm = id => `
<form class="form booking" data-form="booking" novalidate>
  <div class="two">
    <label>Booth type<select name="booth" id="${id}-booth" required>${C.booths.map(b => `<option value="${b.id}">${b.name}</option>`).join("")}<option value="unsure">Not sure yet, help me choose</option></select></label>
    <label>Duration<select name="duration" id="${id}-duration" required>${C.prices.map(p => `<option value="${p.v}">${p.v}, ${p.p}</option>`).join("")}</select></label>
    <label>Event date<input type="date" name="date" id="${id}-date" required></label>
    <label>Start time<input type="time" name="time" id="${id}-time" value="19:00" required></label>
    <label>City<select name="city" id="${id}-city" required>${C.cities.map(c => `<option>${c}</option>`).join("")}</select></label>
    <label>Venue<input name="venue" id="${id}-venue" maxlength="120" placeholder="Hotel, resort or address" required></label>
    <label>Your name<input name="name" id="${id}-name" autocomplete="name" maxlength="80" required></label>
    <label>Phone number<input name="phone" id="${id}-phone" type="tel" autocomplete="tel" maxlength="20" placeholder="10-digit mobile" required></label>
  </div>
  <label>Anything else we should know? (optional)<textarea name="notes" id="${id}-notes" rows="2" maxlength="800"></textarea></label>
  <label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
  <div class="total"><span>Starting price</span><strong data-total>₹7,000</strong></div>
  <p class="err" role="alert" hidden></p>
  <button class="btn gold wide">Send booking request</button>
  <p class="fine">This is a request, not a payment. We'll contact you to confirm the date and the final price.</p>
</form>`;

const nav = (r, cur) => {
  const L = (f, t) => `<li><a href="${r}${f}"${cur === f ? ' aria-current="page"' : ""}>${t}</a></li>`;
  return `<header class="top"><div class="wrap bar">${logo(r)}
<button class="burger" aria-label="Menu" aria-expanded="false" aria-controls="menu"><i></i><i></i></button>
<nav id="menu" aria-label="Main"><ul>
${L("index.html", "Home")}
<li class="drop"><a href="${r}services.html"${/services|photobooth(udaipur|rajasthan)/.test(cur) ? ' aria-current="page"' : ""}>Services</a><button aria-label="Show service pages" aria-expanded="false"></button><ul><li><a href="${r}photoboothudaipur.html">Photobooth in Udaipur</a></li><li><a href="${r}photoboothrajasthan.html">Photobooth in Rajasthan</a></li></ul></li>
${L("ai-photoboth.html", "AI Photobooth")}${L("gallery.html", "Gallery")}${L("blog.html", "Blog")}${L("about.html", "About")}${L("contact.html", "Contact")}${L("admin-upload-page.html", "Admin Upload Page")}
</ul></nav>${book(r, "Book Now", "", "btn gold top-book")}</div></header>`;
};

const footer = r => `<footer class="foot"><div class="wrap cols">
<div>${logo(r)}<p>Luxury photo booths for weddings and events in Udaipur and across Rajasthan. More than 2,500 events so far.</p>${social()}</div>
<div><h2>Explore</h2><ul class="links"><li><a href="${r}services.html">Services</a></li><li><a href="${r}photoboothudaipur.html">Photobooth in Udaipur</a></li><li><a href="${r}photoboothrajasthan.html">Photobooth in Rajasthan</a></li><li><a href="${r}ai-photoboth.html">AI Photobooth</a></li><li><a href="${r}gallery.html">Gallery</a></li><li><a href="${r}blog.html">Blog</a></li><li><a href="${r}about.html">About</a></li><li><a href="${r}contact.html">Contact</a></li></ul></div>
<div><h2>Contact</h2><address><a href="${tel(S.phone)}">${S.phone}</a><a href="${tel(S.phone2)}">${S.phone2}</a><a href="mailto:${S.email}">${S.email}</a><span>${S.address}</span></address></div>
</div><div class="wrap legal">© ${S.year} Udaipur Photobooth. All Rights Reserved.</div></footer>`;

const ld = { "@context": "https://schema.org", "@type": "LocalBusiness", name: S.name, url: S.url, telephone: S.phone, email: S.email, image: S.url + "/assets/img/booth-mirror.jpg", priceRange: "₹7,000+", areaServed: "Rajasthan", address: { "@type": "PostalAddress", streetAddress: "109, Jeevan Jyoti Complex, Surajpole, Opp. Udaipur Hotel", addressLocality: "Udaipur", addressRegion: "Rajasthan", postalCode: "313001", addressCountry: "IN" }, sameAs: [S.instagram, S.youtube, S.facebook] };

const pages = [];
function page(file, { title, desc, body, cls = "", noindex, image = "booth-mirror" }) {
  const r = file.includes("/") ? "../" : "";
  const url = S.url + "/" + (file === "index.html" ? "" : file.replace(".html", ""));
  const html = `<!DOCTYPE html>
<html lang="en-IN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
<meta property="og:type" content="website"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${S.url}/assets/img/${image}.jpg"><meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#111111"><link rel="icon" href="${r}assets/img/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="${r}assets/style.css">
<script type="application/ld+json">${JSON.stringify(ld)}</script></head>
<body class="${cls}" data-root="${r}"><a class="skip" href="#main">Skip to main content</a>
${nav(r, file)}
<main id="main">${body(r)}</main>
${footer(r)}
<a class="wa" href="${WA}" target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp">${icon.wa}<span>Chat with us</span></a>
<dialog id="book" aria-labelledby="book-t"><button class="x" data-close aria-label="Close">×</button><h2 id="book-t">Book your photo booth</h2>${bookingForm("m")}</dialog>
<script src="${r}assets/main.js" defer></script></body></html>`;
  const f = path.join(OUT, file);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, html);
  if (!noindex) pages.push(url);
}

const head = (h, p, extra = "") => `<section class="phead"><div class="wrap"><h1>${h}</h1><p>${p}</p>${extra}</div></section>`;
const cta = r => `<section class="dark cta"><div class="wrap"><h2>Tell us your date and we'll take it from there</h2><p>Call <a href="${tel(S.phone)}">${S.phone}</a> or send a booking request in under a minute.</p>${book(r)}</div></section>`;
const boothCard = r => b => `<article class="booth"><a class="ph" href="${r}services.html#${b.id}" tabindex="-1" aria-hidden="true">${img(r, b.img, "")}</a><h3>${b.name}</h3><p>${b.short}</p><div class="acts">${book(r, "Book Now", b.id, "btn dark-b")}<a class="tl" href="${r}${b.page || "services.html#" + b.id}">View Details</a></div></article>`;
const statRow = `<dl class="stats">${C.stats.map(([a, b]) => `<div><dt>${b}</dt><dd>${a}</dd></div>`).join("")}</dl>`;
const rental = r => `<section class="ivory" id="rental"><div class="wrap rental"><div class="rph">${img(r, "g28", "Gold-framed magic mirror booth in a palace courtyard", { sizes: "(max-width:900px) 92vw, 520px" })}</div>
<div><h2>Photobooth Rental in Udaipur</h2><p class="lead">Photobooth provider in Rajasthan, Udaipur</p>
<fieldset class="chips" data-estimator><legend>How long do you need it?</legend>${C.prices.map((p, i) => `<label><input type="radio" name="est" value="${p.v}" data-price="${p.p}" data-note="${esc(p.note)}"${i ? "" : " checked"}><span>${p.v}</span></label>`).join("")}</fieldset>
<p class="price" aria-live="polite"><strong data-est-price>₹7,000</strong><span data-est-note>${C.prices[0].note}</span></p>
<ul class="ticks">${C.inclusions.map(i => `<li>${i[0]}</li>`).join("")}</ul>
${book(r, "Book Now", "", "btn gold", "est")}</div></div></section>`;
const postCard = r => p => `<article class="post"><a href="${r}post/${p.slug}.html">${img(r, p.img, "")}<h3>${p.title}</h3></a><p>${p.desc}</p></article>`;
const quotes = `<section class="dark quotes"><div class="wrap"><div class="row"><h2>What Our Customers Are Saying</h2><div class="arrows"><button data-prev aria-label="Previous review">‹</button><button data-next aria-label="Next review">›</button></div></div></div>
<div class="track" tabindex="0" role="region" aria-label="Customer reviews">${C.reviews.map(q => `<figure><h3>${esc(q[0])}</h3><blockquote>${esc(q[1])}</blockquote><figcaption>${q[2]}</figcaption></figure>`).join("")}</div></section>`;

/* ---------- Home ---------- */
page("index.html", {
  title: "Udaipur Photobooth | Luxury Photo Booth Rental in Udaipur, Rajasthan", image: "g03", cls: "home",
  desc: "Premier photo booth rental in Udaipur, Rajasthan. 360° video booths, magic mirror booths, AI photobooths and instant prints for weddings and events.",
  body: r => `
<section class="hero"><img class="bg" src="${r}assets/img/hero.jpg" width="1600" height="1067" alt="" fetchpriority="high"><div class="wrap">
<div class="htext"><h1>Welcome to Udaipur Photobooth</h1><p>Elevate your celebrations with UdaipurPhotobooth.com, the premier photo booth rental service in Udaipur, Rajasthan. Luxury 360° video booths, vintage mirror booths, and instant prints.</p>
<div class="acts">${book(r)}<a class="btn line" href="${r}services.html">Our Services</a></div></div>
<div class="slot" aria-hidden="true"><div class="strip">${["g03", "g11", "g02", "g17"].map(n => `<img src="${r}assets/img/${n}-s.jpg" width="640" height="427" alt="">`).join("")}<p>Udaipur Photobooth<small>City of Lakes</small></p></div></div>
</div></section>
<section class="ivory"><div class="wrap intro"><h2>2500+ Events</h2><div><p class="story">${C.story}</p>${statRow}</div></div></section>
<section><div class="wrap"><h2>Our Services</h2><div class="booths">${C.booths.map(boothCard(r)).join("")}</div></div></section>
${rental(r)}
${quotes}
<section><div class="wrap"><div class="row"><h2>From the blog</h2><a class="tl" href="${r}blog.html">All articles</a></div><div class="posts">${C.posts.slice(0, 3).map(postCard(r)).join("")}</div></div></section>
${cta(r)}`,
});

/* ---------- Services ---------- */
page("services.html", {
  title: "Our Services | Photo Booths for Weddings & Events | Udaipur Photobooth",
  desc: "Compare 360° video, magic mirror, newspaper, strip, AI and ring photo booths, see what's included and book online.",
  body: r => head("Our services", "Six main booths and a few extras. Every rental comes with a person to run it.", `<nav class="jump" aria-label="Booths">${C.booths.map(b => `<a href="#${b.id}">${b.name}</a>`).join("")}</nav>`) +
    `<section><div class="wrap details">${C.booths.map(b => `<article id="${b.id}"><div class="ph">${img(r, b.img, b.name, { sizes: "(max-width:900px) 92vw, 480px" })}</div><div><h2>${b.name}</h2><p>${b.long}</p><ul class="ticks">${b.incl.map(i => `<li>${i}</li>`).join("")}</ul><div class="acts">${book(r, "Book Now", b.id)}${b.page ? `<a class="tl" href="${r}${b.page}">Try the AI themes</a>` : ""}</div></div></article>`).join("")}</div></section>
<section class="ivory"><div class="wrap"><h2>Included with every booth</h2><dl class="incl">${C.inclusions.map(i => `<div><dt>${i[0]}</dt><dd>${i[1]}</dd></div>`).join("")}</dl></div></section>
<section><div class="wrap"><h2>Also available</h2><div class="extras">${C.extras.map(e => `<article>${img(r, e[1], e[0], { small: 1 })}<h3>${e[0]}</h3><p>${e[2]}</p></article>`).join("")}</div></div></section>${rental(r)}${cta(r)}`,
});

const place = (file, title, h, lead, sections, image, alt) => page(file, {
  title, desc: lead, image,
  body: r => head(h, lead, book(r)) + `<section><div class="wrap place"><div class="ph">${img(r, image, alt, { sizes: "(max-width:900px) 92vw, 560px" })}</div><div>${sections.map(s => `<h2>${s[0]}</h2><p>${s[1]}</p>`).join("")}</div></div></section>
<section class="ivory"><div class="wrap"><h2>Choose a booth</h2><div class="booths">${C.booths.map(boothCard(r)).join("")}</div></div></section>${cta(r)}`,
});
place("photoboothudaipur.html", "Photobooth in Udaipur | Wedding & Event Booth Rental", "Photobooth in Udaipur",
  "Booths for lakeside weddings, palace receptions, Haldi mornings and company evenings, from a team based at Surajpole.", [
    ["We're already here", "Our office is in the middle of the city, opposite Udaipur Hotel. That makes venue visits, late changes and early setups much simpler."],
    ["Made for Udaipur venues", "Lake Pichola terraces, hotels around the City Palace and resorts outside town all have their own access rules and setup times. Tell us the venue when you book, and we'll suggest a booth that suits the space."],
    ["Good for every function", "Use a ring booth for Haldi and Mehendi, a 360° platform for the Sangeet, and a magic mirror or strip booth for the reception."],
  ], "g04", "Family group on a terrace in Udaipur at night");
place("photoboothrajasthan.html", "Photobooth in Rajasthan | Jaipur, Jodhpur, Pushkar, Jaisalmer", "Photobooth in Rajasthan",
  "We travel with our booths to Jodhpur, Jaipur, Pushkar, Jaisalmer and most places in between.", [
    ["Jodhpur", "Magic mirror and GIF booths are popular for Jodhpur weddings, with an attendant, props and instant prints included."],
    ["Jaisalmer", "Desert camps need a little planning for power and level ground. Share the camp's details early and we'll work through it with you."],
    ["Jaipur and Pushkar", "City hotels, farmhouses and festival grounds. For events over several days, ask for a full-event quote."],
    ["Somewhere else?", "Choose Other when you book and give us the town. Travel is confirmed with your final price."],
  ], "g32", "Magic mirror booth at sunset outside a fort in Rajasthan");

/* ---------- AI ---------- */
page("ai-photoboth.html", {
  title: "AI Photobooth | Royal, Magazine, Cyberpunk & Film Themes | Udaipur Photobooth", image: "booth-ai",
  desc: "Guests take one photo and become Mewar royalty, a magazine cover, a cyberpunk hero or a vintage film still. Try the themes.",
  body: r => `<section class="dark ai"><div class="wrap aig"><div class="stage"><canvas id="ai-cv" width="960" height="1200" role="img" aria-label="Theme preview"></canvas><div id="ai-out" hidden></div></div>
<div class="ctl"><h1>AI Photobooth</h1><p>Guests snap a photo, pick a theme and leave with a new version of themselves. Try the look of each one here, with our photo or yours.</p>
<fieldset class="themes"><legend>Theme</legend>${[["royal", "Royal Mewar Heritage"], ["magazine", "Magazine Cover"], ["cyber", "Cyberpunk"], ["film", "Vintage Film"], ["none", "Original photo"]].map((t, i) => `<label><input type="radio" name="theme" value="${t[0]}"${i ? "" : " checked"}><span>${t[1]}</span></label>`).join("")}</fieldset>
<fieldset class="samples"><legend>Photo</legend>${["g01", "g14", "g25"].map((n, i) => `<button type="button" data-sample="${n}" aria-pressed="${!i}" aria-label="Sample photo ${i + 1}"><img src="${r}assets/img/${n}-s.jpg" width="80" height="80" alt=""></button>`).join("")}<label class="btn line up">Use your photo<input type="file" id="ai-file" accept="image/*"></label></fieldset>
<div class="acts"><button class="btn gold" id="ai-save">Save picture</button><button class="btn line" id="ai-cmp" aria-pressed="false">Compare with original</button></div>
<p class="fine" id="ai-note">This preview adds the colours and frame in your browser, and your photo stays on your device. At the event, the AI redraws the whole portrait.</p>
<form id="ai-real" hidden><h2>Create the real AI portrait</h2><p class="fine">Your photo is sent to our server and to OpenAI to create the picture.</p><label>Event code<input id="ai-code" autocomplete="off" maxlength="40" required></label><button class="btn gold">Create with AI</button><p class="err" role="alert" hidden></p></form>
</div></div></section>
<section class="ivory"><div class="wrap place"><div class="ph">${img(r, "booth-ai", "AI portrait of a wedding guest as a maharaja beside a lion")}</div><div><h2>How it works at your event</h2><ol class="steps"><li><b>Take a photo</b>One guest or a small group, with proper lighting.</li><li><b>Pick a theme</b>We agree the themes with you before the event.</li><li><b>Watch it change</b>The AI builds the new portrait in the background while the next guest steps up.</li><li><b>Print or download</b>A print with your names on it, and a digital copy.</li></ol>${book(r, "Book the AI Photobooth", "ai")}</div></div></section>${cta(r)}`,
});

/* ---------- Gallery ---------- */
page("gallery.html", {
  title: "Gallery | Real Events & Booths | Udaipur Photobooth", image: "g03",
  desc: "Photos from weddings, Haldi and Mehendi functions, parties and our booths across Udaipur and Rajasthan.",
  body: r => head("Event gallery", "Real guests, real functions, and the booths behind the pictures.") + `<section class="gal"><div class="wrap"><div class="filters" role="group" aria-label="Filter photos"><button aria-pressed="true" data-f="all">All</button>${C.categories.map(c => `<button aria-pressed="false" data-f="${c[0]}">${c[1]}</button>`).join("")}</div><p class="count" aria-live="polite"></p>
<div class="grid" id="grid">${C.gallery.map(g => `<button class="gi" data-c="${g[1]}" data-full="${r}assets/img/${g[0]}.jpg" data-r="${(SZ[g[0]][0] / SZ[g[0]][1]).toFixed(3)}">${img(r, g[0], g[2], { small: 1 })}</button>`).join("")}</div></div></section>
<dialog id="light" aria-label="Photo"><button class="x" data-close aria-label="Close">×</button><button class="lp" data-prev aria-label="Previous photo">‹</button><figure><img alt=""><figcaption></figcaption></figure><button class="ln" data-next aria-label="Next photo">›</button></dialog>${cta(r)}`,
});

/* ---------- Blog ---------- */
page("blog.html", {
  title: "Blog | Wedding & Event Photo Booth Tips | Udaipur Photobooth", image: "g11",
  desc: "Practical advice on choosing, placing and enjoying a photo booth at weddings and events in Rajasthan.",
  body: r => head("Blog", "Practical advice on photo booths for weddings and events.") + `<section><div class="wrap posts all">${C.posts.map(postCard(r)).join("")}</div></section>${cta(r)}`,
});
C.posts.forEach((p, i) => page(`post/${p.slug}.html`, {
  title: `${p.title} | Udaipur Photobooth`, desc: p.desc, image: p.img,
  body: r => `<article class="art"><h1>${p.title}</h1><p class="lead">${p.desc}</p>${img(r, p.img, "", { sizes: "(max-width:800px) 92vw, 720px", eager: 1 })}${p.body.map(([t, v]) => t === "ul" ? `<ul>${v.map(x => `<li>${x}</li>`).join("")}</ul>` : t === "h" ? `<h2>${v}</h2>` : `<p>${v}</p>`).join("")}<div class="acts">${book(r)}<a class="tl" href="${r}blog.html">All articles</a></div></article>
<section class="ivory"><div class="wrap"><h2>Read next</h2><div class="posts">${[1, 2, 3].map(k => C.posts[(i + k) % C.posts.length]).map(postCard(r)).join("")}</div></div></section>`,
}));

/* ---------- About ---------- */
page("about.html", {
  title: "About Us | Udaipur Photobooth", image: "g18",
  desc: "A photo booth team based in Udaipur with more than 2,500 events behind it.",
  body: r => head("About us", "A photo booth team from Udaipur, working all over Rajasthan.") + `<section><div class="wrap place"><div class="ph">${img(r, "g18", "Guests making heart shapes with their hands")}</div><div><p class="story">${C.story}</p>${statRow}</div></div></section>
<section class="ivory"><div class="wrap"><h2>From your first message to the last print</h2><ol class="steps four"><li><b>Tell us the plan</b>Date, venue, function and rough guest count.</li><li><b>Approve the design</b>We make a print or video template with your names and theme.</li><li><b>Enjoy the event</b>We set up, run the booth and help guests.</li><li><b>Get the gallery</b>You receive a link with every photo.</li></ol></div></section>${quotes}${cta(r)}`,
});

/* ---------- Contact ---------- */
page("contact.html", {
  title: "Contact Us | Udaipur Photobooth", desc: "Call +91 9001322970, message us on WhatsApp or visit us at Surajpole, Udaipur.",
  body: r => head("Plan Your Next Event With Us", "Call, message or drop in. For a quick price, WhatsApp is the easiest.") + `<section><div class="wrap contact"><div><dl class="cd"><div><dt>Phone</dt><dd><a href="${tel(S.phone)}">${S.phone}</a><br><a href="${tel(S.phone2)}">${S.phone2}</a></dd></div><div><dt>Email</dt><dd><a href="mailto:${S.email}">${S.email}</a></dd></div><div><dt>Address</dt><dd>${S.address}</dd></div></dl>${social()}</div>
<form class="form" data-form="contact" novalidate><div class="two"><label>First Name<input name="first" id="c-first" autocomplete="given-name" maxlength="60" required></label><label>Last Name<input name="last" id="c-last" autocomplete="family-name" maxlength="60"></label></div><label>Email<input name="email" id="c-email" type="email" autocomplete="email" maxlength="120" required></label><label>Subject<input name="subject" id="c-subject" maxlength="120"></label><label>Leave us a message...<textarea name="message" id="c-message" rows="5" maxlength="3000" required></textarea></label><label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label><p class="err" role="alert" hidden></p><button class="btn gold">Send Message</button></form></div></section>
<div class="map"><iframe title="Map of Surajpole, Udaipur" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=${encodeURIComponent("Surajpole, Udaipur, Rajasthan 313001")}&z=16&output=embed"></iframe></div>`,
});

/* ---------- Book online ---------- */
page("book-online.html", {
  title: "Book Online | Udaipur Photobooth", desc: "Choose a booth, date and city and send your booking request. One hour starts at ₹7,000.",
  body: r => head("Book online", "Choose your booth and date. One hour starts at ₹7,000.") + `<section><div class="wrap bookp"><div>${bookingForm("p")}</div><aside><h2>Included in the price</h2><dl class="incl one">${C.inclusions.map(i => `<div><dt>${i[0]}</dt><dd>${i[1]}</dd></div>`).join("")}</dl></aside></div></section>`,
});

/* ---------- Admin ---------- */
page("admin-upload-page.html", {
  title: "Admin Upload Page | Udaipur Photobooth", desc: "Staff only.", noindex: 1, cls: "admin",
  body: r => head("Admin Upload Page", "Add event photos to the gallery and read new enquiries.") + `<section><div class="wrap"><form id="pin" class="form pin"><label>Admin PIN<input type="password" id="pin-in" inputmode="numeric" autocomplete="current-password" required></label><p class="err" role="alert" hidden></p><button class="btn gold">Unlock</button><p class="fine" id="pin-note"></p></form>
<div id="desk" hidden><div class="row"><p class="fine" id="desk-note"></p><button class="tl" id="logout">Lock</button></div>
<div class="up2"><label class="dropz" id="dz"><b>Drop photos here or choose files</b><span>JPG, PNG or WebP. Large photos are resized for you.</span><input type="file" id="files" accept="image/jpeg,image/png,image/webp" multiple></label>
<div class="form"><label>Category<select id="cat">${C.categories.map(c => `<option value="${c[0]}">${c[1]}</option>`).join("")}</select></label><label>Caption (optional)<input id="cap" maxlength="140" placeholder="Reception at a lakeside hotel"></label><button class="btn gold" id="send" disabled>Add to gallery</button><p id="up-msg" role="status"></p></div></div>
<div class="pend" id="pend"></div><h2>Photos you've added</h2><div class="pend" id="mine"></div>
<div id="inbox" hidden><h2>Booking requests</h2><div id="ib-b" class="inb"></div><h2>Messages</h2><div id="ib-c" class="inb"></div></div></div></div></section>`,
});

page("404.html", { title: "Page not found | Udaipur Photobooth", desc: "This page doesn't exist.", noindex: 1, body: r => head("This page isn't here", "The link may be old. The gallery and services are a good place to restart.", `<div class="acts"><a class="btn gold" href="${r}index.html">Go to the home page</a></div>`) });

fs.writeFileSync(path.join(OUT, "assets/img/favicon.svg"), '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#d1000a"/><path d="M19 12v24c0 10 5 16 13 16s13-6 13-16V12" fill="none" stroke="#fff" stroke-width="6"/></svg>');
fs.writeFileSync(path.join(OUT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.map(u => `<url><loc>${u}</loc></url>`).join("")}</urlset>`);
fs.writeFileSync(path.join(OUT, "robots.txt"), `User-agent: *\nDisallow: /admin-upload-page\nDisallow: /api/\nSitemap: ${S.url}/sitemap.xml\n`);
console.log("Built", pages.length + 2, "pages");
