# Missed call demo

A single-page, self-running sales demo for the Trade AI Platform. It simulates
what happens when a customer's call to a trade business goes unanswered: the
call is marked missed, an automatic text goes back, a lead is created, the
customer replies, a travel-aware slot is booked and a reminder is queued. A
pricing section and a "Get this for my business" call to action follow.

Everything runs in the browser. There is no backend, no build step, no API
keys and no real calls or texts are sent.

## Files

| File | What it is |
| --- | --- |
| `index.html` | Page markup, meta tags and the call-to-action link |
| `demo.js` | The animation steps (`STEPS`) and the pricing plans (`PLANS`) |
| `demo.css` | Styles for this page |
| `base.css` | Shared design tokens and components (light and dark themes) |

## Run it locally

Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8000
# then open http://localhost:8000
```

## Change the content

- **Contact link:** the `mailto:` address on `#cta-link` in `index.html`.
- **Prices and features:** the `PLANS` object in `demo.js`.
- **Story and timing:** the `STEPS` array in `demo.js`. Each step has a
  `delay` in milliseconds before it runs.

The demo uses the UK number +44 7700 900 021, from the Ofcom range reserved
for drama, so it never shows a real person's number.

## Deploy

It's a static site, so any static host works. Upload the four files as they
are. Some options:

- **GitHub Pages:** repo Settings → Pages → Deploy from a branch → `main`, `/ (root)`.
- **Netlify or Cloudflare Pages:** connect the repo, leave the build command
  empty and set the publish directory to `/`.

The page sets a Content Security Policy in a `<meta>` tag that only allows
files from the same origin. If you add analytics, fonts or other third-party
scripts, add their hosts to that policy.

## Before launch

- [ ] Replace `hello@your-domain.com` with the real sales inbox.
- [ ] Confirm prices (and whether they include VAT) and the "free trial, no card
      needed" claim.
- [ ] Add a privacy policy link if you add analytics or a contact form.
- [ ] Add an `og:image` and `og:url` once the final domain is known, so link
      previews show a picture.
