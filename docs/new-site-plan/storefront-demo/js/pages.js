/*
 * Page renderers. Each returns HTML; interactive parts re-render through GT.part(id).
 * The comment above each page names the matching gotripzee_frontend route.
 */
(function () {
  const i = (n, c) => GT.i(n, c), m = GT.money, e = GT.esc;
  const pages = (GT.pages = {});

  /* ---------- Shell ---------- */
  const themeSeg = () => `<div class="seg theme-seg" role="group" aria-label="Appearance">${[["light", "Light", "sun"], ["dark", "Dark", "moon"]].map(([k, l, ic]) => `<button data-theme-set="${k}" aria-pressed="${GT.S.theme === k}">${i(ic)}${l}</button>`).join("")}</div>`;
  GT.header = (route) => {
    const cur = (k) => (route.startsWith(k) ? 'aria-current="page"' : "");
    const signed = GT.S.signedIn, dark = GT.S.theme === "dark";
    return `<div class="demo-ribbon">Design demo with dummy data. Prices, reviews, people and availability are invented. <a href="#all-pages">See every page and state</a></div>
    <div class="topbar"><div class="wrap"><span class="adv">Pay an advance to book, the balance before your trip</span><a href="tel:${GT.site.phone.replace(/\s/g, "")}">${i("phone")}Call ${GT.site.phone}</a></div></div>
    <header class="header"><div class="wrap">
      <button class="btn btn-ghost menu-btn" style="padding:0 10px" data-act="menu" aria-label="Open menu" aria-expanded="false">${i("menu")}</button>
      <a class="logo" href="#home" aria-label="GoTripzee home">Go<b>Tripzee</b></a>
      <nav class="nav" aria-label="Main"><a href="#packages" ${cur("package")}>Packages</a><a href="#rooms" ${cur("room")}>Rooms</a><a href="#cabs" ${cur("cab")}>Cabs</a>
        <span class="nav-drop"><button type="button" data-act="dests" aria-expanded="false" aria-controls="dest-menu" ${cur("destination")}>Destinations${i("down")}</button>
          <span class="dest-menu" id="dest-menu" hidden>${GT.destinations.map((d) => `<a href="#destination-${d.slug}"><span class="thumb">${GT.art(d.art, "")}</span><span><b>${d.name}</b><span class="tiny muted">${d.line}</span></span></a>`).join("")}<a class="all" href="#destinations">See all destinations${i("right")}</a></span></span>
        <a href="#contact" ${cur("contact")}>Contact</a></nav>
      <div class="head-actions">
        <button class="btn btn-ghost btn-sm theme-btn" data-theme-set="${dark ? "light" : "dark"}" aria-label="Switch to ${dark ? "light" : "dark"} view">${i(dark ? "sun" : "moon")}<span>${dark ? "Light" : "Dark"}</span></button>
        <button class="btn btn-outline btn-sm btn-call" data-o="chat">${i("wa", "icon wa-ic")}WhatsApp</button>
        <a class="btn btn-outline btn-sm btn-plan" href="#plan-my-trip">Plan my trip</a>
        <a class="btn btn-ghost btn-sm" href="${signed ? "#account" : "#login"}" aria-label="${signed ? "My account" : "Log in"}">${i("user")}<span class="nav-label">${signed ? "Account" : "Log in"}</span></a>
      </div></div></header>
    <div class="drawer" id="drawer" aria-hidden="true"><div class="scrim" data-act="menu-close"></div><nav class="panel" aria-label="Menu">
      <div class="row between"><a class="logo" href="#home">Go<b>Tripzee</b></a><button class="btn btn-ghost" data-act="menu-close" aria-label="Close menu">${i("x")}</button></div>
      <h4>Explore</h4>
      <div class="menu-tiles">${[["packages", "Packages", "bag", "package"], ["rooms", "Rooms", "bed", "room"], ["cabs", "Cabs", "car", "cab"]].map(([h, t, ic, k]) => `<a href="#${h}" ${cur(k)}>${i(ic)}${t}</a>`).join("")}</div>
      <details class="menu-dest"><summary>${i("pin")}Destinations${i("down", "icon chev")}</summary><div>${GT.destinations.map((d) => `<a href="#destination-${d.slug}">${d.name}</a>`).join("")}<a href="#destinations"><b>See all destinations</b></a></div></details>
      <a class="btn btn-primary btn-block" href="#plan-my-trip">${i("route")}Plan my trip</a>
      <h4>Help and account</h4>
      <a class="quiet" href="#contact">${i("phone")}Contact us</a>
      <a class="quiet" href="${signed ? "#account" : "#login"}">${i("user")}${signed ? "My account and bookings" : "Log in or sign up"}</a>
      <div class="quiet">${i(dark ? "moon" : "sun")}<span style="flex:1">Appearance</span>${themeSeg()}</div>
      <button class="btn btn-wa btn-block" data-o="chat">${i("wa")}Chat on WhatsApp</button>
    </nav></div>`;
  };

  GT.footer = () => `<footer class="footer"><div class="wrap">
    <div class="cols">
      <div><a class="logo" href="#home">Go<b>Tripzee</b></a><p style="margin-top:10px;color:#cbcbc7">Packages, rooms and cabs across Kerala and beyond, planned by a team in Bengaluru and Wayanad.</p>${themeSeg()}</div>
      <div><h4>Book</h4><ul><li><a href="#packages">Packages</a></li><li><a href="#rooms">Rooms</a></li><li><a href="#cabs">Cabs</a></li><li><a href="#plan-my-trip">Plan my trip</a></li></ul></div>
      <div><h4>Destinations</h4><ul>${GT.destinations.slice(0, 5).map((d) => `<li><a href="#destination-${d.slug}">${d.name}</a></li>`).join("")}<li><a href="#destinations">See all</a></li></ul></div>
      <div><h4>Help</h4><ul><li><a href="#faqs">FAQs</a></li><li><a href="#faqs">Cancellation and refunds</a></li><li><a href="#contact">Contact us</a></li><li><a href="#account-bookings">Manage a booking</a></li></ul></div>
      <div><h4>Talk to us</h4><ul><li>${GT.site.phone}</li><li>${GT.site.hours}</li><li>${GT.site.email}</li></ul></div>
    </div>
    <div class="legal"><span>© 2026 Tripzee Tours Pvt Ltd · sample address and numbers for the demo</span><span><a href="#about">About</a> · <a href="#faqs">Terms</a> · <a href="#faqs">Privacy</a></span></div>
  </div></footer>`;

  /* ---------- Home · app/(site)/page.tsx ---------- */
  pages.home = (arg, route) => {
    const outage = GT.S.outage || route === "home-outage";
    const hero = `<section class="hero"><div class="bg">${GT.art("tea").replace('loading="lazy"', 'loading="eager" fetchpriority="high"')}</div><div class="wrap">
      <div class="hero-grid"><div>
      <h1>Handpicked trips across South India and beyond</h1>
      <p class="lede">Kerala stays, island escapes and weekend getaways with clear prices. Pay an advance to book.</p>
      ${outage ? "" : `<a class="rating-link" href="#home" data-jump="reviews">${GT.stars(4.7)}<span>1,284 traveller reviews</span></a>`}
      </div>
      <div class="float-cards">
        <a class="float-card" href="#package-wayanad-couple-escape"><div class="fm">${GT.art("treehouse")}</div><div class="fb"><b>Tree house night in Wayanad${i("arrow")}</b>Add to the Couple Escape for ${m(1200)} per person<span class="pill"><span class="live-dot"></span>Available 9–11 Jan</span></div></a>
        <a class="float-card" href="#package-alleppey-houseboat-classic"><div class="fm">${GT.art("backwater")}</div><div class="fb"><b>Alleppey houseboat${i("arrow")}</b>2 days / 1 night from ${m(4900)} per person</div></a>
      </div></div>
      ${GT.searchBox()}
    </div></section>`;
    const trust = `<section class="band" style="padding-block:16px"><div class="wrap"><div class="trust">
      <div><span class="ic">${i("shield")}</span><p style="margin:0"><b>Run by Tripzee Tours</b><span>Teams in Bengaluru and Wayanad</span></p></div>
      <div><span class="ic">${i("wallet")}</span><p style="margin:0"><b>Pay an advance to book</b><span>The page shows how much, and when the rest is due</span></p></div>
      <div><span class="ic">${i("check")}</span><p style="margin:0"><b>One price everywhere</b><span>Card, page and voucher match</span></p></div>
      <div><span class="ic">${i("headset")}</span><p style="margin:0"><b>Call or WhatsApp</b><span>${GT.site.hours}</span></p></div>
    </div></div></section>`;
    if (outage) {
      return hero + trust + `<section class="band"><div class="wrap stack">
        ${GT.notice("warn", `<p><b>We couldn't load trips right now.</b> Search, menus and contact still work. Try again in a moment, or call us on ${GT.site.phone}.</p>`)}
        <button class="btn btn-outline" data-act="retry">${i("refresh")}Try again</button>
        <h2 style="margin-top:24px">Browse by destination</h2>
        <div class="chips" style="flex-wrap:wrap">${GT.destinations.map((d) => `<a class="chip" href="#destination-${d.slug}">${d.name}</a>`).join("")}</div>
        <p class="demo-note">Outage state: no sample listings, prices or review scores are shown in their place.</p>
      </div></section>`;
    }
    const pk = GT.packages.slice(0, 8);
    return hero + trust + `
    <section class="band" style="padding-top:8px"><div class="wrap">
      <div class="section-head"><div><h2>Popular packages</h2><p class="muted">Prices are per person for two travellers, taxes included.</p></div><a class="btn btn-outline btn-sm" href="#packages">View all packages</a></div>
      ${GT.slider("Popular packages", pk.map(GT.packageCard).join(""))}
    </div></section>
    <section class="band"><div class="wrap">
      <div class="section-head"><div><h2>Where to next</h2><p class="muted">Pick a place to see its packages, rooms and cabs.</p></div><a class="btn btn-outline btn-sm" href="#destinations">All destinations</a></div>
      <div class="dest-grid">${GT.destinations.map((d) => `<a class="dest-card" href="#destination-${d.slug}">${GT.art(d.art)}<div class="cap"><h3>${d.name}</h3><span>${d.line}</span><span class="go">Explore ${d.name} ${i("right")}</span></div></a>`).join("")}</div>
    </div></section>
    <section class="band sunk"><div class="wrap">
      <div class="section-head"><div><h2>Top rated rooms in Wayanad</h2><p class="muted">Priced per room per night for two adults.</p></div><a class="btn btn-outline btn-sm" href="#rooms">All rooms</a></div>
      <div class="grid">${GT.properties.filter((p) => p.dest === "Wayanad").slice(0, 4).map(GT.roomCard).join("")}</div>
    </div></section>
    <section class="band"><div class="wrap">
      <div class="section-head"><div><h2>Airport and outstation cabs</h2><p class="muted">Fares show what is included before you book.</p></div><a class="btn btn-outline btn-sm" href="#cabs">All cab routes</a></div>
      <div class="grid">${GT.cabRoutes.slice(0, 3).map(GT.cabRouteCard).join("")}</div>
    </div></section>
    <section class="band sunk" id="sec-reviews"><div class="wrap">
      <div class="section-head"><div><h2>What travellers say</h2><p class="muted">${GT.stars(4.7)} from 1,284 reviews · <span class="demo-note">sample reviews for the demo</span></p></div><a class="btn btn-outline btn-sm" href="#reviews">Read all reviews</a></div>
      ${GT.slider("Reviews", GT.reviewCards(GT.reviews))}
    </div></section>
    <section class="band brand"><div class="wrap">
      <h2>How booking works</h2>
      <div class="how" style="margin-top:14px">
        <div><b>Choose and customise</b><span>Pick a tier, stay or vehicle. The price updates as you go.</span></div>
        <div><b>Get a quote if you like</b><span>We send a written quote with a PDF and WhatsApp link.</span></div>
        <div><b>Pay the advance</b><span>Each trip shows its own percentage. Your voucher arrives automatically.</span></div>
        <div><b>Pay the balance and travel</b><span>We remind you before the balance is due.</span></div>
      </div>
    </div></section>
    <section class="band"><div class="wrap"><div class="cta-band"><div><h2>Not sure where to go?</h2><p>Tell us your dates and budget. A trip planner replies on WhatsApp with options.</p></div><a class="btn btn-primary" href="#plan-my-trip">Plan my trip</a></div></div></section>`;
  };

  /* ---------- Packages listing · app/(site)/packages/page.tsx ---------- */
  pages.packages = () => {
    const f = GT.S.pf;
    const dests = [...new Set(GT.packages.map((p) => p.dest))];
    const durs = [["short", "1–3 days"], ["mid", "4–5 days"], ["long", "6+ days"]];
    const themes = [...new Set(GT.packages.flatMap((p) => p.tags))];
    const durOf = (p) => (p.days <= 3 ? "short" : p.days <= 5 ? "mid" : "long");
    let list = GT.packages.filter((p) => (!f.dest.length || f.dest.includes(p.dest)) && (!f.dur.length || f.dur.includes(durOf(p))) && (!f.days || (f.days === "more" ? p.days > 6 : p.days === f.days)) && (!f.theme.length || f.theme.some((t) => p.tags.includes(t))));
    const low = (p) => Math.min(...Object.entries(p.tiers).filter(([k]) => !GT.packageTiers[k].experience).map(([, v]) => v));
    if (f.sort === "price") list = list.slice().sort((a, b) => low(a) - low(b));
    if (f.sort === "rating") list = list.slice().sort((a, b) => b.rating - a.rating);
    if (f.days === "more") list = list.slice().sort((a, b) => a.days - b.days);
    const inPlace = GT.packages.filter((p) => !f.dest.length || f.dest.includes(p.dest));
    const longer = [...new Set(inPlace.filter((p) => p.days > 6).map((p) => p.days))].sort((a, b) => a - b);
    const isMore = f.days === "more" || f.days > 6;
    const dayBtn = (k, l, on) => `<button class="day-btn" aria-pressed="${on}" data-days="${k}">${l}</button>`;
    const dayPick = `<section class="card day-pick" aria-label="Total days"><div class="row between"><b>Total days</b><button class="link-btn small" data-days="reset" ${f.days || f.dur.length ? "" : "disabled"}>Reset</button></div>
      <div class="day-grid" role="group" aria-label="Exact trip length">${dayBtn("", "Any", !f.days)}${[1, 2, 3, 4, 5, 6].map((n) => dayBtn(n, GT.plural(n, "day"), f.days === n)).join("")}${dayBtn("more", "More days", isMore)}</div>
      ${isMore ? `<div class="longer"><b class="small">Longer trips by duration</b>${longer.length ? longer.map((n) => { const c = inPlace.filter((p) => p.days === n).length; return `<button aria-pressed="${f.days === n}" data-days="${n}"><span>${n} days / ${n - 1} nights</span><span class="muted">${GT.plural(c, "trip")}</span>${i("right")}</button>`; }).join("") : `<p class="small muted" style="margin:0">No trips longer than 6 days here yet. <a href="#plan-my-trip">Ask for one</a>.</p>`}</div>` : ""}
    </section>`;
    const dayLabel = f.days === "more" ? "More than 6 days" : f.days ? `${GT.plural(f.days, "day")} / ${GT.plural(f.days - 1, "night")}` : "";
    const box = (key, val, label, n) => `<label class="check"><input type="checkbox" data-filter="${key}" value="${val}" ${f[key].includes(val) ? "checked" : ""}>${label}<span class="count">${n}</span></label>`;
    const filters = `<fieldset><legend>Destination</legend>${dests.map((d) => box("dest", d, d, GT.packages.filter((p) => p.dest === d).length)).join("")}</fieldset>
      <fieldset><legend>Duration</legend>${durs.map(([k, l]) => box("dur", k, l, GT.packages.filter((p) => durOf(p) === k).length)).join("")}</fieldset>
      <fieldset><legend>Good for</legend>${themes.map((t) => box("theme", t, t, GT.packages.filter((p) => p.tags.includes(t)).length)).join("")}</fieldset>`;
    const q = GT.S.search.packages;
    return `<div class="wrap">${GT.crumbs([["Home", "#home"], ["Packages"]])}
      <h1>Tour packages</h1>
      <div style="margin:12px 0 18px">${GT.searchBox(true)}</div>
      ${dayPick}
      <div class="list-layout">
        <aside class="filters card card-pad" aria-label="Filters">${filters}<button class="link-btn" data-act="clear-filters">Clear filters</button></aside>
        <div>
          <div class="toolbar"><p style="margin:0"><b>${list.length}</b> ${list.length === 1 ? "package" : "packages"}${dayLabel ? ` · <b>${dayLabel}</b>` : ""}</p>
            <div class="row"><button class="btn btn-outline btn-sm filter-open" data-act="open-filters">${i("filter")}Filters${f.dest.length + f.dur.length + f.theme.length ? ` (${f.dest.length + f.dur.length + f.theme.length})` : ""}</button>
            <label class="sr" for="sort">Sort</label><select id="sort" class="select" data-act="sort"><option value="pop" ${f.sort === "pop" ? "selected" : ""}>Popular first</option><option value="price" ${f.sort === "price" ? "selected" : ""}>Lowest price</option><option value="rating" ${f.sort === "rating" ? "selected" : ""}>Highest rated</option></select></div></div>
          <div class="chips wrap-chips" style="margin-bottom:12px">${[...f.dest, ...f.dur.map((k) => durs.find((d) => d[0] === k)[1]), ...f.theme].map((t) => `<span class="chip" aria-pressed="true">${e(t)}</span>`).join("")}</div>
          <div class="result-list">${list.length ? list.map(pkgRow).join("") : `<div class="empty"><h3>No packages match these filters</h3><p class="muted">Pick another length, remove a filter, or ask us to plan one for you.</p><div class="row" style="justify-content:center"><button class="btn btn-outline" data-act="clear-filters">Clear filters</button><a class="btn btn-primary" href="#plan-my-trip">Plan my trip</a></div></div>`}</div>
        </div>
      </div>
      <div class="sheet" id="fsheet" role="dialog" aria-modal="true" aria-label="Filters"><div class="scrim" data-act="close-filters"></div><div class="panel"><div class="grab"></div><div class="row between"><h3 style="margin:0">Filters</h3><button class="btn btn-ghost" data-act="close-filters" aria-label="Close filters">${i("x")}</button></div>${filters}<div class="row"><button class="btn btn-outline" data-act="clear-filters">Clear</button><button class="btn btn-dark" style="flex:1" data-act="close-filters">Show ${list.length} packages</button></div></div></div>
    </div>`;
  };
  function pkgRow(p) {
    const tiers = Object.keys(p.tiers).filter((k) => !GT.packageTiers[k].experience), pr = GT.packageFrom(p);
    return `<a class="card r-card" href="#package-${p.slug}"><div class="media">${GT.art(p.art)}</div><div class="body">
      <div class="meta row" style="gap:10px"><span class="muted small">${e(p.dest)}, ${e(p.region)}</span>${GT.stars(p.rating, p.reviews)}</div>
      <h3 style="margin:0">${e(p.name)}</h3>
      <div class="small"><b>${p.days} days / ${p.nights} nights</b> · pickup in ${e(p.pickupCity)}</div>
      ${GT.routeTags(p)}
      ${GT.packageFacts(p)}
      <div class="small muted">${tiers.map((k) => GT.packageTiers[k].name).join(" · ")}${p.tiers.dome || p.tiers.pool ? " · plus experiences" : ""}</div>
      <div class="side">${GT.offerTag(p)}<div class="from">From, per person for 2</div><div class="amount num">${pr.save ? `<s class="was">${m(pr.was)}</s> ` : ""}${m(pr.now)}</div><div class="basis">Taxes included · ${GT.advanceOf("package", p)}% to book</div><span class="btn btn-dark btn-sm" style="margin-top:8px">See trip</span></div>
    </div></a>`;
  }

  /* ---------- Package page · app/(site)/package/[slug]/page.tsx ---------- */
  pages.package = (slug) => {
    const p = GT.pkgData(slug);
    const s = GT.S.pkg;
    if (s.slug !== p.slug) Object.assign(s, { slug: p.slug, tier: p.tiers.standard ? "standard" : Object.keys(p.tiers)[0], stays: {}, prev: null, change: null, open: [1], stop: 1 });
    const q = GT.quotePackage(s);
    document.body.classList.add("has-bar");
    return `<div class="wrap">${GT.crumbs([["Home", "#home"], ["Packages", "#packages"], [p.dest, `#destination-${p.dest.toLowerCase()}`], [p.name]])}
      <div id="part-gallery">${pkgGallery(p, s)}</div>
      ${s.shared ? `<div style="margin-top:12px">${GT.notice("ok", `<p><b>This is the trip that was shared with you.</b> ${s.shared > 1 ? "One detail in the link is no longer available, so please check the dates and stays." : "The dates, guests and stays are filled in."} Change anything you like.</p>`)}</div>` : ""}
      <div class="pdp">
        <div>
          <div class="row" style="gap:6px">${p.reviews > 150 ? '<span class="badge brand">Best seller</span>' : ""}<span class="badge soft">${p.tags.join(" · ")}</span></div>
          <div class="row between title-row"><h1 style="margin-top:8px">${e(p.name)} · ${p.days} days / ${p.nights} nights</h1><button class="btn btn-outline btn-sm" data-o="share">${i("share")}Share trip</button></div>
          <div class="facts"><span>${i("pin")}${e(p.dest)}, ${e(p.region)}</span><span>${i("moon")}${p.route.map(([s, n]) => `${s} ${GT.plural(n, "night")}`).join(", ")}</span><span>${i("car")}Pickup: ${e(p.pickup)}</span>${GT.stars(p.rating, p.reviews)}</div>
          <nav class="secnav" aria-label="On this page"><div class="scroll">${[["tiers", "Tiers"], ["stays", "Your stays"], ["itinerary", "Itinerary"], ["inclusions", "Included"], ["policies", "Policies"], ["reviews", "Reviews"], ["faq", "FAQs"]].map(([h, t]) => `<a href="#package-${p.slug}" data-jump="${h}">${t}</a>`).join("")}</div></nav>
          <section id="sec-overview"><h2 class="sr">Overview</h2><ul class="highlights">${p.highlights.map((h) => `<li>${i("check")}${e(h)}</li>`).join("")}</ul></section>
          <section id="sec-tiers"><div class="section-head"><div><h2>Choose a tier</h2><p class="muted small">Prices are for the whole trip for 2 adults; the per-person amount is shown under each.</p></div><a class="small" href="#compare-${p.slug}">Compare tiers side by side</a></div>
            <div id="part-tiers">${pkgTiers(p, s)}</div>
          </section>
          <section id="sec-stays"><h2>Your stays, night by night</h2><p class="muted small">Change the property or only the room, for one night or more. The other nights stay as they are.</p>
            <div id="part-stays">${pkgStays(p, s)}</div>
          </section>
          <section id="sec-itinerary"><h2>Day by day</h2><p class="muted small">Tap a stop to open its days.</p>
            <div id="part-route">${routeOverview(p, s)}</div>
            <div class="legend">${statusChip("included")}${statusChip("extra")}${statusChip("optional")}${statusChip("unconfirmed")}</div>
            <div class="days" id="part-days">${pkgDays(p, s)}</div>
          </section>
          <section id="sec-inclusions"><h2>What's included</h2><div class="incl">
            <div class="yes"><h4>Included</h4><ul>${p.includes.map((x) => `<li>${i("check")}${e(x)}</li>`).join("")}</ul></div>
            <div class="no"><h4>Not included</h4><ul>${p.excludes.map((x) => `<li>${i("x")}${e(x)}</li>`).join("")}</ul></div></div></section>
          <section id="sec-policies"><h2>Payment and cancellation</h2>
            <div class="stack small"><p><b>To book:</b> pay a ${q.advancePct}% advance online. The balance is due 3 days before the trip starts. The percentage is set for this package.</p>
            <p><b>Cancellation:</b> free until 15 days before the trip, then 25% of the trip price until 7 days before, then non-refundable. The advance is refunded in full if we cannot confirm your stay.</p>
            <p><b>Changes after booking:</b> send a change request. We confirm the new price before anything changes.</p><a href="#faqs">Read the full refund policy</a></div></section>
          <section id="sec-reviews"><div class="section-head"><div><h2>Reviews</h2><p class="muted small">${GT.stars(p.rating, p.reviews)} · <span class="demo-note">sample reviews</span></p></div><a class="small" href="#reviews">Read all reviews</a></div>${GT.slider("Reviews", GT.reviewCards(GT.reviews.slice(0, 3)))}</section>
          <section id="sec-faq"><h2>FAQs</h2>${GT.faqList(GT.faqs.slice(0, 5))}</section>
        </div>
        <aside class="pdp-aside" id="book-sheet" aria-label="Booking form"><div class="sheet-head"><b>Your booking</b><button class="btn btn-ghost btn-sm" data-act="close-book" aria-label="Close booking form">${i("x")}</button></div><div class="card" id="part-aside">${pkgAside(p, s, q)}</div></aside>
      </div></div>
      <div class="book-scrim" data-act="close-book"></div><div id="part-bar">${pkgBar(s, q)}</div>`;
  };

  const pkgBar = (s, q) => GT.bookbar(q, "Book now", "pkg-book", `${GT.packageTiers[s.tier].name} · ${m(q.total)}${q.save ? ` · <span class="save-txt">you save ${m(q.save)}</span>` : ""}`);
  let galleryFor = "";
  function pkgGallery(p, s) {
    galleryFor = GT.nights(p, s).map((x) => x.stay.id).join();
    const seen = new Set(), stays = GT.nights(p, s).filter((x) => !seen.has(x.stay.id) && seen.add(x.stay.id)).map((x) => x.stay);
    const pick = (name, g) => ({ name, photos: stays.flatMap((st) => GT.stayPhotos(st)[g].photos.slice(0, g > 1 ? 4 : 2)).filter((ph, k, all) => all.findIndex((y) => y[0] === ph[0] && y[1] === ph[1]) === k) });
    const area = GT.destinations.find((d) => d.name === p.dest);
    return GT.gallery(p.name, [{ name: "Places", photos: [[p.art, p.dest], ...(area && area.art !== p.art ? [[area.art, area.name]] : [])] }, pick("Properties", 0), pick("Rooms", 1), pick("Bathrooms", 2), pick("Facilities", 3)]);
  }
  function statusChip(s) {
    return `<span class="status ${s}">${{ included: "Included", extra: "Entry extra", optional: "Optional", unconfirmed: "Cost unconfirmed" }[s]}</span>`;
  }

  function pkgTiers(p, s) {
    const keys = Object.keys(p.tiers);
    const q = (k) => p.tiers[k] / 2;
    const group = (list, label) => list.length ? `<h3 class="small muted" style="margin:14px 0 8px;font-family:var(--body)">${label}</h3><div class="tiers" role="radiogroup" aria-label="${label}">${list.map((k) => `<button class="tier" role="radio" aria-checked="${s.tier === k}" data-tier="${k}"><div class="media">${GT.art(GT.packageTiers[k].art)}</div><div class="t-body"><b>${GT.packageTiers[k].name}</b><span class="line">${GT.packageTiers[k].line.replace("Experience · ", "")}</span><span class="pp">${m(q(k))} <span class="tiny muted" style="font-weight:400">per person</span></span><span class="tiny muted">${m(p.tiers[k])} for 2</span></div></button>`).join("")}</div>` : "";
    return group(keys.filter((k) => !GT.packageTiers[k].experience), "Quality tiers") + group(keys.filter((k) => GT.packageTiers[k].experience), "Or pick an experience stay");
  }

  function pkgStays(p, s) {
    const heads = s.adults + s.children;
    const ch = s.change ? `<div class="change flash" role="status"><div>${s.change}</div><button class="btn btn-outline btn-sm" data-act="pkg-undo">${i("undo")}Undo</button></div>` : "";
    return `${s.changeAt ? "" : ch}<div class="nights">${GT.nights(p, s).map((x) => {
      const free = GT.stays[x.area];
      return `<article class="card night"><button class="night-photo" data-o="stay-photos" data-area="${e(x.area)}" data-id="${x.stay.id}" data-group="1" aria-label="Photos of ${e(x.stay.room.name)}, ${e(x.stay.prop.name)}">${GT.art(x.stay.room.art, x.stay.room.name)}<span>${i("image")}Photos</span></button>
        <div class="night-body"><div class="row between" style="gap:4px 10px"><b class="small">Night ${x.n} · ${GT.short(x.date)}</b>${stayChip()}</div>
          <h3>${e(x.stay.room.name)}</h3><div>${e(x.stay.prop.name)}, ${e(x.stay.prop.place)}</div>
          <div class="pfacts"><span>${i("bed")}${e(x.stay.room.bed)}</span><span>${i("food")}${e(p.meals)}</span>${x.stay.room.privatePool ? `<span>${i("pool")}Private pool</span>` : x.stay.prop.pool ? `<span>${i("pool")}${x.stay.prop.pool}</span>` : ""}</div>
          <div class="small">${x.changed ? `<b>${x.extra ? `+${m(x.extra * heads)} for ${GT.plural(heads, "traveller")}` : "No extra cost"}</b> <span class="muted">instead of ${e(x.planned.room.name)}, ${e(x.planned.prop.name)}</span>` : `<span class="muted">Included in ${GT.packageTiers[s.tier].name}</span>`}</div>
          <div class="row" style="gap:8px;margin-top:4px">${free.length > 1 ? `<button class="btn btn-outline btn-sm" data-o="stay" data-mode="property" data-night="${x.n}" aria-label="Change property for night ${x.n}">Change property</button>` : ""}${x.stay.prop.rooms.length > 1 ? `<button class="btn btn-outline btn-sm" data-o="stay" data-mode="room" data-night="${x.n}" aria-label="Change room for night ${x.n}">Change room</button>` : ""}</div>
        </div></article>${s.changeAt === x.n ? ch : ""}`;
    }).join("")}</div><p class="tiny muted" style="margin:8px 0 0">“Planned stay” means we still confirm the hotel after you book. If we can't confirm it, we offer a similar stay or refund the advance in full.</p>`;
  }
  const stayChip = () => `<span class="badge soft">${i("clock")}Planned stay</span>`;

  function routeOverview(p, s) {
    const st = GT.stopsFor(p), on = (k) => st[k] && st[k][2].some((d) => s.open.includes(d));
    return `<div class="routemap" role="group" aria-label="Route">${st.map(([n, sub, days], k) => `${k ? `<span class="leg ${on(k) && on(k - 1) ? "on" : ""}"></span>` : ""}<button class="stop ${s.stop === k && on(k) ? "on" : ""}" data-stop="${k}" aria-pressed="${s.stop === k && on(k)}" aria-label="${e(n)}, ${sub.toLowerCase()}: open ${days.length > 1 ? `days ${days[0]} to ${days[days.length - 1]}` : `day ${days[0]}`}"><span class="dot"></span><b>${e(n)}</b><span class="tiny">${sub} · ${days.length > 1 ? `days ${days[0]}–${days[days.length - 1]}` : `day ${days[0]}`}</span></button>`).join("")}</div>`;
  }

  function pkgDays(p, s) {
    const nights = GT.nights(p, s), stops = GT.stopsFor(p), lit = stops[s.stop] ? stops[s.stop][2] : [];
    return p.itinerary.map((d) => {
      const x = nights[d.day - 1], open = s.open.includes(d.day);
      const sleep = x ? `<b>${e(x.stay.prop.name)}</b> · ${e(x.stay.room.name)}` : "No overnight stay";
      return `<div class="day ${open ? "on" : ""} ${open && lit.includes(d.day) ? "lit" : ""}" id="day-${d.day}"><button data-day="${d.day}" aria-expanded="${open}"><span class="dn">Day<br>${d.day}</span><span><b>${e(d.title)}</b><span class="sleep"><span>${i(x ? "bed" : "car")}${sleep}</span>${x ? stayChip() : ""}</span></span>${i("down", "icon chev")}</button>
      <div class="dbody"><div class="dfacts"><div>${i("bed")}<span><b>Where you sleep:</b> ${x ? `${e(GT.stayName(x.stay))}<br><button class="link-btn small" data-o="stay-photos" data-area="${e(x.area)}" data-id="${x.stay.id}" data-group="1">See photos</button> · <button class="link-btn small" data-o="stay" data-mode="property" data-night="${x.n}">Change this stay</button>` : "No overnight stay"}</span></div><div>${i("food")}<span><b>Meals:</b> ${e(d.meals)}</span></div><div>${i("car")}<span><b>Transport:</b> ${e(d.drive)}</span></div></div>
      <ul class="items">${d.items.map((it) => `<li>${statusChip(it.s)}<span>${e(it.t)}${it.note ? `<span class="tiny muted" style="display:block">${e(it.note)}</span>` : ""}</span></li>`).join("")}</ul></div></div>`;
    }).join("");
  }

  function pkgAside(p, s, q, updating) {
    const extras = p.itinerary.flatMap((d) => d.items.filter((x) => x.s === "extra" || x.s === "unconfirmed"));
    return `<div class="summary">
      <div><div class="from">${GT.packageTiers[s.tier].name} · trip price for ${GT.party(s.adults, s.children)}</div><div class="amount lg num" id="pkg-total">${m(q.total)}${q.save ? ` <s class="was">${m(q.total + q.save)}</s>` : ""}</div>${q.save ? `<span class="badge save">${i("tag")}You save ${m(q.save)}</span>` : ""}<div class="basis">${m(Math.round(q.total / q.travellers))} per person</div></div>
      <div class="fieldset"><div class="inp"><label for="pkg-date">Start date</label><input id="pkg-date" type="date" value="${s.date}" min="${GT.site.today}"></div>
      <div class="card" style="padding:4px 12px;box-shadow:none">${GT.stepper("pkg-adults", "Adults", "", s.adults, 1, 12)}${GT.stepper("pkg-children", "Children", "6–11 years", s.children, 0, 6)}</div></div>
      <div class="mini-stays">${GT.nights(p, s).map((x) => `<div><span>Night ${x.n}</span><span>${e(x.stay.room.name)}<small>${e(x.stay.prop.name)}</small></span></div>`).join("")}</div>
      ${GT.priceSummary(q, { updating })}
      ${extras.length ? `<div class="notice warn small">${i("ticket")}<p>Not in this price: ${extras.length} entry tickets or activities, listed in the itinerary.</p></div>` : ""}
      <button class="btn btn-primary btn-cta btn-block" data-act="pkg-book">Book now · pay ${m(q.advance)}</button>
      <a class="btn btn-outline btn-block" href="#plan-my-trip" data-act="pkg-quote">Get a free quote instead</a>
      <button class="btn btn-ghost btn-block" data-o="share">${i("share")}Share this trip</button>
      <p class="tiny muted" style="margin:0">A quote reserves nothing. Your trip is booked when the advance is paid and the voucher is sent.</p>
    </div>`;
  }

  GT.refreshPackage = () => {
    const p = GT.pkgData(GT.S.pkg.slug), s = GT.S.pkg, q = GT.quotePackage(s);
    GT.part("part-tiers", pkgTiers(p, s));
    GT.part("part-stays", pkgStays(p, s));
    const shown = GT.nights(p, s).map((x) => x.stay.id).join();
    if (shown !== galleryFor) GT.part("part-gallery", pkgGallery(p, s));
    GT.refreshDays();
    GT.part("part-aside", pkgAside(p, s, q));
    GT.part("part-bar", pkgBar(s, q));
  };
  GT.refreshDays = () => { const p = GT.pkgData(GT.S.pkg.slug); GT.part("part-route", routeOverview(p, GT.S.pkg)); GT.part("part-days", pkgDays(p, GT.S.pkg)); };

  /* ---------- Compare tiers · app/(site)/package/[slug]/compare-tiers/page.tsx ---------- */
  pages.compare = (slug) => {
    const p = GT.pkgData(slug);
    const keys = Object.keys(p.tiers);
    const meals = { budget: "Breakfast", standard: "Breakfast and dinner", premium: "Breakfast and dinner", platinum: "All meals", dome: "Breakfast and dinner", pool: "Breakfast and dinner" };
    const car = { budget: "Hatchback", standard: "Sedan", premium: "Sedan", platinum: "MUV", dome: "Sedan", pool: "MUV" };
    const rows = [
      ["Trip price for 2", (k) => `<b class="num">${m(p.tiers[k])}</b>`],
      ["Per person", (k) => `<span class="num">${m(p.tiers[k] / 2)}</span>`],
      ["Advance to book", (k) => `<span class="num">${m(Math.round((p.tiers[k] * GT.advanceOf("package", p)) / 100))} <span class="tiny muted">(${GT.advanceOf("package", p)}%)</span></span>`],
      ...(p.offer ? [["You save", (k) => `<span class="num save-txt">${m(GT.wasPrice(p, p.tiers[k]) - p.tiers[k])}</span>`]] : []),
      ...p.areas.map((area, n) => [`Night ${n + 1}, planned`, (k) => { const st = GT.findStay(area, p.plan[k][n]); return `${e(st.prop.name)}<br><span class="muted">${e(st.room.name)}</span>`; }]),
      ["Meals", (k) => (p.slug === "wayanad-couple-escape" && meals[k]) || p.meals],
      ["Car", (k) => car[k] || "Sedan"],
      ...(p.slug !== "wayanad-couple-escape" ? [] : [["Candle-light dinner", (k) => (["standard", "premium", "platinum", "dome", "pool"].includes(k) ? `${i("check")}<span class="sr">Yes</span>` : `<span class="muted">No</span>`)]]),
    ];
    return `<div class="wrap">${GT.crumbs([["Home", "#home"], ["Packages", "#packages"], [p.name, `#package-${p.slug}`], ["Compare tiers"]])}
      <h1>Compare tiers · ${e(p.name)}</h1><p class="muted">${p.days} days / ${p.nights} nights for 2 adults. The itinerary is the same in every tier; stays, meals and car change. You can still change any night afterwards.</p>
      <div class="card scroll" style="margin-top:16px"><table><thead><tr><th scope="col">What changes</th>${keys.map((k) => `<th scope="col">${GT.packageTiers[k].name}${GT.packageTiers[k].experience ? ' <span class="badge soft">Experience</span>' : ""}</th>`).join("")}</tr></thead>
      <tbody>${rows.map(([l, f]) => `<tr><th scope="row" style="background:none">${l}</th>${keys.map((k) => `<td>${f(k)}</td>`).join("")}</tr>`).join("")}
      <tr><td></td>${keys.map((k) => `<td><button class="btn btn-dark btn-sm" data-act="pick-tier" data-tier="${k}">Choose</button></td>`).join("")}</tr></tbody></table></div>
      <p class="demo-note" style="margin-top:8px">On a phone the table scrolls sideways inside its card; the page itself never does.</p></div>`;
  };

  /* ---------- Rooms listing · app/(site)/rooms/page.tsx ---------- */
  pages.rooms = () => {
    const f = GT.S.rf;
    const dests = ["Wayanad", "Munnar", "Alleppey", "Varkala", "Kochi", "Thekkady"];
    let list = GT.properties.filter((p) => (!f.dest || p.dest === f.dest) && (!f.tier.length || f.tier.includes(p.tier)));
    const tierBox = (t) => `<label class="check"><input type="checkbox" data-rfilter="tier" value="${t}" ${f.tier.includes(t) ? "checked" : ""}>${t[0].toUpperCase() + t.slice(1)}<span class="count">${GT.properties.filter((p) => p.tier === t).length}</span></label>`;
    const filters = `<fieldset><legend>Room category</legend>${["budget", "standard", "premium"].map(tierBox).join("")}</fieldset>
      <fieldset><legend>Price per night</legend><label class="check"><input type="radio" name="rp" checked>Any</label><label class="check"><input type="radio" name="rp">Under ₹3,000</label><label class="check"><input type="radio" name="rp">₹3,000 – ₹6,000</label><label class="check"><input type="radio" name="rp">Over ₹6,000</label></fieldset>
      <fieldset><legend>Must have</legend>${["Pool", "Restaurant", "Free Wi-Fi", "Parking"].map((a) => `<label class="check"><input type="checkbox">${a}</label>`).join("")}</fieldset>`;
    const s = GT.S.search.rooms;
    return `<div class="wrap">${GT.crumbs([["Home", "#home"], ["Rooms"]])}
      <h1>Rooms, resorts and homestays</h1>
      <div style="margin:12px 0 18px">${GT.searchBox(true)}</div>
      <h2 style="font-size:18px">Choose a destination</h2>
      <div class="chips wrap-chips" style="margin-bottom:18px"><button class="chip" aria-pressed="${!f.dest}" data-rdest="">All</button>${dests.map((d) => `<button class="chip" aria-pressed="${f.dest === d}" data-rdest="${d}">${d}</button>`).join("")}<a class="chip" href="#destinations">View all destinations</a></div>
      <div class="list-layout">
        <aside class="filters card card-pad" aria-label="Filters">${filters}</aside>
        <div>
          <div class="toolbar"><p style="margin:0"><b>${list.length}</b> places to stay${f.dest ? ` in <b>${f.dest}</b>` : ""} · ${GT.fmtDate(s.checkin)} – ${GT.fmtDate(s.checkout)} · ${GT.plural(s.rooms, "room")}, ${GT.party(s.adults, s.children)}</p><button class="btn btn-outline btn-sm filter-open" data-act="open-filters">${i("filter")}Filters</button></div>
          ${list.length ? `<div class="grid">${list.map(GT.roomCard).join("")}</div>` : `<div class="empty"><h3>No rooms listed in ${e(f.dest)} yet</h3><p class="muted">We can still find you a stay. Tell us your dates.</p><a class="btn btn-primary" href="#plan-my-trip">Ask a trip planner</a></div>`}
        </div>
      </div>
      <div class="sheet" id="fsheet" role="dialog" aria-modal="true" aria-label="Filters"><div class="scrim" data-act="close-filters"></div><div class="panel"><div class="grab"></div><div class="row between"><h3 style="margin:0">Filters</h3><button class="btn btn-ghost" data-act="close-filters" aria-label="Close filters">${i("x")}</button></div>${filters}<button class="btn btn-dark btn-block" data-act="close-filters">Show ${list.length} places</button></div></div>
    </div>`;
  };

  /* ---------- Room page · app/(site)/room/[tier]/[slug]/page.tsx ---------- */
  GT.propData = (slug) => {
    const h = GT.properties.find((x) => x.slug === slug) || GT.properties[0];
    if (!h.rooms) {
      Object.assign(h, {
        checkin: "13:00", checkout: "11:00", distance: "Near the town centre", extraAdult: 1000, childBands: [["0–5 years", 0], ["6–11 years", 600]],
        about: `A ${h.tier} stay in ${h.area}, ${h.dest}.`,
        rooms: [{ id: "std", name: "Double room", art: h.tier === "budget" ? "room1" : h.tier === "premium" ? "bed4" : "bed3", bed: "1 queen bed", size: "22 m²", base: 2, max: 3, left: 4, rates: [
          { id: "ro", name: "Room only", meals: "No meals", cancel: { free: false, text: "Non-refundable" }, perNight: h.fromNight },
          { id: "bb", name: "Breakfast and free cancellation", meals: "Breakfast for 2", cancel: { free: true, text: "Free cancellation until 3 days before check-in, 12:00 IST" }, perNight: h.fromNight + 400 }] }],
      });
    }
    return h;
  };

  pages.room = (slug) => {
    const h = GT.propData(slug);
    const st = GT.S.room;
    if (st.slug !== h.slug) Object.assign(st, { slug: h.slug, roomId: h.rooms[0].id, rateId: h.rooms[0].rates[0].id, change: null, prev: null });
    document.body.classList.add("has-bar");
    const { room, rate } = curRoom(h);
    const q = GT.quoteRoom(h, room, rate, st);
    return `<div class="wrap">${GT.crumbs([["Home", "#home"], ["Rooms", "#rooms"], [h.dest, `#destination-${h.dest.toLowerCase()}`], [h.name]])}
      ${GT.gallery(h.name, roomPhotos(h))}
      <div class="pdp">
        <div>
          <span class="badge">${h.tier[0].toUpperCase() + h.tier.slice(1)}</span>
          <h1 style="margin-top:8px">${e(h.name)}, ${e(h.area)}</h1>
          <div class="facts"><span>${i("pin")}${e(h.area)}, ${e(h.dest)} · ${e(h.distance)}</span><span>${i("clock")}Check-in ${h.checkin} · check-out ${h.checkout}</span>${GT.stars(h.rating, h.reviews)}</div>
          <p>${e(h.about)}</p>
          ${GT.amenityList(h.amenities)}
          <section id="sec-rooms" style="border:0"><div class="section-head" style="margin-top:22px"><div><h2>Choose a room and rate</h2><p class="muted small">Totals are for ${GT.plural(q.nights, "night")}, ${GT.plural(st.rooms, "room")}, ${GT.party(st.adults, st.children)}. Each room includes 2 adults.</p></div></div>
            <div id="part-rooms">${roomOptions(h, st)}</div>
          </section>
          <section><h2>Extra guests</h2><div class="kv small"><div><span>Extra adult (from the 3rd adult in a room)</span><b>${m(h.extraAdult)} a night</b></div>${h.childBands.map(([b, v]) => `<div><span>Child ${b}</span><b>${v ? m(v) + " a night" : "Free"}</b></div>`).join("")}</div></section>
          <section><h2>Location</h2><p>${e(h.area)}, ${e(h.dest)}, Kerala. ${e(h.distance)}.</p><a class="btn btn-outline btn-sm" href="https://maps.google.com/?q=${encodeURIComponent(h.area + " " + h.dest)}" target="_blank" rel="noopener">${i("pin")}Open in Maps</a></section>
          <section><h2>Reviews</h2><div class="reviews">${GT.reviewCards(GT.reviews.slice(1, 3))}</div><p class="demo-note">Sample reviews.</p></section>
        </div>
        <aside class="pdp-aside" id="book-sheet" aria-label="Booking form"><div class="sheet-head"><b>Your booking</b><button class="btn btn-ghost btn-sm" data-act="close-book" aria-label="Close booking form">${i("x")}</button></div><div class="card" id="part-raside">${roomAside(h, st, room, rate, q)}</div></aside>
      </div></div>
      <div class="book-scrim" data-act="close-book"></div><div id="part-bar">${GT.bookbar(q, "Reserve", "room-book", `${room.name} · ${rate.name}`)}</div>`;
  };
  /* Photos of a property: outside, each room, bathrooms and what the property has. */
  function roomPhotos(h) {
    const bath = (r) => ["bath1", "bath2", "bath3"][/villa/i.test(r.name) ? 2 : h.rooms.indexOf(r) % 2 + (h.tier === "budget" ? 0 : 1)] || "bath2";
    const fac = [];
    if (h.amenities.includes("Pool")) fac.push(["room3", "Shared pool, open to all guests"]);
    if (h.rooms.some((r) => /pool/i.test(r.name))) fac.push(["pool", "Private pool, Pool Villa only"]);
    if (h.amenities.some((a) => /restaurant|food|breakfast|café/i.test(a))) fac.push(["dining", "Restaurant"]);
    if (h.amenities.includes("Campfire")) fac.push(["campfire", "Evening campfire"]);
    const groups = [{ name: "Property", photos: [[h.art, h.name], ["entrance", "Entrance and reception"], ["aerial", "The area from above"]] },
      { name: "Rooms", photos: h.rooms.flatMap((r) => [[r.art, r.name], ["balcony", `View, ${r.name}`]]) },
      { name: "Bathrooms", photos: h.rooms.map((r) => [bath(r), `Bathroom, ${r.name}`]) }];
    if (fac.length) groups.push({ name: "Facilities", photos: fac });
    return groups;
  }
  function curRoom(h) {
    const st = GT.S.room;
    const room = h.rooms.find((r) => r.id === st.roomId) || h.rooms[0];
    const rate = room.rates.find((r) => r.id === st.rateId) || room.rates[0];
    return { room, rate };
  }
  function roomOptions(h, st) {
    const nights = Math.max(1, GT.nightsBetween(st.checkin, st.checkout));
    return h.rooms.map((r) => {
      const fits = st.adults + st.children <= r.max * st.rooms;
      return `<article class="card room-opt" style="margin-bottom:14px"><button class="rmedia" data-o="gallery" data-g="1" data-n="${2 * h.rooms.indexOf(r)}" aria-label="Photos of ${e(r.name)}">${GT.art(r.art)}<span class="art-tag">${i("image")}Photos</span></button><div>
        <div class="rinfo"><div class="row between"><h3 style="margin:0">${e(r.name)}</h3>${r.left <= 2 ? `<span class="badge warn">${r.left} left on these dates</span>` : ""}</div>
          <div class="facts" style="margin:4px 0 0"><span>${i("bed")}${r.bed}</span><span>${i("users")}Sleeps up to ${r.max} (2 included)</span><span>${r.size}</span></div>
          ${fits ? "" : `<div style="margin-top:8px">${GT.notice("warn", `<p>${GT.party(st.adults, st.children)} is more than ${GT.plural(st.rooms, "room")} of this type can sleep. Add a room or pick a larger room.</p>`)}</div>`}</div>
        <div class="rate-head" aria-hidden="true"><span></span><span>Rate</span><span>Meals</span><span>Cancellation</span><span>Total stay</span></div>
        <div class="rates" role="radiogroup" aria-label="Rates for ${e(r.name)}">${r.rates.map((x) => {
          const qq = GT.quoteRoom(h, r, x, st);
          const sel = st.roomId === r.id && st.rateId === x.id;
          return `<button class="rate" role="radio" aria-checked="${sel}" ${fits ? "" : 'aria-disabled="true"'} data-room="${r.id}" data-rate="${x.id}"><span class="radio"></span>
            <span class="cell"><b>${e(x.name)}</b></span>
            <span class="cell ${x.meals === "No meals" ? "no" : "ok"}">${i(x.meals === "No meals" ? "x" : "food")}${e(x.meals)}</span>
            <span class="cell ${x.cancel.free ? "ok" : "no"}">${i(x.cancel.free ? "check" : "x")}${e(x.cancel.text)}</span>
            <span class="rp"><b>${m(qq.total)}</b><small>${m(x.perNight)} a night × ${nights}</small></span></button>`;
        }).join("")}</div></div></article>`;
    }).join("");
  }
  function roomAside(h, st, room, rate, q) {
    const fits = st.adults + st.children <= room.max * st.rooms;
    const alloc = Array.from({ length: st.rooms }, (_, k) => { const a = Math.floor(st.adults / st.rooms) + (k < st.adults % st.rooms ? 1 : 0); return `Room ${k + 1}: ${GT.plural(a, "adult")}`; }).join(" · ");
    return `<div class="summary">
      <div class="fieldset"><div class="form-grid" style="grid-template-columns:1fr 1fr"><div class="inp"><label for="rm-in">Check-in</label><input id="rm-in" type="date" value="${st.checkin}" min="${GT.site.today}"></div><div class="inp"><label for="rm-out">Check-out</label><input id="rm-out" type="date" value="${st.checkout}" min="${GT.addDays(st.checkin, 1)}"></div></div>
      <div class="card" style="padding:4px 12px;box-shadow:none">${GT.stepper("rm-rooms", "Rooms", "", st.rooms, 1, 5)}${GT.stepper("rm-adults", "Adults", "", st.adults, 1, 15)}${GT.stepper("rm-children", "Children", "6–11 years", st.children, 0, 6)}</div>
      <p class="tiny muted" style="margin:0">${alloc}${st.children ? ` · ${GT.plural(st.children, "child", "children")}` : ""}. You can move guests between rooms at checkout.</p></div>
      <div><div class="from">${e(room.name)} · ${e(rate.name)}</div><div class="amount lg num">${m(q.total)}</div><div class="basis">for ${GT.plural(q.nights, "night")} · ${m(Math.round(q.total / q.nights))} a night on average</div></div>
      ${st.change ? `<div class="change flash" role="status" style="margin:0"><div>${st.change}</div><button class="btn btn-outline btn-sm" data-act="room-undo">${i("undo")}Undo</button></div>` : ""}
      ${GT.priceSummary(q)}
      <div class="small ${rate.cancel.free ? "" : "muted"}">${i(rate.cancel.free ? "check" : "info", "icon")} ${e(rate.cancel.text)}</div>
      <button class="btn btn-primary btn-cta btn-block" data-act="room-book" ${fits ? "" : "disabled"}>Reserve · pay ${m(q.advance)}</button>
      ${GT.trustMini()}</div>`;
  }
  GT.refreshRoom = () => {
    const h = GT.propData(GT.S.room.slug), st = GT.S.room, { room, rate } = curRoom(h), q = GT.quoteRoom(h, room, rate, st);
    GT.part("part-rooms", roomOptions(h, st));
    GT.part("part-raside", roomAside(h, st, room, rate, q));
    GT.part("part-bar", GT.bookbar(q, "Reserve", "room-book", `${room.name} · ${rate.name}`));
  };

  /* ---------- Cabs · app/(site)/cabs/page.tsx ---------- */
  pages.cabs = () => `<div class="wrap">${GT.crumbs([["Home", "#home"], ["Cabs"]])}
    <h1>Cabs for airport transfers and trips</h1><p class="muted">Private cars with a driver. Every fare shows the distance it covers and what is extra.</p>
    <div style="margin:12px 0 22px">${GT.searchBox(true)}</div>
    <h2>Popular routes</h2><div class="grid">${GT.cabRoutes.map(GT.cabRouteCard).join("")}</div>
    <h2 style="margin-top:30px">Vehicles</h2>
    <div class="grid">${GT.vehicles.map((v) => `<div class="card"><div style="aspect-ratio:16/9">${GT.art(v.art)}</div><div class="card-pad"><h3 style="margin:0">${v.name}</h3><p class="small muted" style="margin:2px 0 8px">${v.model}</p><div class="facts" style="margin:0"><span>${i("users")}${v.seats} seats</span><span>${i("bag")}${v.bags} bags</span><span>${m(v.perKm)}/km</span></div></div></div>`).join("")}</div>
  </div>`;

  /* ---------- Cab page · app/(site)/cab/[slug]/page.tsx ---------- */
  pages.cab = (slug) => {
    const r = GT.cabRoutes.find((x) => x.slug === slug) || GT.cabRoutes[0];
    const c = GT.S.cab;
    if (c.route !== r.slug) Object.assign(c, { route: r.slug, trip: r.airport ? "airport" : "oneway", veh: "sedan", shown: null, pending: false, log: [] });
    if (!c.shown) c.shown = { trip: c.trip, veh: c.veh };
    document.body.classList.add("has-bar");
    const v = GT.vehicles.find((x) => x.id === c.shown.veh);
    const q = GT.quoteCab(r, v, c.shown.trip, c.days);
    return `<div class="wrap">${GT.crumbs([["Home", "#home"], ["Cabs", "#cabs"], [`${r.from} to ${r.to}`]])}
      <div class="pdp" style="margin-top:4px">
        <div>
          <h1>${e(r.from)} to ${e(r.to)}</h1>
          <div class="facts"><span>${i("route")}${r.km} km</span><span>${i("clock")}about ${r.hours} without stops</span></div>
          <div class="card card-pad" style="margin-top:12px"><div class="stack">
            <div><div class="small" style="font-weight:600;margin-bottom:6px">Trip type</div><div class="seg" role="radiogroup" aria-label="Trip type">${GT.tripTypes.filter((t) => t.id !== "airport" || r.airport).map((t) => `<button role="radio" aria-pressed="${c.trip === t.id}" aria-checked="${c.trip === t.id}" data-trip="${t.id}">${t.name}</button>`).join("")}</div></div>
            <div class="form-grid"><div class="inp"><label for="cab-date">Pickup date</label><input id="cab-date" type="date" value="${c.date}" min="${GT.site.today}"></div><div class="inp"><label for="cab-time">Pickup time</label><input id="cab-time" type="time" value="${c.time}"></div>
            ${c.trip === "round" ? `<div class="inp"><label for="cab-days">Days</label><select id="cab-days">${[1, 2, 3, 4, 5].map((d) => `<option ${d === c.days ? "selected" : ""}>${d}</option>`).join("")}</select></div>` : ""}
            ${c.trip === "airport" ? `<div class="inp"><label for="cab-flight">Flight number (optional)</label><input id="cab-flight" placeholder="6E 123"><span class="hint">Helps the driver plan. It does not move your pickup time automatically.</span></div>` : ""}</div>
            <div class="card" style="padding:4px 12px;box-shadow:none">${GT.stepper("cab-pax", "Travellers", "", c.pax, 1, 12)}${GT.stepper("cab-bags", "Large bags", "", c.bags, 0, 10)}</div>
          </div></div>
          <h2 style="margin-top:22px">Choose a vehicle</h2>
          <div id="part-veh">${vehList(r, c)}</div>
          ${r.airport && c.trip === "airport" ? `<section style="border:0;padding-top:18px"><h2>Airport pickup</h2><div class="kv small"><div><span>Where to meet</span><b>${e(r.meet)}</b></div><div><span>Terminal</span><b>${e(r.terminal)}</b></div><div><span>Waiting</span><b>60 min free after the pickup time</b></div><div><span>Driver details</span><b>Sent by SMS and WhatsApp 3 h before pickup</b></div></div>
            <p class="small muted" style="margin-top:10px">This is a scheduled pickup at the time you choose. If your flight is late, call us and we move the pickup; waiting beyond 60 minutes is charged at ₹150 per 30 minutes.</p></section>` : ""}
        </div>
        <aside class="pdp-aside" id="book-sheet" aria-label="Booking form"><div class="sheet-head"><b>Your booking</b><button class="btn btn-ghost btn-sm" data-act="close-book" aria-label="Close booking form">${i("x")}</button></div><div class="card" id="part-caside">${cabAside(r, c, v, q)}</div></aside>
      </div></div>
      <div class="book-scrim" data-act="close-book"></div><div id="part-bar">${cabBar(q, c)}</div>`;
  };
  function vehList(r, c) {
    return `<div class="vehicles ${c.pending && c.pendingTrip ? "updating" : ""}" role="radiogroup" aria-label="Vehicle">${GT.vehicles.map((v) => {
      const q = GT.quoteCab(r, v, c.shown.trip, c.days);
      const small = v.seats < c.pax ? `Seats ${v.seats}; you are ${c.pax}` : v.bags < c.bags ? `Takes ${v.bags} large bags; you have ${c.bags}` : "";
      return `<button class="veh" role="radio" aria-checked="${c.veh === v.id}" ${small ? 'aria-disabled="true"' : ""} data-veh="${v.id}"><span class="vimg">${GT.art(v.art)}</span><span><span class="o-title" style="font-weight:600">${v.name}</span><span class="tiny muted" style="display:block">${v.model}</span><span class="facts" style="margin:2px 0 0;font-size:13px"><span>${i("users")}${v.seats}</span><span>${i("bag")}${v.bags}</span><span>${q.included}</span></span>${small ? `<span class="tiny" style="color:var(--warning);display:block">${small}</span>` : ""}</span><span class="o-price" style="text-align:right;font-weight:700" class="num">${m(q.total)}<small style="display:block;font-weight:400;font-size:12px;color:var(--muted-fg)">${c.shown.trip === "airport" ? "fixed fare" : "estimate"}</small></span></button>`;
    }).join("")}</div>`;
  }
  function cabAside(r, c, v, q) {
    return `<div class="summary" aria-live="polite">
      <div><div class="from">${e(v.name)} · ${GT.tripTypes.find((t) => t.id === c.shown.trip).name}</div><div class="amount lg num">${m(q.total)}</div><div class="basis">Covers ${q.included}</div></div>
      ${c.pending ? `<div class="notice info small">${i("refresh")}<p>Updating the fare for ${e(GT.vehicles.find((x) => x.id === c.veh).name)} · ${GT.tripTypes.find((t) => t.id === c.trip).name}. Booking is paused until the new terms arrive.</p></div>` : ""}
      <div class="fare-terms ${c.pending ? "updating" : ""}">${q.terms.map(([k, val]) => `<div><span>${k}</span><span>${val}</span></div>`).join("")}</div>
      ${GT.priceSummary(q, { updating: c.pending })}
      <button class="btn btn-primary btn-cta btn-block" data-act="cab-book" ${c.pending ? "disabled" : ""}>${c.pending ? "Updating fare…" : `Book · pay ${m(q.advance)}`}</button>
      ${c.log.length ? `<p class="demo-note" style="margin:0">${c.log.map(e).join("<br>")}</p>` : ""}
      ${GT.trustMini()}</div>`;
  }
  function cabBar(q, c) {
    return `<div class="bookbar"><div class="bb-price"><small>${c.pending ? "Updating fare…" : `Trip price ${m(q.total)}`}</small><b>${m(q.advance)}</b> <span class="tiny muted">due today</span></div><button class="btn btn-primary btn-cta" data-act="open-book" aria-controls="book-sheet">Book</button></div>`;
  }
  GT.refreshCab = () => {
    const c = GT.S.cab, r = GT.cabRoutes.find((x) => x.slug === c.route), v = GT.vehicles.find((x) => x.id === c.shown.veh), q = GT.quoteCab(r, v, c.shown.trip, c.days);
    GT.part("part-veh", vehList(r, c));
    GT.part("part-caside", cabAside(r, c, v, q));
    GT.part("part-bar", cabBar(q, c));
  };

  /* ---------- Checkout · app/(site)/checkout/[...item]/page.tsx ---------- */
  pages.checkout = () => {
    const cart = GT.S.cart || GT.cartFromPackage();
    GT.S.cart = cart;
    const q = cart.q;
    const changed = GT.S.priceChange;
    const newTotal = changed ? q.total + 500 : q.total;
    const qq = changed ? Object.assign({}, q, { total: newTotal, advance: Math.round((newTotal * q.advancePct) / 100), balance: newTotal - Math.round((newTotal * q.advancePct) / 100) }) : q;
    const when = q.kind === "cab" ? "paid to the driver" : q.balanceOn ? `due by ${q.balanceOn}` : "due before the trip";
    if (changed) qq.lines = q.lines.concat([["Property rate change since you chose it", 500]]);
    const pay = GT.S.payChoice;
    const amt = pay === "full" ? qq.total : qq.advance;
    const f = GT.S.form;
    const err = GT.S.formErr || {};
    const inp = (id, label, type, ac, hint) => `<div class="inp"><label for="co-${id}">${label}</label><input id="co-${id}" type="${type}" autocomplete="${ac}" value="${e(f[id] || "")}" ${err[id] ? `aria-invalid="true" aria-describedby="co-${id}-err"` : ""}>${err[id] ? `<span class="field-err" id="co-${id}-err">${err[id]}</span>` : hint ? `<span class="hint">${hint}</span>` : ""}</div>`;
    return `<div class="wrap" style="max-width:1080px">
      <div class="steps" aria-label="Progress"><span class="done"><b>${i("check")}</b>Choose</span><i></i><span class="on"><b>2</b>Review and pay</span><i></i><span><b>3</b>Voucher</span></div>
      <h1>Review and pay</h1>
      <div class="pdp" style="margin-top:8px">
        <div class="stack">
          <div id="hold">${GT.notice("info", `<p>We're holding this for <span class="timer" id="holdt">15:00</span>. Nobody else can book it in this time. The hold is separate from any quote validity.</p>`, "clock")}</div>
          ${changed ? `<div class="card card-pad" style="border-color:var(--warning)">${GT.notice("warn", `<p><b>The price changed since you chose it.</b> Was ${m(q.total)}, now ${m(newTotal)} (${m(500)} more) because the property updated its rate. Due today is now ${m(qq.advance)}.</p>`)}<label class="check" style="margin-top:8px"><input type="checkbox" id="co-accept" ${GT.S.acceptNew ? "checked" : ""}>I accept the new price of ${m(newTotal)}</label><button class="link-btn small" data-act="back-to-item">Go back and choose again</button></div>` : ""}
          <section class="card card-pad"><h2 style="font-size:20px">Lead traveller</h2><p class="small muted">We send the voucher and driver details here.</p>
            <div class="form-grid">${inp("name", "Full name", "text", "name")}${inp("phone", "Mobile number", "tel", "tel", "Indian mobile, 10 digits")}${inp("email", "Email", "email", "email")}</div>
            <div class="inp" style="margin-top:12px"><label for="co-notes">Anything we should know? (optional)</label><textarea id="co-notes">${e(f.notes || "")}</textarea></div>
          </section>
          <section class="card card-pad"><h2 style="font-size:20px">How much to pay now</h2>
            <div class="stack" role="radiogroup" aria-label="Payment amount">
              <button class="pay-opt" role="radio" aria-checked="${pay === "advance"}" data-pay="advance"><span class="radio"></span><span><b>Pay ${qq.advancePct}% now</b><span class="tiny muted" style="display:block">${m(qq.balance)} balance ${when}</span></span><b class="num">${m(qq.advance)}</b></button>
              <button class="pay-opt" role="radio" aria-checked="${pay === "full"}" data-pay="full"><span class="radio"></span><span><b>Pay in full</b><span class="tiny muted" style="display:block">Nothing more to pay later</span></span><b class="num">${m(qq.total)}</b></button>
            </div></section>
          <section class="card card-pad"><h2 style="font-size:20px">Payment</h2><p class="small muted">UPI, cards, net banking and wallets through Razorpay. Demo: choose how the payment ends.</p>
            <div class="seg" role="radiogroup" aria-label="Demo payment outcome">${[["success", "Succeeds"], ["pending", "Stays processing"], ["failed", "Fails"]].map(([k, l]) => `<button aria-pressed="${GT.S.outcome === k}" data-outcome="${k}">${l}</button>`).join("")}</div>
            <button class="btn btn-primary btn-cta btn-block" style="margin-top:14px;min-height:52px;font-size:16px" data-act="pay" ${changed && !GT.S.acceptNew ? "disabled" : ""}>Pay ${m(amt)} securely</button>
            <p class="tiny muted" style="margin:8px 0 0">By paying you agree to the <a href="#faqs">booking terms</a>. <a href="#faqs">Cancellation and refund policy</a>.</p></section>
        </div>
        <aside class="pdp-aside"><div class="card"><div style="aspect-ratio:16/8">${GT.art(cart.art)}</div><div class="summary">
          <div><b>${e(cart.title)}</b><div class="small muted">${e(cart.sub)}</div></div>
          ${cart.stays ? `<div class="mini-stays">${cart.stays.map(([n, r, h]) => `<div><span>${e(n)}</span><span>${e(r)}<small>${e(h)}</small></span></div>`).join("")}</div>` : ""}
          <button class="link-btn small" data-act="back-to-item" style="justify-self:start">Change something</button>
          ${GT.priceSummary(qq)}
          ${cart.unpaid && cart.unpaid.length ? `<div class="notice warn small">${i("ticket")}<p>Still to pay on the trip: ${cart.unpaid.map(e).join(", ")}.</p></div>` : ""}
          ${GT.trustMini()}</div></div></aside>
      </div></div>`;
  };
  GT.cartFromPackage = () => {
    const s = GT.S.pkg, p = GT.pkgData(s.slug || "wayanad-couple-escape");
    if (!s.slug) s.slug = p.slug;
    const q = GT.quotePackage(s);
    return { kind: "package", back: `#package-${p.slug}`, title: `${p.name} · ${GT.packageTiers[s.tier].name}`, sub: `${GT.fmtDate(s.date)} – ${GT.fmtDate(GT.addDays(s.date, p.nights))} · ${GT.party(s.adults, s.children)}`, q, stays: GT.nights(p, s).map((x) => [`Night ${x.n}`, x.stay.room.name, x.stay.prop.name]), art: p.art, unpaid: p.itinerary.flatMap((d) => d.items.filter((x) => x.s === "extra" || x.s === "unconfirmed").map((x) => x.t)) };
  };

  /* ---------- Payment status · app/(site)/checkout/status/[ref]/page.tsx ---------- */
  pages.status = (kind) => {
    const cart = GT.S.cart || GT.cartFromPackage();
    const q = cart.q;
    const paid = GT.S.payChoice === "full" ? q.total : q.advance;
    if (kind === "pending") return `<div class="wrap" style="max-width:680px"><div class="card status-hero"><div class="big warn">${i("hourglass")}</div>
      <h1 style="font-size:26px">We're confirming your payment</h1><p class="muted">Your bank has not told us the result yet. This usually takes under 5 minutes.</p>
      ${GT.notice("warn", `<p><b>Please don't pay again.</b> If money left your account and the payment does not go through, it is refunded automatically within 5–7 working days.</p>`)}
      <div class="kv" style="text-align:left;margin:18px 0"><div><span>Booking reference</span><b>GTZ-24817</b></div><div><span>Amount</span><b>${m(paid)}</b></div><div><span>Last checked</span><b id="lastcheck">just now</b></div></div>
      <div class="row" style="justify-content:center"><button class="btn btn-dark" data-act="check-status">${i("refresh")}Check status</button><a class="btn btn-outline" href="#contact">Talk to us</a></div>
      <p class="demo-note" style="margin-top:12px">No second payment button is shown while a payment is being verified. The second check in this demo succeeds.</p></div></div>`;
    if (kind === "failed") return `<div class="wrap" style="max-width:680px"><div class="card status-hero"><div class="big err">${i("x")}</div>
      <h1 style="font-size:26px">The payment didn't go through</h1><p class="muted">No money was taken. Your selection is still held for a few minutes.</p>
      <div class="row" style="justify-content:center"><a class="btn btn-primary" href="#checkout">Try again · ${m(paid)}</a><button class="btn btn-wa" data-o="chat" data-id="support">${i("wa")}Get help on WhatsApp</button></div>
      <p class="small muted" style="margin-top:12px">Common reasons: UPI app timed out, card declined by the bank, or the page was closed during payment.</p></div></div>`;
    const conf = Array.from({ length: 36 }, (_, n) => `<i style="left:${(n * 29) % 100}%;background:${["#fbcc19", "#14a3a5", "#f59e0b", "#12805c", "#ff8a65"][n % 5]};animation-delay:${(n % 9) * 0.07}s;transform:rotate(${n * 23}deg)"></i>`).join("");
    return `<div class="wrap" style="max-width:760px"><div class="card status-hero" style="position:relative;overflow:hidden"><div class="confetti" aria-hidden="true">${conf}</div><div class="big ok">${i("check")}</div>
      <h1 style="font-size:26px">You're booked</h1><p class="muted">Booking GTZ-24817 · voucher sent to ${e(GT.S.form.email || "your email")} and WhatsApp.</p>
      <div class="kv" style="text-align:left;margin:18px 0"><div><span>Trip</span><b>${e(cart.title)}</b></div><div><span>When</span><b>${e(cart.sub)}</b></div>${(cart.stays || []).map(([n, r, h]) => `<div><span>${e(n)}</span><b>${e(r)}, ${e(h)}</b></div>`).join("")}<div><span>Paid today</span><b>${m(paid)}</b></div><div><span>Balance</span><b>${paid >= q.total ? "Nothing more to pay" : m(q.total - paid) + (q.kind === "cab" ? ", paid to the driver" : q.balanceOn ? ` due by ${q.balanceOn}` : " due before the trip")}</b></div></div>
      <div class="row" style="justify-content:center"><a class="btn btn-primary" href="#voucher-GTZ-24817">View voucher</a><a class="btn btn-outline" href="#booking-GTZ-24817">Manage booking</a></div></div>
      ${cart.unpaid && cart.unpaid.length ? `<div style="margin-top:14px">${GT.notice("info", `<p>Remember: ${cart.unpaid.map(e).join(", ")} are paid on the trip.</p>`)}</div>` : ""}</div>`;
  };

  /* ---------- Quote · app/(site)/quote/[token]/page.tsx ---------- */
  pages.quote = (variant) => {
    const Q = GT.quote, expired = variant === "expired";
    const total = Q.lines.reduce((s, l) => s + l[1], 0);
    const pct = GT.advanceOf("quote", Q), adv = Math.round((total * pct) / 100);
    const sent = GT.S.freshQuoteSent;
    return `<div class="wrap" style="max-width:860px">${GT.crumbs([["Home", "#home"], ["Your quote"]])}
      <div class="row between"><div><span class="badge ${expired ? "err" : "info"}">${expired ? "Expired" : "Quote"} · ${Q.id}</span><h1 style="margin-top:8px">${e(Q.title)}</h1><p class="muted">For ${e(Q.forName)} · ${Q.dates} · ${Q.party} · prepared by ${e(Q.agent)} on ${Q.created}</p></div></div>
      ${expired ? GT.notice("err", `<p><b>This quote expired on ${Q.expiredOn}.</b> Prices and availability may have changed, so it can no longer be paid. Ask for a fresh quote and we'll check the same trip again.</p>`) : GT.notice("info", `<p>Valid till <b>${Q.validTill}</b>. A quote reserves nothing; your trip is booked once the advance is paid.</p>`, "clock")}
      <div class="card" style="margin-top:14px"><div class="card-pad"><h2 style="font-size:20px">Price breakdown</h2>
        <div class="mini-stays" style="margin-bottom:12px">${Q.stays.map(([n, t]) => `<div><span>${e(n)}</span><span>${e(t)}</span></div>`).join("")}</div>
        <div class="lines">${Q.lines.map(([l, v]) => `<div class="${v < 0 ? "neg" : ""}"><span>${e(l)}</span><span>${v < 0 ? "−" + m(-v) : m(v)}</span></div>`).join("")}<div class="total"><span>Trip price, taxes included</span><span><s class="was">${m(total + Q.saving)}</s> ${m(total)}</span></div><div class="saving"><span>${i("tag")}You save</span><span>${m(Q.saving)}</span></div>${expired ? "" : `<div class="due"><span>Due today to book (${pct}% advance)</span><span>${m(adv)}</span></div><div><span>Balance by ${Q.balanceOn}</span><span>${m(total - adv)}</span></div>`}</div>
        <div class="notice warn small" style="margin-top:12px">${i("ticket")}<p>Not included: Edakkal Caves and Soochipara entry tickets, lunch.</p></div></div></div>
      <div class="row" style="margin-top:16px">
        ${expired ? (sent ? GT.notice("ok", `<p><b>Request sent.</b> ${e(Q.agent)} will send a fresh quote on WhatsApp, usually within 2 working hours.</p>`) : `<button class="btn btn-primary" data-act="fresh-quote">${i("refresh")}Request a fresh quote</button><button class="btn btn-wa" data-o="chat" data-id="sales">${i("wa")}Ask on WhatsApp</button>`)
          : `<button class="btn btn-primary btn-cta" data-act="accept-quote">Accept and pay ${m(adv)}</button><button class="btn btn-outline" data-act="toast" data-msg="The PDF download works in the real portal.">${i("download")}Download PDF</button><button class="btn btn-outline" data-act="toast" data-msg="Opens WhatsApp with the quote link in the real portal.">${i("share")}Share on WhatsApp</button>`}
      </div>
      ${expired ? "" : `<p class="small muted" style="margin-top:10px">Want changes? Reply on WhatsApp and we'll send a revised quote. Accepting moves you to payment with a short hold on the stays.</p>`}
    </div>`;
  };

  /* ---------- Account · app/(site)/account/(shell)/… ---------- */
  const acctNav = (on) => `<nav class="acct-nav" aria-label="Account">${[["account", "Overview"], ["account-bookings", "Bookings"], ["account-profile", "Profile"]].map(([h, t]) => `<a href="#${h}" class="${on === h ? "on" : ""}">${t}</a>`).join("")}<button class="btn btn-ghost btn-sm" data-act="signout" style="justify-content:flex-start">Log out</button></nav>`;
  const bRow = (b) => `<a class="card b-row" href="#booking-${b.ref}"><span class="bimg">${GT.art(b.art)}</span><span><span class="tiny muted">${b.ref} · ${b.kind[0].toUpperCase() + b.kind.slice(1)}</span><b style="display:block">${e(b.title)}</b><span class="small muted">${b.dates} · ${b.party}</span></span><span class="row" style="gap:6px"><span class="badge ${b.status === "Completed" ? "soft" : "ok"}">${b.status}</span>${b.total > b.paid && b.status !== "Completed" ? `<span class="badge warn">${m(b.total - b.paid)} due</span>` : ""}</span></a>`;

  pages.account = () => {
    if (!GT.S.signedIn) return pages.login();
    const A = GT.account, up = A.bookings[0];
    return `<div class="wrap">${GT.crumbs([["Home", "#home"], ["My account"]])}<div class="acct">${acctNav("account")}<div class="stack">
      <h1>Hi ${e(A.name.split(" ")[0])}</h1>
      <div class="card"><div class="grid-2" style="gap:0"><div style="min-height:180px">${GT.art(up.art)}</div><div class="card-pad stack"><span class="badge ok" style="width:fit-content">Next trip · in 20 days</span><h2 style="font-size:20px;margin:0">${e(up.title)}</h2><p class="muted small" style="margin:0">${up.dates} · ${up.party}</p>
        <div class="lines"><div><span>Paid</span><span>${m(up.paid)}</span></div><div class="due"><span>Balance due ${up.balanceDue}</span><span>${m(up.total - up.paid)}</span></div></div>
        <div class="row"><a class="btn btn-primary" href="#booking-${up.ref}">Pay balance</a><a class="btn btn-outline" href="#voucher-${up.ref}">Voucher</a></div></div></div></div>
      <h2 style="font-size:20px;margin-top:10px">All bookings</h2>${A.bookings.map(bRow).join("")}
      <div class="card card-pad row between"><div><b>Have a quote from us?</b><p class="small muted" style="margin:0">Open it to accept and pay, or ask for a fresh one if it has expired.</p></div><a class="btn btn-outline" href="#quote">Open quote ${GT.quote.id}</a></div>
    </div></div></div>`;
  };
  pages["account-bookings"] = () => {
    if (!GT.S.signedIn) return pages.login();
    return `<div class="wrap">${GT.crumbs([["Home", "#home"], ["My account", "#account"], ["Bookings"]])}<div class="acct">${acctNav("account-bookings")}<div class="stack"><h1>Bookings</h1>${GT.account.bookings.map(bRow).join("")}</div></div></div>`;
  };
  pages["account-profile"] = () => {
    if (!GT.S.signedIn) return pages.login();
    const A = GT.account;
    return `<div class="wrap">${GT.crumbs([["Home", "#home"], ["My account", "#account"], ["Profile"]])}<div class="acct">${acctNav("account-profile")}<div class="stack"><h1>Profile</h1>
      <form class="card card-pad form-grid" data-form="profile"><div class="inp"><label for="pf-name">Full name</label><input id="pf-name" value="${e(A.name)}" autocomplete="name"></div><div class="inp"><label for="pf-phone">Mobile</label><input id="pf-phone" value="${e(A.phone)}" autocomplete="tel"></div><div class="inp"><label for="pf-email">Email</label><input id="pf-email" value="${e(A.email)}" autocomplete="email"></div><div style="align-self:end"><button class="btn btn-dark" data-act="toast" data-msg="Profile saved (demo).">Save</button></div></form></div></div></div>`;
  };

  pages.booking = (ref) => {
    if (!GT.S.signedIn) return pages.login();
    const b = GT.account.bookings.find((x) => x.ref === ref) || GT.account.bookings[0];
    const due = b.total - b.paid;
    const sent = GT.S.changeSent;
    return `<div class="wrap">${GT.crumbs([["Home", "#home"], ["My account", "#account"], ["Bookings", "#account-bookings"], [b.ref]])}<div class="acct">${acctNav("account-bookings")}<div class="stack">
      <div class="row between"><div><span class="tiny muted">${b.ref}</span><h1 style="margin:0">${e(b.title)}</h1><p class="muted" style="margin:4px 0 0">${b.dates} · ${b.party}</p></div><span class="badge ${b.status === "Completed" ? "soft" : "ok"}">${b.status}</span></div>
      <div class="grid-2">
        <div class="card card-pad"><h2 style="font-size:18px">Payments</h2><div class="lines"><div><span>Trip price</span><span>${m(b.total)}</span></div><div><span>Paid</span><span>${m(b.paid)}</span></div>${due > 0 && b.status !== "Completed" ? `<div class="due"><span>Balance due ${b.balanceDue}</span><span>${m(due)}</span></div>` : `<div><span class="muted">Balance</span><span class="muted">Nothing to pay</span></div>`}</div>
          ${due > 0 && b.status !== "Completed" && b.kind !== "cab" ? `<button class="btn btn-primary btn-block" style="margin-top:12px" data-act="toast" data-msg="Opens Razorpay for the balance in the real portal.">Pay balance ${m(due)}</button>` : ""}
          <div class="row" style="margin-top:10px"><a class="btn btn-outline btn-sm" href="#voucher-${b.ref}">${i("download")}Voucher</a><button class="btn btn-outline btn-sm" data-act="toast" data-msg="Downloads the GST invoice in the real portal.">${i("download")}Invoice</button></div></div>
        <div class="card card-pad"><h2 style="font-size:18px">Timeline</h2><ol class="timeline">
          <li class="done"><span><b>Quote accepted</b><br><span class="muted">18 Dec 2026</span></span></li>
          <li class="done"><span><b>Advance paid · ${m(b.paid)}</b><br><span class="muted">18 Dec 2026, 18:52 IST</span></span></li>
          <li class="done"><span><b>Voucher sent</b><br><span class="muted">Email and WhatsApp</span></span></li>
          <li class="now"><span><b>Balance due · ${b.balanceDue}</b><br><span class="muted">Reminder 3 days before</span></span></li>
          <li><span><b>Trip starts</b><br><span class="muted">${b.dates}</span></span></li></ol></div>
      </div>
      <div class="card card-pad"><h2 style="font-size:18px">Need to change something?</h2>
        <p class="small muted">Dates, plan and travellers can't be edited here once a booking is confirmed. Send a request: we check availability and send you the new price, and your booking stays as it is until you accept.</p>
        ${sent ? GT.notice("ok", `<p><b>Request sent.</b> We'll reply on WhatsApp with the new price, usually the same day. Your booking is unchanged until you accept.</p>`) : `<form class="form-grid" data-form="change"><div class="inp"><label for="ch-what">What to change</label><select id="ch-what"><option>Travel dates</option><option>Tier or stay</option><option>Number of travellers</option><option>Pickup point or time</option><option>Cancel the booking</option></select></div><div class="inp"><label for="ch-detail">Details</label><input id="ch-detail" placeholder="For example: move to 16–18 Jan"></div><div style="align-self:end"><button class="btn btn-dark" data-act="send-change">Send request</button></div></form>`}
      </div></div></div></div>`;
  };

  pages.voucher = (ref) => {
    const b = GT.account.bookings.find((x) => x.ref === ref) || GT.account.bookings[0];
    return `<div class="wrap">${GT.crumbs([["Home", "#home"], ["My account", "#account"], [b.ref, `#booking-${b.ref}`], ["Voucher"]])}
      <div class="voucher"><div class="vhead"><a class="logo" href="#home">Go<b>Tripzee</b></a><div style="text-align:right"><div class="badge ok">${b.status}</div><div class="small muted" style="margin-top:4px">Voucher ${b.ref}</div></div></div>
      <div class="vbody"><h1 style="font-size:22px;margin:0">${e(b.title)}</h1>
        <div class="kv"><div><span>Lead traveller</span><b>${e(GT.account.name)}</b></div><div><span>Travellers</span><b>${b.party}</b></div><div><span>Dates</span><b>${b.dates}</b></div><div><span>Pickup</span><b>Kozhikode Airport, 10:30</b></div></div>
        <div><h3>Stays</h3><div class="lines"><div><span>9 Jan · Banasura Hill Cottages, Kalpetta · cottage</span><span>Dinner</span></div><div><span>10 Jan · Canopy Tree House Retreat · tree house</span><span>Breakfast, dinner</span></div></div></div>
        <div><h3>Payments</h3><div class="lines"><div><span>Trip price</span><span>${m(b.total)}</span></div><div><span>Paid</span><span>${m(b.paid)}</span></div><div class="total"><span>Balance due ${b.balanceDue || ""}</span><span>${m(b.total - b.paid)}</span></div></div></div>
        ${GT.notice("warn", "<p>Pay at the gate: Edakkal Caves and Soochipara entry tickets.</p>", "ticket")}
        <p class="small muted" style="margin:0">Driver name and number are sent 3 hours before pickup. Help: ${GT.site.phone} (call or WhatsApp), ${GT.site.hours}.</p>
      </div></div>
      <div class="row" style="justify-content:center;margin-top:14px"><button class="btn btn-outline" data-act="toast" data-msg="Downloads the voucher PDF in the real portal.">${i("download")}Download PDF</button></div></div>`;
  };

  /* ---------- Login · app/(site)/account/login/page.tsx ---------- */
  pages.login = () => {
    const L = GT.S.login;
    return `<div class="wrap" style="max-width:460px;padding-top:24px"><div class="card card-pad stack">
      <h1 style="font-size:26px">Log in to see your bookings</h1>
      <div class="tabs" role="tablist"><button role="tab" aria-selected="${L.mode === "otp"}" data-login="otp">Mobile OTP</button><button role="tab" aria-selected="${L.mode === "email"}" data-login="email">Email and password</button></div>
      ${L.mode === "otp" ? (L.sent ? `<div class="inp"><label for="lg-otp">Enter the 6-digit code sent to ${e(L.phone)}</label><input id="lg-otp" inputmode="numeric" autocomplete="one-time-code" maxlength="6"></div><button class="btn btn-primary btn-block" data-act="login">Verify and log in</button><button class="link-btn small" data-act="otp-back">Change number</button>`
        : `<div class="inp"><label for="lg-phone">Mobile number</label><input id="lg-phone" type="tel" autocomplete="tel" placeholder="98765 43210" value="${e(L.phone || "")}"></div>${L.err ? `<span class="field-err">${L.err}</span>` : ""}<button class="btn btn-primary btn-block" data-act="send-otp">Send code</button>`)
        : `<div class="inp"><label for="lg-email">Email</label><input id="lg-email" type="email" autocomplete="email"></div><div class="inp"><label for="lg-pass">Password</label><input id="lg-pass" type="password" autocomplete="current-password"></div><button class="btn btn-primary btn-block" data-act="login">Log in</button><a class="small" href="#login">Forgot password?</a>`}
      <p class="small muted" style="margin:0">New here? An account is created the first time you book or log in with your mobile number.</p>
      <p class="demo-note" style="margin:0">Demo: any number and any code log you in as a sample traveller.</p></div></div>`;
  };

  /* ---------- Contact · app/(site)/contact/page.tsx ---------- */
  pages.contact = () => `<div class="wrap">${GT.crumbs([["Home", "#home"], ["Contact"]])}<h1>Talk to a trip planner</h1><p class="muted">Call us or message the right team on WhatsApp, ${GT.site.hours}.</p>
    <div class="grid-2" style="margin-top:14px">
      <div class="stack">
        <div class="card card-pad row between"><div><b>Call us</b><div class="amount">${GT.site.phone}</div></div><a class="btn btn-dark" href="tel:+919876543210">${i("phone")}Call</a></div>
        <div class="card card-pad"><b>WhatsApp</b><div class="opts" style="margin-top:8px">${GT.site.waTeams.map((t) => `<button class="opt team" data-o="chat" data-id="${t.id}"><span class="ic">${i(t.icon)}</span><span><span class="o-title">${t.name}</span><span class="o-sub" style="display:block">${t.sub}</span></span>${i("right")}</button>`).join("")}</div></div>
        <div class="card card-pad"><b>Office</b><p class="small muted" style="margin:4px 0 8px">${GT.site.address}</p><a class="btn btn-outline btn-sm" href="https://maps.google.com/?q=Bengaluru" target="_blank" rel="noopener">${i("pin")}Open in Maps</a></div>
        <p class="demo-note">Sample number and address.</p>
      </div>
      <div class="card card-pad">${GT.S.callbackSent ? GT.notice("ok", `<p><b>Thanks, we'll call you back.</b> Usually within 30 minutes during working hours.</p>`) : `<h2 style="font-size:20px">Request a callback</h2><form class="stack" data-form="callback" novalidate>
        <div class="inp"><label for="cb-name">Name</label><input id="cb-name" autocomplete="name"></div>
        <div class="inp"><label for="cb-phone">Mobile number</label><input id="cb-phone" type="tel" autocomplete="tel"><span class="field-err" id="cb-err" hidden>Enter a 10-digit mobile number</span></div>
        <div class="inp"><label for="cb-when">Best time</label><select id="cb-when"><option>As soon as possible</option><option>Morning</option><option>Afternoon</option><option>Evening</option></select></div>
        <button class="btn btn-primary" data-act="callback">Call me back</button></form>`}</div>
    </div></div>`;

  /* ---------- Plan my trip · app/(site)/plan-my-trip/page.tsx ---------- */
  pages["plan-my-trip"] = () => {
    const s = GT.S.pkg, tp = GT.S.planTrip && s.slug ? GT.pkgData(s.slug) : null, pre = tp ? tp.dest : "";
    const len = tp ? (tp.days <= 3 ? 0 : tp.days <= 5 ? 1 : 2) : -1;
    if (GT.S.planSent) return `<div class="wrap" style="max-width:640px;padding-top:24px"><div class="card status-hero"><div class="big ok">${i("check")}</div><h1 style="font-size:26px">Request received</h1><p class="muted">A trip planner will send options and a written quote on WhatsApp, usually within 2 working hours. Nothing is booked or charged yet.</p><a class="btn btn-outline" href="#home">Back to home</a></div></div>`;
    return `<div class="wrap" style="max-width:760px">${GT.crumbs([["Home", "#home"], ["Plan my trip"]])}<h1>Plan my trip</h1><p class="muted">Tell us the basics. We reply with options and a written quote you can accept online.</p>
      <form class="card card-pad stack" data-form="plan" novalidate style="margin-top:14px">
        ${tp ? `<div class="notice info">${i("route")}<div><b>Your trip goes with this request</b><pre class="trip-text">${e(GT.tripText(s, false))}</pre><a href="#package-${tp.slug}">Change it</a> · <button type="button" class="link-btn" data-act="plan-clear">Ask about something else</button></div></div>` : ""}
        <div class="form-grid">
          <div class="inp"><label for="pl-where">Where would you like to go?</label><input id="pl-where" value="${e(pre)}" placeholder="Wayanad, Munnar, not sure yet…"></div>
          <div class="inp"><label for="pl-when">When</label><input id="pl-when" type="month" min="2026-12" value="${tp ? s.date.slice(0, 7) : ""}"></div>
          <div class="inp"><label for="pl-days">How many days</label><select id="pl-days">${["1–3 days", "4–5 days", "6+ days", "Not sure"].map((o, k) => `<option ${k === len ? "selected" : ""}>${o}</option>`).join("")}</select></div>
          <div class="inp"><label for="pl-pax">Travellers</label><input id="pl-pax" inputmode="numeric" placeholder="2 adults" value="${tp ? GT.party(s.adults, s.children) : ""}"></div>
          <div class="inp"><label for="pl-budget">Budget per person</label><select id="pl-budget"><option>Under ₹10,000</option><option>₹10,000 – ₹20,000</option><option>₹20,000 – ₹40,000</option><option>Over ₹40,000</option></select></div>
          <div class="inp"><label for="pl-tier">Stay</label><select id="pl-tier">${["Budget", "Standard", "Premium", "Platinum"].map((o) => `<option ${o === (tp ? GT.packageTiers[s.tier].name : "Standard") ? "selected" : ""}>${o}</option>`).join("")}</select></div>
        </div>
        <div class="form-grid"><div class="inp"><label for="pl-name">Your name</label><input id="pl-name" autocomplete="name"></div><div class="inp"><label for="pl-phone">Mobile (WhatsApp)</label><input id="pl-phone" type="tel" autocomplete="tel"><span class="field-err" id="pl-err" hidden>Enter a 10-digit mobile number so we can reply</span></div></div>
        <button class="btn btn-primary" data-act="plan-send">Send my request</button>
        <p class="tiny muted" style="margin:0">This sends an enquiry, not a booking. You'll get a quote valid for 7 days.</p>
      </form></div>`;
  };

  /* ---------- All destinations · app/(site)/destinations/page.tsx (new route) ---------- */
  pages.destinations = () => `<div class="wrap">${GT.crumbs([["Home", "#home"], ["Destinations"]])}<h1>Destinations</h1><p class="muted">Pick a place to see its packages, rooms and cabs.</p>
    <div class="grid" style="margin-top:14px">${GT.destinations.map((d) => { const n = GT.packages.filter((p) => p.dest === d.name).length, r = GT.properties.filter((p) => p.dest === d.name).length; return `<a class="card p-card" href="#destination-${d.slug}"><div class="media">${GT.art(d.art)}</div><div class="body"><h3>${d.name}</h3><div class="small muted">${d.line}</div><div class="pfacts"><span>${i("bag")}${GT.plural(n, "package")}</span>${r ? `<span>${i("bed")}${GT.plural(r, "stay")}</span>` : ""}</div></div></a>`; }).join("")}</div></div>`;

  /* ---------- Destination · app/(site)/destination/[name]/page.tsx ---------- */
  pages.destination = (slug) => {
    const d = GT.destinations.find((x) => x.slug === slug) || GT.destinations[0];
    const pk = GT.packages.filter((p) => p.dest === d.name);
    const rm = GT.properties.filter((p) => p.dest === d.name);
    const cb = GT.cabRoutes.filter((r) => r.to.includes(d.name) || r.from.includes(d.name));
    return `<section class="hero"><div class="bg">${GT.art(d.art).replace('loading="lazy"', 'loading="eager"')}</div><div class="wrap">${GT.crumbs([["Home", "#home"], ["Destinations", "#destinations"], [d.name]])}<h1>${d.name}</h1><p class="lede">${d.line}. Packages, rooms and cabs planned by people who live here.</p></div></section>
      <div class="wrap">
        <div class="kv card card-pad" style="margin-top:18px"><div><span>Best time</span><b>October to May</b></div><div><span>Nearest airport</span><b>${d.slug === "wayanad" ? "Kozhikode (CCJ), 85 km" : "See packages"}</b></div><div><span>Good for</span><b>Couples, families, groups</b></div><div><span>Trips from</span><b>2 days</b></div></div>
        <div class="secnav" style="top:60px"><div class="scroll"><a href="#destination-${slug}" data-jump="dp">Packages (${pk.length})</a><a href="#destination-${slug}" data-jump="dr">Rooms (${rm.length})</a><a href="#destination-${slug}" data-jump="dc">Cabs (${cb.length})</a></div></div>
        <section id="sec-dp" class="band"><h2>${d.name} packages</h2>${pk.length ? `<div class="grid">${pk.map(GT.packageCard).join("")}</div>` : `<p class="muted">No packages listed yet. <a href="#plan-my-trip">Ask a trip planner</a>.</p>`}</section>
        <section id="sec-dr" class="band" style="padding-top:0"><h2>Rooms in ${d.name}</h2>${rm.length ? `<div class="grid">${rm.map(GT.roomCard).join("")}</div>` : `<p class="muted">Stays are included in our packages here.</p>`}</section>
        <section id="sec-dc" class="band" style="padding-top:0"><h2>Cabs to ${d.name}</h2>${cb.length ? `<div class="grid">${cb.map(GT.cabRouteCard).join("")}</div>` : `<p class="muted">Transfers are included in packages here.</p>`}</section>
      </div>`;
  };

  pages.faqs = () => `<div class="wrap" style="max-width:820px">${GT.crumbs([["Home", "#home"], ["FAQs"]])}<h1>Questions and answers</h1>${GT.faqList(GT.faqs)}
    <h2 style="margin-top:28px">Cancellation and refunds</h2><p>Packages: free until 15 days before the trip, then 25% of the trip price until 7 days before, then non-refundable. Rooms: as shown on the rate you chose. Cabs: free until 24 hours before pickup. Refunds go back to the original payment method within 5–7 working days.</p><p class="demo-note">Sample policy wording for the layout. The real terms come from the back office.</p></div>`;

  pages.about = () => `<div class="wrap" style="max-width:900px">${GT.crumbs([["Home", "#home"], ["About"]])}<h1>About GoTripzee</h1>
    <p>GoTripzee is run by Tripzee Tours Pvt Ltd, Bengaluru. We started in Wayanad and now plan packages, rooms and cabs across Kerala, the islands and the North-East.</p>
    <div class="grid" style="margin-top:18px">${[["Trip planning", "Builds your itinerary and quote"], ["Travel operations", "Confirms stays, drivers and vouchers"], ["Customer support", "Answers calls and WhatsApp every day"]].map(([t, s]) => `<div class="card card-pad"><div class="trust" style="display:block"><span class="ic" style="width:44px;height:44px;border-radius:999px;display:grid;place-items:center;background:var(--brand-surface)">${i("users")}</span></div><h3 style="margin-top:10px">${t}</h3><p class="small muted" style="margin:0">${s}</p></div>`).join("")}</div>
    <p class="demo-note" style="margin-top:10px">Meet the team: real names and photos to be supplied by the client.</p></div>`;

  pages.reviews = () => `<div class="wrap">${GT.crumbs([["Home", "#home"], ["Reviews"]])}<h1>Reviews</h1><div class="score card card-pad" style="width:fit-content"><span class="big">4.7</span><div>${GT.stars(4.7)}<div class="small muted">1,284 reviews</div></div></div><p class="demo-note">Sample reviews and score. Only verified reviews appear in release.</p><div class="reviews" style="margin-top:14px">${GT.reviewCards(GT.reviews.concat(GT.reviews.slice(0, 2)))}</div></div>`;

  /* ---------- Index of pages and states ---------- */
  pages["all-pages"] = () => {
    const L = [
      ["Discovery", [["home", "Home", "app/(site)/page.tsx", "Search in the first view, one row of packages, destinations, rooms, cabs, then reviews"], ["home-outage", "Home when the API is down", "app/(site)/page.tsx", "Navigation and search keep working; no sample listings"], ["packages", "Packages listing", "packages/page.tsx", "Exact trip length, filters in a side panel on desktop, a sheet on phones"], ["rooms", "Rooms listing", "rooms/page.tsx", "Six destinations plus View all, tier filter"], ["cabs", "Cabs", "cabs/page.tsx", "Routes and vehicles"], ["destinations", "All destinations", "destinations/page.tsx (new)", "Opened from the Destinations menu"], ["destination-wayanad", "Destination: Wayanad", "destination/[name]/page.tsx", "Packages, rooms and cabs for one place"]]],
      ["Product pages", [["package-wayanad-couple-escape", "Package: Wayanad Couple Escape", "package/[slug]/page.tsx", "Tiers, a stay for each night with preview and Undo, route stops that open their days, savings and advance, share link"], ["compare-wayanad-couple-escape", "Compare tiers", "package/[slug]/compare-tiers/page.tsx", "What changes between tiers"], ["room-misty-woods-resort-vythiri", "Room: Misty Woods Resort", "room/[tier]/[slug]/page.tsx", "Rates under one room photo: ₹9,600 room only vs ₹10,400 with breakfast and free cancellation"], ["cab-kochi-airport-to-munnar", "Cab: Kochi Airport to Munnar", "cab/[slug]/page.tsx", "Trip type refreshes the whole quote; latest reply wins"]]],
      ["Booking", [["checkout", "Review and pay", "checkout/[...item]/page.tsx", "Hold timer, lead traveller, advance or full, refund link under Pay"], ["status-success", "Payment succeeded", "checkout/status/[ref]/page.tsx", "Voucher and balance"], ["status-pending", "Payment processing", "checkout/status/[ref]/page.tsx", "Check status only; no second pay button"], ["status-failed", "Payment failed", "checkout/status/[ref]/page.tsx", "No money taken; try again"], ["quote", "Quote (valid)", "quote/[token]/page.tsx", "Accept and pay; PDF and WhatsApp"], ["quote-expired", "Quote (expired)", "quote/[token]/page.tsx", "Request a fresh quote; no pay button"], ["plan-my-trip", "Plan my trip", "plan-my-trip/page.tsx", "Enquiry, not a booking"]]],
      ["Account", [["login", "Log in", "account/login/page.tsx", "Mobile OTP or email"], ["account", "Account overview", "account/(shell)/page.tsx", "Next trip and balance"], ["account-bookings", "Bookings", "account/(shell)/bookings/page.tsx", ""], ["booking-GTZ-24817", "Booking detail", "account/(shell)/bookings/[ref]/page.tsx", "Payments, timeline, change request (no direct edits)"], ["voucher-GTZ-24817", "Voucher", "account/bookings/[ref]/voucher/page.tsx", ""]]],
      ["Information", [["contact", "Contact", "contact/page.tsx", "Call, two WhatsApp teams, callback, Open in Maps"], ["faqs", "FAQs and refund policy", "faqs/page.tsx", ""], ["reviews", "Reviews", "reviews/page.tsx", ""], ["about", "About", "about/page.tsx", ""]]],
    ];
    return `<div class="wrap">${GT.crumbs([["Home", "#home"], ["All pages"]])}<h1>Every page and state in this demo</h1>
      <p class="muted" style="max-width:70ch">Phase 1 storefront: Packages, Rooms and Cabs. Events and Weekend Trips are Phase 2 and left out. The right column names the matching route in gotripzee_frontend. Use the Demo button (bottom right) to switch yellow or teal, change the advance percentage, slow the quotes, change the price at payment or take the API down.</p>
      ${L.map(([g, rows]) => `<h2 style="font-size:20px;margin-top:22px">${g}</h2><div class="pagelist">${rows.map(([h, t, r, d]) => `<a href="#${h}"><b>${t}</b>${d ? `<span class="small muted">${d}</span>` : ""}<code>${r}</code></a>`).join("")}</div>`).join("")}
    </div>`;
  };
})();
