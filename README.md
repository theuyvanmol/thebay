# THE BAY (Whitley Bay): website, booking and portal preview

Static site, no build step. Deploy on Vercel: Framework Other, Output directory `.`, Deployment Protection on. `vercel.json` sets noindex.

- `/` website (from the PRIMO preview, same branding)
- `/book/` online booking: pick activity, day, time and tickets, then details (play tickets £7 / £4 / £4.50 / free baby, swimming lessons, café tables)
- `/account/` full staff and parent system (rebuilt from the PaddlePod portal, rebranded): timetable, registers, customers, enquiries, waiting lists, cover, tasks, rota, themes, lesson plans, retention, class ages, cafe and tills, certificates, reports, payments, website bookings. Roles switch along the top (Parent / Super admin / Admin / Teacher). `account/bay.js` bridges website bookings both ways.
- `bay-store.js` shared in-browser data store (key `THE_BAY_OFFLINE_BOOKING_V2`; ops data `bay.ops.v1`). Website and portal read the same data.

Preview limits: data lives in the browser only; no real sign-in, payment, email or text. Session times/prices are placeholders from the Bookwhen listing, to be replaced with the real Bookwhen events.
