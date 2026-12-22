# Udaipur Photobooth website

A complete website with its own small server. It doesn't use Wix, and there's nothing to install except Node.js.

## Look at it now

Open `public/index.html` in a browser. Everything works in preview mode:
- Forms hand over to WhatsApp with the details filled in.
- The admin PIN is 1234, and photos you add stay in that browser only.

## Run it properly

1. Install Node.js 18 or newer from nodejs.org.
2. Copy `.env.example` to `.env` and set `ADMIN_PIN` (8 digits or more).
3. In this folder, run `node server.js`.
4. Open http://localhost:3000

Bookings, messages and uploaded photos are now saved in the `data` folder. Read them on the Admin Upload Page. Back that folder up.

## Put it online

Use any host that runs Node.js (a VPS, Render, Railway and so on).
- Start command: `node server.js`
- Add the settings from `.env.example` as environment variables.
- Set `DATA_DIR` to a permanent disk. On hosts without one, bookings and photos are deleted at every restart.
- Set `TRUST_PROXY=1` if the host sits behind a proxy. Render and Railway do.
- Use HTTPS, then point the domain at the new host.

A static host also works if you upload only the `public` folder. The site then stays in preview mode, so uploads aren't shared with visitors.

Old addresses such as `/photoboothudaipur`, `/ai-photoboth` and `/book-online` still work. Blog articles that haven't been moved go to the blog page.

## Real AI portraits

Set `OPENAI_API_KEY` and `AI_EVENT_CODE` in `.env`. The AI Photobooth page then shows a "Create with AI" form. Guests must enter the event code, so strangers can't spend your credit. Every portrait costs money on your OpenAI account.

## Change the content

- Words, prices, reviews, blog articles and gallery: edit `content.js`, then run `node build.js`.
- Page layouts: `build.js`
- Colours and design: `public/assets/style.css`
- Don't edit the `.html` files directly, because `build.js` overwrites them.
- To add a photo in code, put `name.jpg` and a smaller `name-s.jpg` in `public/assets/img` and add its size to `sizes.json`.
