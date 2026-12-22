/*
 * Shared helpers and components for the storefront demo.
 * Component names follow gotripzee_frontend where one exists (PriceSummary, StickyBookBar, TierSelector …).
 */
(function () {
  const P = {
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    pin: '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6"/>',
    phone: '<path d="M5 3h3l2 5-2.5 1.5a11 11 0 0 0 7 7L16 14l5 2v3a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2Z"/>',
    wa: '<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7Z"/><path d="M9 9.5c.5 2 2 3.6 4 4.3l1.2-1.2 2 .8v1.5a1 1 0 0 1-1 1A7.5 7.5 0 0 1 7.5 8.4a1 1 0 0 1 1-1H10l.7 2Z"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    star: '<path fill="currentColor" stroke="none" d="m12 3 2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8 6.6 19.7l1.1-6.1L3.2 9.4l6.1-.8Z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    car: '<path d="M5 16V11l2-5h10l2 5v5M3 16h18v3H3zM5 11h14"/><circle cx="7.5" cy="16" r="1.5"/><circle cx="16.5" cy="16" r="1.5"/>',
    bed: '<path d="M3 18V7M3 14h18v4M21 14v-3a3 3 0 0 0-3-3h-7v6"/><circle cx="7" cy="11" r="2"/>',
    bag: '<rect x="4" y="7" width="16" height="13" rx="2"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/>',
    shield: '<path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6Z"/><path d="m9 12 2 2 4-4"/>',
    wallet: '<rect x="3" y="6" width="18" height="14" rx="2"/><path d="M3 10h18M16 15h2"/>',
    headset: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="6" rx="1"/><rect x="17" y="14" width="4" height="6" rx="1"/>',
    down: '<path d="m6 9 6 6 6-6"/>',
    right: '<path d="m9 6 6 6-6 6"/>',
    left: '<path d="m15 6-6 6 6 6"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
    alert: '<path d="M12 3 2 20h20Z"/><path d="M12 10v4M12 17v.5"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    route: '<circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8.5 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.5"/>',
    food: '<path d="M7 3v8M4 3v5a3 3 0 0 0 6 0V3M7 11v10M17 3c-2 2-3 4-3 7h3v11"/>',
    moon: '<path d="M20 14A8 8 0 1 1 10 4a6 6 0 0 0 10 10Z"/>',
    filter: '<path d="M4 5h16l-6 8v6l-4-2v-4Z"/>',
    undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-4"/>',
    download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
    share: '<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="m8.2 10.8 7.6-3.6M8.2 13.2l7.6 3.6"/>',
    refresh: '<path d="M20 11A8 8 0 0 0 6 6L4 8M4 13a8 8 0 0 0 14 5l2-2"/><path d="M4 4v4h4M20 20v-4h-4"/>',
    ticket: '<path d="M3 8a2 2 0 0 0 0 4v4h18v-4a2 2 0 0 0 0-4V4H3Z" transform="translate(0 2)"/><path d="M14 6v12" stroke-dasharray="2 2"/>',
    hourglass: '<path d="M6 3h12M6 21h12M7 3c0 5 10 5 10 9s-10 4-10 9M17 3c0 5-10 5-10 9"/>',
    plane: '<path d="M2 16l20-6-8-2-4-6-2 1 2 6-5 2-2-2H1l2 4"/>',
    leaf: '<path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15"/><path d="M5 19 13 11"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    heart: '<path d="M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11Z"/>',
    home: '<path d="m3 11 9-7 9 7M5 10v10h14V10M10 20v-6h4v6"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16ZM13 7l4 4"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="m4 18 5.5-5.5L13 16l3-3 4 4"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    pool: '<path d="M3 17c1.5 0 1.5 1 3 1s1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1M3 21c1.5 0 1.5 1 3 1s1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1" transform="translate(0 -1.5)"/><path d="M8 14V5a2 2 0 0 1 4 0M15 14V5a2 2 0 0 1 4 0M8 9h7"/>',
    wifi: '<path d="M3 9.5a13 13 0 0 1 18 0M6 13a8.5 8.5 0 0 1 12 0M9 16.3a4.3 4.3 0 0 1 6 0"/><circle cx="12" cy="19.3" r=".8" fill="currentColor"/>',
    parking: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M10 17V8h3a2.6 2.6 0 0 1 0 5.2h-3"/>',
    fire: '<path d="M12 3c.5 3 4 4.5 4 8.5a4 4 0 0 1-8 0c0-1.5.7-2.5 1.5-3.3.2 1.3.8 1.8 1.5 2C11.5 8 10.8 5.5 12 3Z"/><path d="m5 21 14-3.5M5 17.5 19 21"/>',
    play: '<path d="M5 21 8 6M12 21 9 6M6.2 15h4.6M8 6h9l3 15M17 6v8M14.5 14h5"/><circle cx="8.5" cy="4" r="1"/>',
    tree: '<path d="M12 21v-6M12 3l5 6h-2.5l3.5 6H6l3.5-6H7Z"/>',
    walk: '<circle cx="13" cy="4" r="1.7"/><path d="m8 21 3-6-1-6 4 1 2 3 3 1M11 15l3 2 1 4M10 9l-3 2-1 3"/>',
    cup: '<path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5ZM17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 3v3M12 3v3"/>',
    spa: '<path d="M12 20c-5 0-8-3-9-7 3 0 5 1 6 2 0-4 1-7 3-10 2 3 3 6 3 10 1-1 3-2 6-2-1 4-4 7-9 7Z"/>',
    view: '<path d="m3 18 6-9 4 5 2-3 6 7Z"/><circle cx="17" cy="6" r="2"/>',
    tag: '<path d="M4 4h8l8 8-8 8-8-8Z"/><circle cx="8.5" cy="8.5" r="1.2"/>',
    seat: '<path d="M7 4v9h10M7 13l-1 7M17 13v7M10 9h7"/>',
  };
  GT.i = (n, cls = "icon") => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n] || ""}</svg>`;

  const inr = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });
  GT.money = (n) => "₹" + inr.format(Math.round(n));
  GT.esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  GT.plural = (n, one, many) => `${n} ${n === 1 ? one : many || one + "s"}`;
  GT.party = (a, c) => GT.plural(a, "adult") + (c ? ", " + GT.plural(c, "child", "children") : "");

  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  // Dates are kept as YYYY-MM-DD strings and parsed as local dates.
  GT.d = (s) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  GT.iso = (dt) => `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`;
  GT.addDays = (s, n) => { const dt = GT.d(s); dt.setDate(dt.getDate() + n); return GT.iso(dt); };
  GT.fmtDate = (s, withDay) => { if (!s) return ""; const dt = GT.d(s); return `${withDay ? DAYS[dt.getDay()] + ", " : ""}${dt.getDate()} ${MONTHS[dt.getMonth()]} ${dt.getFullYear()}`; };
  GT.short = (s) => { if (!s) return ""; const dt = GT.d(s); return `${DAYS[dt.getDay()]} ${dt.getDate()} ${MONTHS[dt.getMonth()]}`; };
  GT.nightsBetween = (a, b) => Math.round((GT.d(b) - GT.d(a)) / 86400000);

  /* ---------- Pricing (stands in for the server quote) ---------- */
  const finish = (GT.finishQuote = (q, product) => {
    q.advancePct = GT.advanceOf(q.kind, product);
    q.advance = Math.round((q.total * q.advancePct) / 100);
    q.balance = q.total - q.advance;
    q.balanceOn = q.start ? GT.balanceDate(q.start) : "";
    q.balanceText = q.kind === "cab" ? "Balance, paid to the driver" : q.balanceOn ? `Balance by ${q.balanceOn}` : "Balance before the trip";
    return q;
  });

  GT.quoteRoom = (prop, room, rate, st) => {
    const nights = Math.max(1, GT.nightsBetween(st.checkin, st.checkout));
    const roomsTotal = rate.perNight * nights * st.rooms;
    const extraAdults = Math.max(0, st.adults - room.base * st.rooms);
    const lines = [[`${room.name} · ${rate.name} · ${GT.plural(st.rooms, "room")} × ${GT.plural(nights, "night")}`, roomsTotal]];
    if (extraAdults) lines.push([`Extra adult × ${extraAdults} · ${GT.money(prop.extraAdult)} a night`, extraAdults * prop.extraAdult * nights]);
    if (st.children) lines.push([`Child 6–11 × ${st.children} · ${GT.money(600)} a night`, st.children * 600 * nights]);
    const total = lines.reduce((s, l) => s + l[1], 0);
    return finish({ kind: "room", lines, total, nights, extraAdults, start: st.checkin, scope: `${GT.plural(nights, "night")} · ${GT.plural(st.rooms, "room")} · ${GT.party(st.adults, st.children)} · taxes included` });
  };

  GT.quoteCab = (route, veh, trip, days) => {
    let lines = [], included, terms;
    if (trip === "airport") {
      const fare = Math.round((route.km * veh.perKm + 400) / 50) * 50;
      lines = [[`${veh.name} · airport transfer, fixed fare`, fare]];
      included = `${route.km} km`;
      terms = [["Tolls and airport parking", "Included"], ["Free waiting after landing", "60 min"], ["Extra waiting", "₹150 per 30 min"], ["Driver allowance", "Included"]];
    } else if (trip === "round") {
      const km = Math.max(route.km * 2, 250 * days);
      lines = [[`${veh.name} · ${km} km at ${GT.money(veh.perKm)}/km`, km * veh.perKm], [`Driver allowance · ${GT.plural(days, "day")}`, 300 * days]];
      included = `${km} km (250 km a day minimum)`;
      terms = [["Tolls, parking, state permits", "Extra, paid at actuals"], ["Extra distance", `${GT.money(veh.perKm)} per km`], ["Driver night stay", "Included in allowance"], ["Hill-station AC use", "Included"]];
    } else {
      lines = [[`${veh.name} · ${route.km} km at ${GT.money(veh.perKm)}/km`, route.km * veh.perKm]];
      if (route.km > 200) lines.push(["Driver allowance", 300]);
      included = `${route.km} km`;
      terms = [["Tolls and parking", "Extra, paid at actuals"], ["Extra distance", `${GT.money(veh.perKm)} per km`], ["Waiting at pickup", "30 min free"], ["Return of empty car", "Included"]];
    }
    const total = lines.reduce((s, l) => s + l[1], 0);
    return finish({ kind: "cab", lines, total, included, terms, scope: `${route.from} to ${route.to} · ${veh.seats} seats · taxes included` });
  };

  /* ---------- Shared components ---------- */
  GT.stars = (r, n) => `<span class="rating">${GT.i("star")}${r.toFixed(1)}${n ? ` <span class="muted" style="font-weight:400">(${n})</span>` : ""}</span>`;

  GT.mediaTag = () => `<span class="art-tag">Sample photo</span>`;

  /* Short facts with recognisable icons; ticks are kept for lists of what is included. */
  GT.packageFacts = (p) => `<div class="pfacts"><span>${GT.i("bed")}${GT.plural(p.nights, "night")}</span><span>${GT.i("car")}Private car</span><span>${GT.i("food")}${p.meals}</span></div>`;
  GT.routeTags = (p) => `<div class="route">${p.route.map(([s, n]) => `<span>${s} · ${GT.plural(n, "night")}</span>`).join(`<i>${GT.i("right")}</i>`)}</div>`;
  /* Lowest quality-tier price per person, with the price before the offer when there is one. */
  GT.packageFrom = (p) => { const low = Math.min(...Object.keys(p.tiers).filter((k) => !GT.packageTiers[k].experience).map((k) => p.tiers[k])); return { now: low / 2, was: GT.wasPrice(p, low) / 2, save: (GT.wasPrice(p, low) - low) / 2 }; };
  GT.offerTag = (p) => (p.offer ? `<span class="badge save">${GT.i("tag")}Save ${GT.money(GT.packageFrom(p).save)} each</span>` : "");

  GT.packageCard = (p) => {
    const f = GT.packageFrom(p), tiers = Object.keys(p.tiers).filter((k) => !GT.packageTiers[k].experience).length;
    return `<a class="card p-card" href="#package-${p.slug}">
      <div class="media">${GT.art(p.art)}${p.reviews > 150 ? '<span class="badge brand">Popular</span>' : ""}</div>
      <div class="body">
        <div class="meta"><span>${GT.esc(p.dest)}, ${GT.esc(p.region)}</span>${GT.stars(p.rating, p.reviews)}</div>
        <h3>${GT.esc(p.name)}</h3>
        <div class="small"><b>${p.days} days / ${p.nights} nights</b> · pickup in ${GT.esc(p.pickupCity)}</div>
        ${GT.routeTags(p)}
        ${GT.packageFacts(p)}
        <div class="foot"><div><div class="from">From, per person for 2</div><div class="amount num">${GT.money(f.now)}${f.save ? ` <s class="was">${GT.money(f.was)}</s>` : ""}</div></div>${f.save ? GT.offerTag(p) : `<span class="badge soft">${tiers} tiers</span>`}</div>
      </div></a>`;
  };

  const AMENITY = { "Pool": "pool", "Restaurant": "food", "Free Wi-Fi": "wifi", "Parking": "parking", "Campfire": "fire", "Kids play area": "play", "Tree house": "tree", "Plantation walk": "walk", "River view": "view", "Lake view": "view", "Sea view": "view", "Spa": "spa", "Home food": "food", "Kerala breakfast": "food", "Café": "cup" };
  GT.amenityList = (list, cls = "amen") => `<div class="${cls}">${list.map((a) => `<span>${GT.i(AMENITY[a] || "info")}${a}</span>`).join("")}</div>`;

  GT.roomCard = (h) => `<a class="card p-card" href="#room-${h.slug}">
      <div class="media">${GT.art(h.art)}<span class="badge">${h.tier[0].toUpperCase() + h.tier.slice(1)}</span></div>
      <div class="body">
        <div class="meta"><span>${GT.esc(h.area)}, ${GT.esc(h.dest)}</span>${GT.stars(h.rating, h.reviews)}</div>
        <h3>${GT.esc(h.name)}</h3>
        ${GT.amenityList((h.amenities || []).slice(0, 3), "pfacts")}
        <div class="foot"><div><div class="from">From, per room per night</div><div class="amount num">${GT.money(h.fromNight || Math.min(...h.rooms.flatMap((r) => r.rates.map((x) => x.perNight))))}</div></div><span class="basis">2 adults incl.</span></div>
      </div></a>`;

  GT.cabRouteCard = (r) => {
    const q = GT.quoteCab(r, GT.vehicles[1], r.airport ? "airport" : "oneway", 1);
    return `<a class="card p-card" href="#cab-${r.slug}">
      <div class="media">${GT.art(r.art)}${r.airport ? '<span class="badge">Airport</span>' : ""}</div>
      <div class="body">
        <h3>${GT.esc(r.from)} to ${GT.esc(r.to)}</h3>
        <div class="meta"><span>${r.km} km</span><span>about ${r.hours}</span></div>
        <div class="foot"><div><div class="from">Sedan, ${r.airport ? "fixed fare" : "one way"}</div><div class="amount num">${GT.money(q.total)}</div></div><span class="basis">${r.airport ? "Tolls included" : "Tolls extra"}</span></div>
      </div></a>`;
  };

  GT.notice = (kind, html, icon) => `<div class="notice ${kind}" role="${kind === "err" ? "alert" : "note"}">${GT.i(icon || { info: "info", ok: "check", warn: "alert", err: "alert" }[kind])}<div>${html}</div></div>`;

  GT.stepper = (id, label, sub, val, min, max) => `<div class="stepper-row"><div><b>${label}</b>${sub ? `<div class="tiny muted">${sub}</div>` : ""}</div>
    <div class="stepper" data-stepper="${id}"><button type="button" data-d="-1" aria-label="Fewer ${label.toLowerCase()}" ${val <= min ? "disabled" : ""}>−</button><output aria-live="polite" aria-label="${label}">${val}</output><button type="button" data-d="1" aria-label="More ${label.toLowerCase()}" ${val >= max ? "disabled" : ""}>+</button></div></div>`;

  /* PriceSummary: one quote drives the saving, final price, advance and balance. */
  GT.priceSummary = (q, opts = {}) => `<div class="lines${opts.updating ? " updating" : ""}" ${opts.updating ? 'aria-busy="true"' : ""}>
      ${q.lines.map(([l, v, zero]) => `<div class="${v < 0 ? "neg" : ""}"><span>${GT.esc(l)}</span><span>${v < 0 ? "−" + GT.money(-v) : v === 0 && zero ? zero : GT.money(v)}</span></div>`).join("")}
      <div class="total"><span>Trip price</span><span>${q.save ? `<s class="was">${GT.money(q.total + q.save)}</s> ` : ""}${GT.money(q.total)}</span></div>
      ${q.save ? `<div class="saving"><span>${GT.i("tag")}You save</span><span>${GT.money(q.save)}</span></div>` : ""}
      <div class="due"><span>Due today (${q.advancePct}% advance)</span><span>${GT.money(q.advance)}</span></div>
      <div><span>${q.balanceText || "Balance before the trip"}</span><span>${GT.money(q.balance)}</span></div>
    </div>
    <div class="scope">${GT.esc(q.scope)}</div>`;

  GT.bookbar = (q, label, action, note) => `<div class="bookbar" id="bookbar"><div class="bb-price"><small>${note || `Trip price ${GT.money(q.total)}`}</small><b>${GT.money(q.advance)}</b> <span class="tiny muted">due today</span></div><button class="btn btn-primary btn-cta" data-act="open-book" aria-controls="book-sheet">${label}</button></div>`;

  GT.trustMini = () => `<div class="trust-mini"><div>${GT.i("shield")}Secure payment through Razorpay</div><div>${GT.i("wallet")}Pay the balance before your trip</div><div>${GT.i("headset")}Help from people, ${GT.site.hours}</div></div>`;

  GT.faqList = (list) => list.map((f) => `<details class="faq"><summary>${GT.esc(f.q)}</summary><p>${GT.esc(f.a)}</p></details>`).join("");

  GT.reviewCards = (list) => list.map((r) => `<article class="card review"><div class="row between">${GT.stars(r.rating)}<span class="tiny muted">${r.when}</span></div><p>${GT.esc(r.text)}</p><div class="who"><b style="color:var(--fg)">${GT.esc(r.who)}</b>, ${GT.esc(r.from)} · ${GT.esc(r.product)}</div></article>`).join("");

  /* One row that swipes on a phone and has arrows on a computer. The next card always shows a little. */
  GT.slider = (label, cards) => `<div class="slider"><div class="track" tabindex="0" role="group" aria-label="${label}">${cards}</div>
      <button class="gal-nav prev" data-slide="-1" aria-label="Previous ${label.toLowerCase()}" disabled>${GT.i("left")}</button><button class="gal-nav next" data-slide="1" aria-label="More ${label.toLowerCase()}">${GT.i("right")}</button></div>`;

  GT.crumbs = (items) => `<nav class="crumbs" aria-label="Breadcrumb">${items.map(([t, h], i) => (h ? `<a href="${h}">${t}</a>` : `<span aria-current="page">${t}</span>`) + (i < items.length - 1 ? "<span>/</span>" : "")).join("")}</nav>`;

  /* Gallery: photos open full size, grouped by property, room, bathroom and facilities. */
  GT.gallery = (title, groups) => {
    GT.gal = { title, groups };
    // The first photo of each group leads, then the rest.
    const all = groups.flatMap((gr, g) => gr.photos.map((ph, n) => ({ g, n, ph })));
    const lead = all.slice().sort((a, b) => a.n - b.n || a.g - b.g);
    const cell = (x) => `<button data-o="gallery" data-g="${x.g}" data-n="${x.n}" aria-label="Open photo: ${GT.esc(x.ph[1])}">${GT.art(x.ph[0], x.ph[1])}</button>`;
    return `<div class="gal-wrap">
      <div class="gallery-m" id="galm" tabindex="0" aria-label="Photo gallery">${lead.slice(0, 8).map(cell).join("")}</div>
      <button class="gal-nav prev" data-gal="-1" aria-label="Previous photo">${GT.i("left")}</button><button class="gal-nav next" data-gal="1" aria-label="Next photo">${GT.i("right")}</button>
      <span class="gal-count" id="galc">1 / ${Math.min(8, lead.length)}</span>
      <div class="gallery-d">${lead.slice(0, 5).map(cell).join("")}</div>
      <button class="btn btn-outline btn-sm gal-all" data-o="gallery">${GT.i("image")}View all ${all.length} photos</button>
    </div><p class="demo-note" style="margin-top:6px">Sample photos stand in for verified photos of each property and room.</p>`;
  };

  /* ---------- Search (product tabs keep their own draft) ---------- */
  const TABS = [["packages", "Packages", "bag"], ["rooms", "Rooms", "bed"], ["cabs", "Cabs", "car"]];
  const PH = { packages: "Wayanad, Munnar, Andaman…", rooms: "Wayanad, Munnar, a resort name…", cabs: "Airport, city or hotel" };

  GT.searchBox = (compact) => {
    const s = GT.S.search, t = s.active, d = s[t];
    let fields;
    if (t === "packages") {
      fields = `<div class="search-fields sf-swap">
        ${placeField("place", "Where to?", d.place, PH.packages)}
        <div class="field">${GT.i("cal")}<label for="sf-date">When</label><input id="sf-date" type="date" value="${d.date || ""}" min="${GT.site.today}" aria-describedby="sf-date-h"><span id="sf-date-h" class="sr">Optional</span></div>
        ${travField(d)}
        <button class="btn btn-primary btn-cta" style="min-height:56px" data-act="search">${GT.i("search")}Search</button></div>`;
    } else if (t === "rooms") {
      fields = `<div class="search-fields rooms sf-swap">
        ${placeField("place", "Where to stay?", d.place, PH.rooms)}
        <div class="field">${GT.i("cal")}<label for="sf-in">Check-in · check-out</label><div class="when"><input id="sf-in" type="date" value="${d.checkin}" min="${GT.site.today}" aria-label="Check-in"><span class="muted">–</span><input id="sf-out" type="date" value="${d.checkout}" min="${GT.addDays(d.checkin, 1)}" aria-label="Check-out"></div></div>
        ${travField(d, true)}
        <button class="btn btn-primary btn-cta" style="min-height:56px" data-act="search">${GT.i("search")}Search</button></div>`;
    } else {
      fields = `<div class="search-fields cab sf-swap">
        ${placeField("from", "Pickup", d.from, PH.cabs)}
        ${placeField("to", "Drop", d.to, "City, hotel or resort")}
        <div class="field">${GT.i("cal")}<label for="sf-cdate">Pickup date and time</label><div class="when"><input id="sf-cdate" type="date" value="${d.date || ""}" min="${GT.site.today}" aria-label="Pickup date"><input id="sf-ctime" type="time" value="${d.time}" aria-label="Pickup time"></div></div>
        <div class="field">${GT.i("route")}<label for="sf-trip">Trip type</label><select id="sf-trip">${GT.tripTypes.map((x) => `<option value="${x.id}" ${x.id === d.trip ? "selected" : ""}>${x.name}</option>`).join("")}</select></div>
        <button class="btn btn-primary btn-cta" style="min-height:56px" data-act="search">${GT.i("search")}Search</button></div>`;
    }
    const pops = t === "cabs" ? ["Kochi Airport (COK)", "Kozhikode Airport (CCJ)", "Bengaluru"] : ["Wayanad", "Munnar", "Alleppey", "Lakshadweep"];
    return `<form class="search" id="searchbox" role="search" aria-label="Search trips" novalidate>
      <div class="tabs" role="tablist" aria-label="What are you booking?">${TABS.map(([k, l, ic]) => `<button type="button" role="tab" aria-selected="${k === t}" data-tab="${k}">${GT.i(ic)}${l}</button>`).join("")}</div>
      <div id="sf-body">${fields}</div>
      <div id="sf-err"></div>
      ${compact ? "" : `<div class="popular"><span>Popular</span><div class="chips wrap-chips">${pops.map((p) => `<button type="button" class="chip" aria-pressed="${(t === "cabs" ? d.from : d.place) === p}" data-pop="${p}">${p}</button>`).join("")}</div></div>`}
    </form>`;
  };

  function placeField(key, label, val, ph) {
    return `<div class="field" data-place="${key}">${GT.i("pin")}<label for="sf-${key}">${label}</label><input id="sf-${key}" autocomplete="off" role="combobox" aria-expanded="false" aria-controls="sg-${key}" aria-autocomplete="list" value="${GT.esc(val || "")}" placeholder="${ph}"><div class="suggest" id="sg-${key}" role="listbox" hidden></div></div>`;
  }
  function travField(d, rooms) {
    const label = (rooms ? GT.plural(d.rooms, "room") + " · " : "") + GT.party(d.adults, d.children);
    return `<div class="field" style="position:relative">${GT.i("users")}<label for="sf-trav">${rooms ? "Rooms and guests" : "Travellers"}</label><button type="button" class="val" id="sf-trav" aria-haspopup="dialog" aria-expanded="false">${label}</button>
      <div class="pop" id="sf-travpop" role="dialog" aria-label="${rooms ? "Rooms and guests" : "Travellers"}" hidden>
        ${rooms ? GT.stepper("rooms", "Rooms", "", d.rooms, 1, 6) : ""}
        ${GT.stepper("adults", "Adults", "12 years and over", d.adults, 1, 16)}
        ${GT.stepper("children", "Children", "0–11 years", d.children, 0, 8)}
        ${rooms ? `<p class="tiny muted" style="margin:8px 0 0">Each room includes 2 adults. You choose which guests share which room after picking a room type.</p>` : ""}
        <button type="button" class="btn btn-dark btn-block btn-sm" style="margin-top:10px" data-act="trav-done">Done</button></div></div>`;
  }

  GT.placesFor = (product, q) => {
    const ql = (q || "").toLowerCase();
    return GT.places.filter((p) => p.products.includes(product) && (!ql || p.name.toLowerCase().includes(ql)));
  };
})();
