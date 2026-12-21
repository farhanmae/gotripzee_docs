# Storefront redesign demo (dummy data)

A clickable redesign of every Phase 1 customer page, built from [docs/09](../../docs/09-storefront-design.md) and [docs/10](../../docs/10-storefront-research.md) for review **before** any change to `gotripzee_frontend`. Nothing here is wired to the backend, and every price, review, person and availability figure is invented.

Open `index.html` through any static server (`python3 -m http.server` in this folder), or use the published Artifact link in the project thread. `#all-pages` lists every page and state with its matching Next.js route.

## What it covers

| Area | Pages and states |
|---|---|
| Discovery | Home (search in the first view, per-product search drafts, reviews high up), home during an API outage, Packages listing with filters, Rooms listing (6 destinations + View all), Cabs, Destination page |
| Products | Package page (quality tiers vs experiences, stay upgrade with change summary and Undo, route overview linked to day-by-day, Included / Entry extra / Optional / Cost unconfirmed), Compare tiers, Room page (rates grouped under one room: meals, cancellation deadline, whole-stay total, extra adult), Cab page (trip type refreshes the whole quote, latest reply wins, capacity checks, airport meeting point) |
| Booking | Review and pay (hold timer separate from quote validity, field errors, advance or full, refund link under Pay, re-consent when the price changes), payment succeeded / processing / failed, Quote valid and expired, Plan my trip enquiry |
| Account | Login (OTP or email), overview, bookings, booking detail (timeline, payments, change request instead of edits), voucher |
| Information | Contact (one number, WhatsApp, callback, Open in Maps), FAQs and refund policy, Reviews, About |

The handoff scenarios are reproducible: ₹18,000 → ₹20,400 with the tree house upgrade (due today ₹1,800 → ₹2,040, balance ₹18,360); ₹9,600 room only vs ₹10,400 with breakfast and free cancellation; a slow cab quote that arrives late is ignored.

## High-fidelity layer (20 Dec 2026, evening)

At the owner's request the demo was restyled as high-fidelity mockups: painted illustrations with lit gradients and haze, an animated gradient hero with floating glass cards, a glass search card with a moving gradient edge, gradient buttons with a sheen, hover lift and image zoom on cards, reveal on scroll, a pulse when a price changes, a shimmer while a quote loads, and confetti on a confirmed booking. It lives in `css/hifi.css` plus motion hooks in `js/art.js`. Docs 09 suggested keeping motion minimal; the owner's request takes precedence, and every animation still stops under reduced motion (system setting or the Demo toggle).

## Photos (20 Dec 2026, night)

The SVG illustrations were replaced with photos from GoTripzee's own live site (www.gotripzee.com), including the free-licence Unsplash and Pexels photos it already uses. They are resized to WebP (640 and 1280 px) in `img/` and mapped in `js/photos.js`; the SVG art in `js/art.js` stays as a fallback. The properties in the demo are dummy, so each photo is a stand-in: release builds need verified photos of the actual property, room or vehicle (the sedan card currently shows a Swift).

## Demo controls (button bottom right)

Brand colour (current yellow or Backwater teal preview), advance percentage (10/15/20/25%), slow out-of-order cab quotes, price change at payment, homepage API outage, reduced motion, signed in, reset.

## Files

- `index.html` · page shell
- `css/hifi.css` · gradients, glass, depth and motion
- `css/site.css` · tokens mirroring `gotripzee_frontend/app/globals.css`, plus a teal override
- `js/data.js` · all dummy data
- `img/`, `js/photos.js` · sample photos and their mapping
- `js/art.js` · SVG illustrations, used where no photo is mapped
- `js/ui.js` · formatting, the stand-in pricing quote, shared components (PriceSummary, StickyBookBar, cards, search)
- `js/pages.js` · one renderer per page; each names its Next.js route
- `js/app.js` · hash router, state, interactions, demo controls

Plain HTML, CSS and JavaScript with no build step, so it is easy to change during review. Implementation in the portal starts only after the owner confirms the design.
