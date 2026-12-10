# Franic Villa Properties

Demo website for Franic Villa Properties, Kenya — Redhill, Kiambu.
Built by Nosyra Digital as a client preview demo.

## Pages

- `/` — Homepage (hero, search, featured properties, categories, approach, location, contact)
- `/properties` — Listings with filters (category, location, purpose)
- `/properties/[id]` — Property detail with gallery and enquiry form
- `/residential`, `/commercial`, `/investment` — Category pages
- `/about` — About the approach
- `/contact` — Contact details and enquiry form
- `/admin` — Admin dashboard (demo login, pre-filled on the page)

## Notes

- All listings are **illustrative category examples, not confirmed listings**.
  Every listing shows "Price on enquiry" — no prices are invented.
- Property data, site content and enquiries live in `lib/data.ts` and are
  edited in the admin dashboard. Edits are stored in the browser's
  localStorage, so an edit in `/admin` shows on the public pages
  immediately in the same browser.
- The logo is embedded as a base64 data URI in `lib/logo.ts` (the original
  PNG from the source repo) so the repo stays text-only.
- Phone: 0728 072 090 · Instagram: @franicvillaproperties · Location: Redhill, Kiambu

## Run locally

```bash
npm install
npm run build
npm start
```

## Deploy

Vercel, from this repo. Deployment protection must be off so the demo is
public. This project does not auto-deploy on GitHub push — deploy manually
after pushing.
