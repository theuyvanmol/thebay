# THE BAY (Whitley Bay): website, booking and portal preview

Static site, no build step. Deploy on Vercel: Framework Other, Output directory `.`, Deployment Protection on. `vercel.json` sets noindex.

- `/` website (from the PRIMO preview, same branding)
- `/book/` online booking (play tickets £7 / £4 / £4.50 / free baby, swimming, café) + owner view
- `/portal/` login for Parent, Staff and Admin: bookings, sessions, registers/check-in, customers, vouchers, enquiries
- `bay-store.js` shared in-browser data store (key `THE_BAY_OFFLINE_BOOKING_V2`; ops data `bay.ops.v1`). Website and portal read the same data.

Preview limits: data lives in the browser only; no real sign-in, payment, email or text. Session times/prices are placeholders from the Bookwhen listing, to be replaced with the real Bookwhen events.
