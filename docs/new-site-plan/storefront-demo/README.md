# Storefront redesign demo (dummy data)

A clickable redesign of every Phase 1 customer page, built from [docs/09](../../docs/09-storefront-design.md) and [docs/10](../../docs/10-storefront-research.md) for review **before** any change to `gotripzee_frontend`. Nothing here is wired to the backend, and every price, review, person and availability figure is invented.

Open `index.html` through any static server (`python3 -m http.server` in this folder), or use the published Artifact link in the project thread. `#all-pages` lists every page and state with its matching Next.js route.

## What it covers

| Area | Pages and states |
|---|---|
| Discovery | Home (search in the first view, per-product search drafts, reviews after the trip options), home during an API outage, Packages listing with filters, Rooms listing (6 destinations + View all), Cabs, Destination page |
| Products | Package page (quality tiers vs experiences, a stay for each night with preview and Undo, route stops that open their days, Included / Entry extra / Optional / Cost unconfirmed), Compare tiers, Room page (rates grouped under one room: meals, cancellation deadline, whole-stay total, extra adult), Cab page (trip type refreshes the whole quote, latest reply wins, capacity checks, airport meeting point) |
| Booking | Review and pay (hold timer separate from quote validity, field errors, advance or full, refund link under Pay, re-consent when the price changes), payment succeeded / processing / failed, Quote valid and expired, Plan my trip enquiry |
| Account | Login (OTP or email), overview, bookings, booking detail (timeline, payments, change request instead of edits), voucher |
| Information | Contact (one number, WhatsApp, callback, Open in Maps), FAQs and refund policy, Reviews, About |

The handoff scenarios are reproducible: ₹18,000 → ₹20,400 with the tree house upgrade (due today ₹1,800 → ₹2,040, balance ₹18,360); ₹9,600 room only vs ₹10,400 with breakfast and free cancellation; a slow cab quote that arrives late is ignored.

## Design review changes (23 Dec 2026)

The client's design review (21 Dec 2026, 12 pages) was applied to this demo only. The storefront and backend code are unchanged.

- **Stays per night:** each night shows its property, room, meals and photos. "Change property" and "Change room" apply to one night or all matching nights, with a preview before confirming and Undo after. Closed day rows name the stay, marked "Planned stay" until the hotel is confirmed.
- **Price:** original price, saving, final price, amount due today and the balance with its date. A dearer stay adds the difference; a cheaper one never lowers the price. The advance percentage belongs to each package.
- **Trip length:** Any, 1 to 6 days and More days, next to the older ranges.
- **Sharing:** a link and WhatsApp message carry the dates, guests and stays (`#package-<slug>?t=&d=&a=&c=&s=`).
- **Plan my trip:** one question a screen (who, days, destination, month, budget), then matching trips. Each step has its own address, so Back works. A quote for a trip already chosen has its own page (`#get-quote`).
- **Cabs:** a bigger party moves to a vehicle that fits. The fare is per car.
- **WhatsApp:** one menu for "Plan a trip" and "Existing booking". The numbers go in `GT.site.waTeams`; while they are empty, WhatsApp asks who to send to.
- **Navigation:** Destinations menu and page, grouped phone menu, search tab follows the page, remembered Light/Dark switch (light by default).
- **Home and cards:** swipe rows of packages, rooms and cabs (destinations stay as tiles), reviews after the trip options, amenity icons, stronger contrast, calmer buttons.

Stay names, offers and percentages are dummy data. Kept for later: PDF of the chosen plan, "Featured on", comparing two packages, a map per stop, full room-by-room photo tours and live hotel confirmation.

## High-fidelity layer (20 Dec 2026, evening)

At the owner's request the demo was restyled as high-fidelity mockups: painted illustrations with lit gradients and haze, an animated gradient hero with floating glass cards, a glass search card with a moving gradient edge, gradient buttons with a sheen, hover lift and image zoom on cards, reveal on scroll, a pulse when a price changes, a shimmer while a quote loads, and confetti on a confirmed booking. It lives in `css/hifi.css` plus motion hooks in `js/art.js`. Docs 09 suggested keeping motion minimal; the owner's request takes precedence, and every animation still stops under reduced motion (system setting or the Demo toggle).

## Photos (20 Dec 2026, night)

The SVG illustrations were replaced with photos from GoTripzee's own live site (www.gotripzee.com), including the free-licence Unsplash and Pexels photos it already uses. They are resized to WebP (640 and 1280 px) in `img/` and mapped in `js/photos.js`; the SVG art in `js/art.js` stays as a fallback. The properties in the demo are dummy, so each photo is a stand-in: release builds need verified photos of the actual property, room or vehicle (the sedan card currently shows a Swift).

## Demo controls (button bottom right)

Brand colour (current yellow or Backwater teal preview), advance percentage (as set per package, or 10/15/20/25% everywhere), slow out-of-order cab quotes, price change at payment, homepage API outage, reduced motion, signed in, reset.

## Files

- `index.html` · page shell
- `css/hifi.css` · gradients, glass, depth and motion
- `css/site.css` · tokens mirroring `gotripzee_frontend/app/globals.css`, plus a teal override
- `css/trips.css` · design review changes
- `js/data.js` · all dummy data, including the approved stays
- `js/trips.js` · stay per night, package price, share link and chat text
- `js/plan.js` · Plan my trip steps and the quote request
- `js/overlays.js` · change-stay dialog, photo viewer, WhatsApp menu, share dialog
- `img/`, `js/photos.js` · sample photos and their mapping
- `js/art.js` · SVG illustrations, used where no photo is mapped
- `js/ui.js` · formatting, the stand-in pricing quote, shared components (PriceSummary, StickyBookBar, cards, search)
- `js/pages.js` · one renderer per page; each names its Next.js route
- `js/app.js` · hash router, state, interactions, demo controls

Plain HTML, CSS and JavaScript with no build step, so it is easy to change during review. Implementation in the portal starts only after the owner confirms the design.
