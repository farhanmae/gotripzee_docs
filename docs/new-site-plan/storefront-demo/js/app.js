/*
 * Router, state and interactions for the storefront demo.
 * State lives in GT.S; the demo keeps it in sessionStorage so a refresh keeps your place.
 */
(function () {
  const KEY = "gt-storefront-demo-v3";
  const THEME = "gt-theme"; // kept in localStorage, so the choice is remembered on the next visit
  const savedTheme = () => { try { return localStorage.getItem(THEME) === "dark" ? "dark" : "light"; } catch (_) { return "light"; } };
  const DEFAULTS = () => ({
    brand: "yellow", theme: savedTheme(), advance: 0, slow: false, priceChange: false, outage: false, reduce: false, signedIn: false,
    search: {
      active: "packages",
      packages: { place: "", date: "", adults: 2, children: 0 },
      rooms: { place: "", checkin: "2027-01-09", checkout: "2027-01-11", rooms: 1, adults: 2, children: 0 },
      cabs: { from: "", to: "", date: "2027-01-09", time: "10:30", trip: "oneway" },
    },
    pf: { dest: [], dur: [], days: 0, theme: [], sort: "pop" },
    rf: { dest: "Wayanad", tier: [] },
    pkg: { slug: "", tier: "standard", stays: {}, date: "2027-01-09", adults: 2, children: 0, open: [1], stop: 1, prev: null, change: null, shared: 0 },
    room: { slug: "", checkin: "2027-01-09", checkout: "2027-01-11", rooms: 1, adults: 2, children: 0, roomId: "", rateId: "", prev: null, change: null },
    cab: { route: "", trip: "airport", veh: "sedan", date: "2027-01-09", time: "10:30", days: 2, pax: 2, bags: 2, auto: "", seq: 0, pending: false, shown: null, log: [] },
    cart: null, payChoice: "advance", outcome: "success", acceptNew: false, form: {}, formErr: null, holdUntil: 0, checks: 0,
    login: { mode: "otp", sent: false, phone: "", err: "" }, afterLogin: "",
    freshQuoteSent: false, changeSent: false, callbackSent: false, planSent: false, plan: { who: "", adults: 2, children: 0, days: "", where: "", when: "", budget: "" },
  });

  function load() {
    let saved = null;
    try { saved = JSON.parse(sessionStorage.getItem(KEY) || "null"); } catch (_) {}
    const base = DEFAULTS();
    if (!saved) return base;
    for (const k of Object.keys(base)) if (k in saved) base[k] = saved[k];
    base.theme = savedTheme();
    base.cab.pending = false; base.cab.log = [];
    return base;
  }
  function save() { try { sessionStorage.setItem(KEY, JSON.stringify(GT.S)); } catch (_) {} }

  GT.part = (id, html) => {
    const el = document.getElementById(id);
    if (!el) return;
    const before = [...el.querySelectorAll(".amount.lg, .lines .due, .bb-price b")].map((x) => x.textContent);
    el.innerHTML = html;
    // A changed amount gets one short highlight (no counting animation).
    el.querySelectorAll(".amount.lg, .lines .due, .bb-price b").forEach((x, n) => { if (before[n] !== undefined && before[n] !== x.textContent) x.classList.add("pulse"); });
  };
  const live = () => document.getElementById("live");
  GT.announce = (msg) => { const l = live(); if (!l) return; l.textContent = ""; setTimeout(() => (l.textContent = msg), 30); };
  let toastT;
  GT.toast = (msg) => { const t = document.getElementById("toast"); t.textContent = msg; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => (t.hidden = true), 3200); };

  /* ---------- Router ---------- */
  const EXACT = { "": "home", home: "home", "home-outage": "home", packages: "packages", rooms: "rooms", cabs: "cabs", checkout: "checkout", quote: "quote", "quote-expired": "quote", login: "login", contact: "contact", "plan-my-trip": "plan-my-trip", faqs: "faqs", about: "about", reviews: "reviews", "all-pages": "all-pages", destinations: "destinations", "get-quote": "get-quote", account: "account", "account-bookings": "account-bookings", "account-profile": "account-profile" };
  const PREFIX = ["plan-my-trip", "package", "compare", "room", "cab", "status", "booking", "voucher", "destination"];
  function parse() {
    let raw = location.hash.replace(/^#/, "");
    try { raw = decodeURIComponent(raw); } catch (_) {}
    const [h, query] = raw.split("?");
    if (h in EXACT) return { route: h || "home", page: EXACT[h], arg: h === "quote-expired" ? "expired" : "" };
    for (const p of PREFIX) if (h.startsWith(p + "-")) return { route: h, page: p, arg: h.slice(p.length + 1), query };
    return { route: "home", page: "home", arg: "" };
  }

  /* A shared link fills in the trip once; after that the page keeps the guest's own changes. */
  function openShared(p) {
    if (p.page !== "package" || !p.query) return;
    const got = GT.readTripLink(p.arg, p.query);
    if (got) Object.assign(GT.S.pkg, got.sel, { prev: null, change: null, open: [1], stop: 1, shared: got.dropped ? 2 : 1 });
    try { history.replaceState(null, "", "#" + p.route); } catch (_) {}
  }

  /* The search form follows the page the guest is on. */
  const TAB_OF = { packages: "packages", package: "packages", compare: "packages", rooms: "rooms", room: "rooms", cabs: "cabs", cab: "cabs" };

  let holdTimer = null, current = "";
  function render(keepScroll) {
    const here = parse(), { route, page, arg } = here;
    openShared(here);
    if (route !== current) {
      if (TAB_OF[page]) GT.S.search.active = TAB_OF[page];
      if (page !== "package" && page !== "checkout") GT.S.pkg.shared = 0;
      document.querySelectorAll("dialog[open]").forEach((d) => d.close());
    }
    GT.page = page;
    const y = window.scrollY;
    document.body.classList.remove("has-bar", "book-open");
    clearInterval(holdTimer);
    let main;
    try { main = GT.pages[page](arg, route); } catch (err) { console.error(err); main = `<div class="wrap"><h1>Something went wrong</h1><p>${GT.esc(err.message)}</p></div>`; }
    document.getElementById("app").innerHTML = GT.header(route) + `<main id="main" tabindex="-1">${main}</main>` + GT.footer();
    const h1 = document.querySelector("main h1");
    document.title = (h1 ? h1.textContent.trim() + " · " : "") + "GoTripzee storefront demo";
    if (keepScroll && current === route) window.scrollTo(0, y);
    else { window.scrollTo(0, 0); if (current) { h1 && h1.setAttribute("tabindex", "-1"); h1 && h1.focus({ preventScroll: true }); } }
    current = route;
    afterRender(page);
    syncDemo();
    save();
  }
  GT.render = render;

  let revealObs;
  function reveal() {
    if (revealObs) revealObs.disconnect();
    const items = document.querySelectorAll("main .band .card, main .band .dest-card, main .band .how > div, main .band .trust > div, main .band .cta-band, main .result-list > .card, main .pdp section, main .pagelist a, main .grid > .card");
    if (!("IntersectionObserver" in window) || GT.S.reduce || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    revealObs = new IntersectionObserver((ents) => ents.forEach((en) => { if (en.isIntersecting) { const t = en.target; t.classList.add("in"); revealObs.unobserve(t); setTimeout(() => { t.classList.remove("reveal", "in"); t.style.transitionDelay = ""; }, 900); } }), { rootMargin: "0px 0px -6% 0px" });
    const fold = window.innerHeight;
    items.forEach((el) => {
      if (el.closest(".track")) return; // cards in a swipe row stay visible
      if (el.getBoundingClientRect().top < fold) return; // already on screen: show at once
      const sib = el.parentElement ? [...el.parentElement.children].indexOf(el) : 0;
      el.classList.add("reveal");
      el.style.transitionDelay = `${Math.min(sib % 4, 3) * 70}ms`;
      revealObs.observe(el);
    });
  }
  window.addEventListener("scroll", () => { const h = document.querySelector(".header"); h && h.classList.toggle("scrolled", window.scrollY > 8); }, { passive: true });

  function afterRender(page) {
    reveal();
    document.querySelectorAll(".track").forEach(slideState);
    if (page === "checkout") startHold();
  }

  /* Arrows of a swipe row are off at either end. */
  function slideState(tr) {
    const box = tr.parentElement, max = tr.scrollWidth - tr.clientWidth;
    box.classList.toggle("fits", max < 8);
    box.querySelector('[data-slide="-1"]').disabled = tr.scrollLeft < 8;
    box.querySelector('[data-slide="1"]').disabled = tr.scrollLeft > max - 8;
  }
  document.addEventListener("scroll", (ev) => {
    const g = ev.target;
    if (g.id === "galm") { const c = document.getElementById("galc"); if (c) c.textContent = `${Math.round(g.scrollLeft / g.clientWidth) + 1} / ${g.children.length}`; }
    else if (g.classList && g.classList.contains("track")) slideState(g);
  }, { passive: true, capture: true });
  window.addEventListener("resize", () => document.querySelectorAll(".track").forEach(slideState), { passive: true });

  function startHold() {
    const S = GT.S;
    if (!S.holdUntil || S.holdUntil < Date.now()) S.holdUntil = Date.now() + 15 * 60 * 1000;
    const tick = () => {
      const left = Math.max(0, S.holdUntil - Date.now());
      const el = document.getElementById("holdt");
      if (!el) return clearInterval(holdTimer);
      el.textContent = `${Math.floor(left / 60000)}:${String(Math.floor((left % 60000) / 1000)).padStart(2, "0")}`;
      if (!left) { clearInterval(holdTimer); GT.part("hold", GT.notice("err", `<p><b>The hold has ended.</b> We need to check the price and availability again before you pay. <button class="link-btn" data-act="renew-hold">Check again</button></p>`)); document.querySelectorAll('[data-act="pay"]').forEach((b) => (b.disabled = true)); }
    };
    tick();
    holdTimer = setInterval(tick, 1000);
  }

  /* ---------- Search ---------- */
  function readSearch() {
    const S = GT.S, t = S.search.active, d = S.search[t], v = (id) => { const el = document.getElementById(id); return el ? el.value : undefined; };
    if (t === "packages") { d.place = v("sf-place") ?? d.place; d.date = v("sf-date") ?? d.date; }
    if (t === "rooms") { d.place = v("sf-place") ?? d.place; d.checkin = v("sf-in") || d.checkin; d.checkout = v("sf-out") || d.checkout; if (d.checkout <= d.checkin) d.checkout = GT.addDays(d.checkin, 1); }
    if (t === "cabs") { d.from = v("sf-from") ?? d.from; d.to = v("sf-to") ?? d.to; d.date = v("sf-cdate") ?? d.date; d.time = v("sf-ctime") || d.time; d.trip = v("sf-trip") || d.trip; }
  }
  function rerenderSearch(focusSel) {
    const f = document.getElementById("searchbox");
    if (!f) return;
    const compact = !f.querySelector(".popular");
    f.outerHTML = GT.searchBox(compact);
    if (focusSel) { const el = document.querySelector(focusSel); el && el.focus(); }
    save();
  }
  function searchErr(msg) { GT.part("sf-err", msg ? `<p class="field-err" role="alert" style="margin:8px 2px 0">${msg}</p>` : ""); }
  function doSearch() {
    readSearch();
    const S = GT.S, t = S.search.active, d = S.search[t];
    const valid = (name) => GT.placesFor(t, "").find((p) => p.name.toLowerCase() === (name || "").trim().toLowerCase());
    if (t === "packages") {
      if (d.place && !valid(d.place)) return searchErr(`We don't have packages for “${GT.esc(d.place)}” yet. Pick a place from the list, or <a href="#plan-my-trip">ask a trip planner</a>.`);
      const pl = valid(d.place);
      S.pf.dest = pl ? [pl.name] : [];
      S.pkg.date = d.date || S.pkg.date; S.pkg.adults = d.adults; S.pkg.children = d.children;
      go("packages");
    } else if (t === "rooms") {
      if (d.place && !valid(d.place)) return searchErr(`“${GT.esc(d.place)}” isn't a place we list rooms in. Pick one from the list.`);
      const pl = valid(d.place);
      S.rf.dest = pl ? pl.name : "";
      Object.assign(S.room, { checkin: d.checkin, checkout: d.checkout, rooms: d.rooms, adults: d.adults, children: d.children });
      go("rooms");
    } else {
      if (!d.from || !d.to) return searchErr("Enter both a pickup and a drop point.");
      const r = GT.cabRoutes.find((x) => x.from.toLowerCase().startsWith(d.from.toLowerCase().slice(0, 5)) && x.to.toLowerCase().includes(d.to.toLowerCase().slice(0, 5)));
      if (!r) return searchErr(`We'll quote ${GT.esc(d.from)} to ${GT.esc(d.to)} on request. <a href="#contact">Ask for a fare</a>, or try Kochi Airport (COK) to Munnar.`);
      Object.assign(S.cab, { route: r.slug, trip: d.trip === "airport" && !r.airport ? "oneway" : d.trip, date: d.date || S.cab.date, time: d.time, shown: null });
      S.cab.veh = GT.fitVehicle(S.cab.veh, S.cab); S.cab.shown = { trip: S.cab.trip, veh: S.cab.veh };
      go("cab-" + r.slug);
    }
  }
  function showSuggest(input) {
    const key = input.id.replace("sf-", "");
    const box = document.getElementById("sg-" + key);
    if (!box) return;
    const t = GT.S.search.active;
    const list = GT.placesFor(t, input.value);
    const groups = {};
    list.forEach((p) => (groups[p.type] = groups[p.type] || []).push(p));
    const names = { destination: "Destinations", region: "Regions", city: "Cities", airport: "Airports" };
    box.innerHTML = list.length ? Object.entries(groups).map(([g, ps]) => `<h5>${names[g]}</h5>${ps.map((p) => `<button type="button" role="option" data-pick="${GT.esc(p.name)}" data-for="${key}">${GT.i(g === "airport" ? "plane" : "pin")}<span><b>${GT.esc(p.name)}</b><span class="tiny muted" style="display:block">${GT.esc(p.sub)}</span></span></button>`).join("")}`).join("") : `<p class="small muted" style="padding:8px;margin:0">No matches for ${t}. Try another place.</p>`;
    box.hidden = false;
    input.setAttribute("aria-expanded", "true");
  }
  function hideSuggest() { document.querySelectorAll(".suggest").forEach((b) => (b.hidden = true)); document.querySelectorAll('[role="combobox"]').forEach((i) => i.setAttribute("aria-expanded", "false")); }

  /* ---------- Change summaries (OptionChangeSummary) ---------- */
  function diffText(before, after, unitLabel) {
    const d = after.total - before.total;
    const amt = d === 0 ? "Same price" : `${GT.money(Math.abs(d))} ${d > 0 ? "more" : "less"} ${unitLabel}`;
    return { amt, due: `Due today ${GT.money(before.advance)} → <b>${GT.money(after.advance)}</b>` };
  }

  function setPkg(patch, describe, at = 0) {
    const s = GT.S.pkg, p = GT.pkgData(s.slug);
    const before = GT.quotePackage(s), prev = { tier: s.tier, stays: s.stays, date: s.date };
    Object.assign(s, patch);
    const after = GT.quotePackage(s);
    const t = diffText(before, after, `for ${GT.plural(after.travellers, "traveller")}`);
    s.prev = prev; s.changeAt = at; // 0 shows the note above the stays, a night number shows it under that night
    s.change = `${describe(p, prev)}<br><b>${t.amt}</b> · trip price <b>${GT.money(after.total)}</b><br><span class="small">${t.due}</span>`;
    GT.refreshPackage();
    GT.announce(`${describe(p, prev).replace(/<[^>]+>/g, "")}. ${t.amt}. Due today ${GT.money(after.advance)}.`);
    save();
  }
  GT.setPkg = setPkg;

  function setRoom(patch) {
    const h = GT.propData(GT.S.room.slug), st = GT.S.room;
    const cur = () => { const room = h.rooms.find((r) => r.id === st.roomId); return { room, rate: room.rates.find((x) => x.id === st.rateId) }; };
    const a = cur(), before = GT.quoteRoom(h, a.room, a.rate, st);
    st.prev = { roomId: st.roomId, rateId: st.rateId };
    Object.assign(st, patch);
    const b = cur(), after = GT.quoteRoom(h, b.room, b.rate, st);
    const t = diffText(before, after, "for the stay");
    const bits = [];
    if (a.room.id !== b.room.id) bits.push(`${b.room.name} instead of ${a.room.name}`);
    if (a.rate.meals !== b.rate.meals) bits.push(b.rate.meals === "No meals" ? "No meals" : `${b.rate.meals} included`);
    if (a.rate.cancel.text !== b.rate.cancel.text) bits.push(b.rate.cancel.text);
    st.change = `<b>${t.amt}</b>${bits.length ? " · " + bits.join(" · ") : ""}<br><span class="small">${t.due}</span>`;
    GT.refreshRoom();
    GT.announce(`${t.amt}. ${bits.join(". ")}. Due today ${GT.money(after.advance)}.`);
    save();
  }

  /* ---------- Cab quote: the latest request wins ---------- */
  function requestCab(tripChanged) {
    const c = GT.S.cab, my = ++c.seq;
    const req = { trip: c.trip, veh: c.veh };
    c.pending = true; c.pendingTrip = tripChanged;
    if (tripChanged) render(true); else GT.refreshCab();
    const delay = GT.S.slow ? (req.veh === "hatchback" || (tripChanged && req.trip === "round") ? 1800 : 700) : 300;
    setTimeout(() => {
      if (!document.getElementById("part-caside")) return;
      const vName = GT.vehicles.find((v) => v.id === req.veh).name, tName = GT.tripTypes.find((t) => t.id === req.trip).name;
      if (my !== c.seq) { c.log.unshift(`Ignored a late fare for ${vName} · ${tName}: you changed your choice after asking.`); c.log = c.log.slice(0, 3); GT.refreshCab(); return; }
      c.shown = req; c.pending = false; c.pendingTrip = false;
      GT.refreshCab();
      const r = GT.cabRoutes.find((x) => x.slug === c.route), q = GT.quoteCab(r, GT.vehicles.find((v) => v.id === req.veh), req.trip, c.days);
      GT.announce(`Fare updated: ${vName}, ${tName}, ${GT.money(q.total)}. Covers ${q.included}.`);
      save();
    }, delay);
  }

  /* ---------- Steppers ---------- */
  const STEP = {
    adults: (d) => { const s = GT.S.search[GT.S.search.active]; s.adults = clamp(s.adults + d, 1, 16); return "search"; },
    children: (d) => { const s = GT.S.search[GT.S.search.active]; s.children = clamp(s.children + d, 0, 8); return "search"; },
    rooms: (d) => { const s = GT.S.search.rooms; s.rooms = clamp(s.rooms + d, 1, 6); s.adults = Math.max(s.adults, s.rooms); return "search"; },
    "pkg-adults": (d) => { GT.S.pkg.adults = clamp(GT.S.pkg.adults + d, 1, 12); return "pkg"; },
    "pkg-children": (d) => { GT.S.pkg.children = clamp(GT.S.pkg.children + d, 0, 6); return "pkg"; },
    "rm-rooms": (d) => { const s = GT.S.room; s.rooms = clamp(s.rooms + d, 1, 5); s.adults = Math.max(s.adults, s.rooms); return "room"; },
    "rm-adults": (d) => { const s = GT.S.room; s.adults = clamp(s.adults + d, s.rooms, 15); return "room"; },
    "rm-children": (d) => { GT.S.room.children = clamp(GT.S.room.children + d, 0, 6); return "room"; },
    "plan-adults": (d) => { GT.S.plan.adults = clamp(GT.S.plan.adults + d, 1, 12); return "plan"; },
    "plan-children": (d) => { GT.S.plan.children = clamp(GT.S.plan.children + d, 0, 6); return "plan"; },
    "cab-pax": (d) => { GT.S.cab.pax = clamp(GT.S.cab.pax + d, 1, 12); return "cab"; },
    "cab-bags": (d) => { GT.S.cab.bags = clamp(GT.S.cab.bags + d, 0, 8); return "cab"; },
  };
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  const smooth = () => (GT.S.reduce || matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth");
  function closeDests() { const m = document.getElementById("dest-menu"); if (!m || m.hidden) return false; m.hidden = true; document.querySelector('[data-act="dests"]').setAttribute("aria-expanded", "false"); return true; }
  function go(h) { if (location.hash === "#" + h) render(); else location.hash = h; }

  /* ---------- Click handling ---------- */
  document.addEventListener("click", (ev) => {
    const S = GT.S;
    const t = ev.target.closest("button, a, [data-pick]");
    if (!ev.target.closest(".suggest, [role=combobox]")) hideSuggest();
    if (!ev.target.closest("#sf-travpop, #sf-trav")) { const p = document.getElementById("sf-travpop"); if (p && !p.hidden) { p.hidden = true; rerenderSearch(); } }
    if (!ev.target.closest(".nav-drop")) closeDests();
    if (!t) return;
    const ds = t.dataset;

    if (ds.pick) { const inp = document.getElementById("sf-" + ds.for); inp.value = ds.pick; readSearch(); hideSuggest(); searchErr(""); const next = ds.for === "from" ? "#sf-to" : ds.for === "to" ? "#sf-cdate" : S.search.active === "rooms" ? "#sf-in" : "#sf-date"; const n = document.querySelector(next); n && n.focus(); save(); return; }
    if (ds.tab) { readSearch(); S.search.active = ds.tab; rerenderSearch(`[data-tab="${ds.tab}"]`); return; }
    if (ds.pop) { readSearch(); const d = S.search[S.search.active]; if (S.search.active === "cabs") d.from = ds.pop; else d.place = ds.pop; rerenderSearch(S.search.active === "cabs" ? "#sf-to" : S.search.active === "rooms" ? "#sf-in" : "#sf-date"); return; }
    if (ds.act === "trav-done") { readSearch(); rerenderSearch("#sf-trav"); return; }
    if (t.id === "sf-trav") { const p = document.getElementById("sf-travpop"); p.hidden = !p.hidden; t.setAttribute("aria-expanded", String(!p.hidden)); if (!p.hidden) p.querySelector("button").focus(); return; }
    if (t.closest("[data-stepper]") && ds.d) {
      const id = t.closest("[data-stepper]").dataset.stepper;
      const what = STEP[id](Number(ds.d));
      if (what === "search") { readSearch(); const f = document.getElementById("searchbox"); const compact = !f.querySelector(".popular"); f.outerHTML = GT.searchBox(compact); document.getElementById("sf-travpop").hidden = false; document.getElementById("sf-trav").setAttribute("aria-expanded", "true"); const b = document.querySelector(`[data-stepper="${id}"] [data-d="${ds.d}"]`); (b && !b.disabled ? b : document.querySelector(`[data-stepper="${id}"] output`)).focus(); }
      if (what === "pkg") { const s = S.pkg; s.change = null; GT.refreshPackage(); const b = document.querySelector(`[data-stepper="${id}"] [data-d="${ds.d}"]`); b && (b.disabled ? null : b.focus()); GT.announce(`${GT.party(s.adults, s.children)}. Trip price ${GT.money(GT.quotePackage(s).total)}.`); }
      if (what === "room") { S.room.change = null; GT.refreshRoom(); const b = document.querySelector(`[data-stepper="${id}"] [data-d="${ds.d}"]`); b && b.focus(); }
      if (what === "plan") { GT.planRedraw(); document.querySelector(`[data-stepper="${id}"] [data-d="${ds.d}"]`)?.focus(); }
      if (what === "cab") {
        // A bigger party moves to a vehicle that fits, and back to the guest's own choice when it fits again.
        const c = S.cab, own = c.auto || c.veh, fit = GT.fitVehicle(own, c);
        c.auto = fit === own ? "" : own;
        if (fit !== c.veh) { c.veh = fit; requestCab(false); } else GT.refreshCab();
        GT.announce(`${GT.plural(c.pax, "traveller")}, ${GT.plural(c.bags, "bag")}${c.auto ? `. Changed to ${GT.vehicles.find((v) => v.id === fit).name}` : ""}`); const b = document.querySelector(`[data-stepper="${id}"] [data-d="${ds.d}"]`); b && b.focus(); }
      save(); return;
    }

    // Package
    if (ds.act === "pick-tier") { S.pkg.slug = parse().arg; S.pkg.tier = ds.tier; S.pkg.stays = {}; S.pkg.prev = null; S.pkg.change = null; go("package-" + parse().arg); return; }
    if (ds.tier) { if (ds.tier === S.pkg.tier) return; const nt = ds.tier; const own = Object.keys(S.pkg.stays).length; setPkg({ tier: nt, stays: {} }, (p, prev) => `${GT.packageTiers[prev.tier].name} → <b>${GT.packageTiers[nt].name}</b>${own ? ". The stays you changed are back to the planned ones for this tier" : ""}`); document.querySelector(`[data-tier="${nt}"]`)?.focus({ preventScroll: true }); return; }
    if (ds.act === "pkg-undo") { const prev = S.pkg.prev; if (!prev) return; Object.assign(S.pkg, prev); S.pkg.prev = null; S.pkg.change = null; GT.refreshPackage(); GT.announce(`Restored. Trip price ${GT.money(GT.quotePackage(S.pkg).total)}.`); const back = S.pkg.changeAt ? document.querySelector(`[data-o="stay"][data-night="${S.pkg.changeAt}"]`) : document.querySelector(`[data-tier="${S.pkg.tier}"]`); back?.focus({ preventScroll: true }); save(); return; }
    if (ds.day) {
      const d = Number(ds.day), on = S.pkg.open.includes(d), stops = GT.stopsFor(GT.pkgData(S.pkg.slug));
      S.pkg.open = on ? S.pkg.open.filter((x) => x !== d) : S.pkg.open.concat(d);
      if (!on) S.pkg.stop = Math.max(stops.findIndex((x) => x[3] && x[2].includes(d)), stops.findIndex((x) => x[2].includes(d)));
      GT.refreshDays(); document.querySelector(`[data-day="${d}"]`)?.focus({ preventScroll: true }); save(); return;
    }
    if (ds.stop) {
      const k = Number(ds.stop), days = GT.stopsFor(GT.pkgData(S.pkg.slug))[k][2];
      S.pkg.stop = k; S.pkg.open = days.slice();
      const left = document.querySelector(".routemap").scrollLeft;
      GT.refreshDays();
      const sec = document.getElementById("sec-itinerary");
      sec.classList.remove("reveal", "in"); sec.style.transitionDelay = ""; // its entrance movement would throw the scroll off
      const map = document.querySelector(".routemap"), b = map.querySelector(`[data-stop="${k}"]`);
      map.scrollLeft = left; b.focus({ preventScroll: true });
      map.scrollTo({ left: b.offsetLeft - map.offsetLeft - (map.clientWidth - b.offsetWidth) / 2, behavior: smooth() });
      document.getElementById("day-" + days[0])?.scrollIntoView({ block: "start", behavior: smooth() });
      GT.announce(`Opened ${days.length > 1 ? `days ${days[0]} to ${days[days.length - 1]}` : `day ${days[0]}`}`); save(); return;
    }
    if (ds.act === "pkg-book") { S.cart = GT.cartFromPackage(); S.holdUntil = 0; S.acceptNew = false; go("checkout"); return; }
    if (ds.act === "pkg-quote") { S.planSent = false; save(); return; }
    if (ds.plan) { const to = GT.planPick(ds.plan, ds.v); if (to === "stay") { render(true); document.getElementById("plan-count")?.scrollIntoView({ block: "center", behavior: smooth() }); document.querySelector(`[data-plan="who"][data-v="${ds.v}"]`)?.focus({ preventScroll: true }); } else go(to); return; }
    if (ds.act === "plan-next") { go(GT.planNext(ds.step)); return; }
    if (ds.act === "plan-reset") { S.plan = DEFAULTS().plan; go("plan-my-trip"); return; }
    if (t.closest("[data-plan-trip]")) { GT.planOpen(t.closest("[data-plan-trip]").dataset.planTrip); save(); return; }
    if (t.matches('a[href="#plan-my-trip"]') && S.planSent) { S.planSent = false; save(); if (parse().page === "plan-my-trip") render(); return; }
    if (ds.jump) { ev.preventDefault(); const sec = document.getElementById("sec-" + ds.jump); sec && sec.scrollIntoView({ behavior: smooth() }); document.querySelectorAll("[data-jump]").forEach((a) => a.classList.toggle("on", a === t)); return; }
    if (ds.gal) { const g = document.getElementById("galm"); g.scrollBy({ left: Number(ds.gal) * g.clientWidth, behavior: smooth() }); return; }
    if (ds.slide) { const tr = t.parentElement.querySelector(".track"), card = tr.firstElementChild.offsetWidth + 16; tr.scrollBy({ left: Number(ds.slide) * Math.max(card, Math.floor(tr.clientWidth / card) * card), behavior: smooth() }); return; }
    if (ds.themeSet) { S.theme = ds.themeSet; try { localStorage.setItem(THEME, S.theme); } catch (_) {} const drawer = document.getElementById("drawer").classList.contains("open"), foot = !!t.closest(".footer"); render(true); if (drawer) document.querySelector('[data-act="menu"]').click(); document.querySelector(`${drawer ? ".drawer" : foot ? ".footer" : ".header"} [data-theme-set${drawer || foot ? `="${S.theme}"` : ""}]`)?.focus({ preventScroll: true }); GT.announce(`${S.theme === "dark" ? "Dark" : "Light"} view`); return; }
    if (ds.act === "dests") { const m = document.getElementById("dest-menu"); m.hidden = !m.hidden; t.setAttribute("aria-expanded", String(!m.hidden)); return; }

    // Rooms
    if (ds.room && ds.rate) { if (t.getAttribute("aria-disabled") === "true") return; if (ds.room === S.room.roomId && ds.rate === S.room.rateId) return; setRoom({ roomId: ds.room, rateId: ds.rate }); document.querySelector(`[data-room="${ds.room}"][data-rate="${ds.rate}"]`)?.focus(); return; }
    if (ds.act === "room-undo") { const prev = S.room.prev; if (!prev) return; Object.assign(S.room, prev); S.room.prev = null; S.room.change = null; GT.refreshRoom(); GT.announce("Restored your previous rate."); save(); return; }
    if (ds.act === "room-book") {
      const h = GT.propData(S.room.slug), st = S.room, room = h.rooms.find((r) => r.id === st.roomId), rate = room.rates.find((x) => x.id === st.rateId);
      S.cart = { kind: "room", back: `#room-${h.slug}`, title: `${h.name} · ${room.name}`, sub: `${GT.fmtDate(st.checkin)} – ${GT.fmtDate(st.checkout)} · ${GT.plural(st.rooms, "room")}, ${GT.party(st.adults, st.children)} · ${rate.name}`, q: GT.quoteRoom(h, room, rate, st), art: room.art, unpaid: [] };
      S.holdUntil = 0; S.acceptNew = false; go("checkout"); return;
    }
    if (ds.rdest !== undefined) { S.rf.dest = ds.rdest; render(true); return; }

    // Cabs
    if (ds.trip) { if (ds.trip === S.cab.trip) return; S.cab.trip = ds.trip; requestCab(true); return; }
    if (ds.veh) { if (t.getAttribute("aria-disabled") === "true" || ds.veh === S.cab.veh) return; S.cab.veh = ds.veh; S.cab.auto = ""; requestCab(false); document.querySelector(`[data-veh="${ds.veh}"]`)?.focus(); return; }
    if (ds.act === "cab-book") {
      const c = S.cab, r = GT.cabRoutes.find((x) => x.slug === c.route), v = GT.vehicles.find((x) => x.id === c.shown.veh);
      if (v.seats < c.pax || v.bags < c.bags) { GT.toast(`The ${v.name} doesn't fit ${GT.plural(c.pax, "traveller")} and ${GT.plural(c.bags, "bag")}. Choose a larger vehicle.`); return; }
      const q = GT.quoteCab(r, v, c.shown.trip, c.days);
      S.cart = { kind: "cab", back: `#cab-${r.slug}`, title: `${r.from} to ${r.to} · ${v.name}`, sub: `${GT.fmtDate(c.date)}, ${c.time} · ${GT.tripTypes.find((x) => x.id === c.shown.trip).name} · ${GT.plural(c.pax, "traveller")}`, q, art: v.art, unpaid: c.shown.trip === "airport" ? [] : ["tolls and parking (paid at actuals)"] };
      S.holdUntil = 0; S.acceptNew = false; go("checkout"); return;
    }

    // Checkout
    if (ds.pay) { S.payChoice = ds.pay; render(true); return; }
    if (ds.outcome) { S.outcome = ds.outcome; render(true); return; }
    if (ds.act === "back-to-item") { go((S.cart && S.cart.back || "#home").slice(1)); return; }
    if (ds.act === "renew-hold") { S.holdUntil = 0; render(true); return; }
    if (ds.act === "pay") {
      const f = S.form, err = {};
      if (!(f.name || "").trim()) err.name = "Enter the lead traveller's name";
      const ph = (f.phone || "").replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "");
      if (!/^[6-9]\d{9}$/.test(ph)) err.phone = "Enter a 10-digit Indian mobile number";
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email || "")) err.email = "Enter an email like name@example.com";
      S.formErr = Object.keys(err).length ? err : null;
      if (S.formErr) { render(true); const first = document.querySelector('[aria-invalid="true"]'); first && first.focus(); GT.announce(Object.values(err).join(". ")); return; }
      S.checks = 0; S.holdUntil = 0; go("status-" + S.outcome); return;
    }
    if (ds.act === "check-status") { S.checks++; if (S.checks >= 2) { go("status-success"); return; } const d = new Date(); GT.part("lastcheck", `Still processing · ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`); GT.announce("Still processing. We'll keep checking."); save(); return; }

    // Quote
    if (ds.act === "accept-quote") {
      const Q = GT.quote, total = Q.lines.reduce((s, l) => s + l[1], 0), pct = GT.advanceOf("quote", Q), adv = Math.round((total * pct) / 100);
      S.cart = { kind: "quote", back: "#quote", title: Q.title, sub: `${Q.dates} · ${Q.party} · quote ${Q.id}`, q: { kind: "quote", lines: Q.lines, total, save: Q.saving, advancePct: pct, advance: adv, balance: total - adv, balanceOn: Q.balanceOn, balanceText: `Balance by ${Q.balanceOn}`, scope: "Price as quoted · taxes included" }, stays: Q.stays.map(([n, t]) => { const [h, r] = t.split(" · "); return [n.split(" · ")[0], r, h]; }), art: "hills", unpaid: ["Edakkal Caves and Soochipara entry tickets"] };
      S.holdUntil = 0; S.acceptNew = false; go("checkout"); return;
    }
    if (ds.act === "fresh-quote") { S.freshQuoteSent = true; render(true); return; }

    // Account and forms
    if (ds.act === "signout") { S.signedIn = false; go("home"); return; }
    if (ds.act === "send-change") { ev.preventDefault(); S.changeSent = true; render(true); return; }
    if (ds.login) { S.login.mode = ds.login; render(true); return; }
    if (ds.act === "send-otp") { const ph = (document.getElementById("lg-phone").value || "").replace(/\D/g, ""); if (ph.length < 10) { S.login.err = "Enter a 10-digit mobile number"; render(true); document.getElementById("lg-phone").focus(); return; } S.login = { mode: "otp", sent: true, phone: ph.slice(-10).replace(/(\d{5})(\d{5})/, "$1 $2"), err: "" }; render(true); document.getElementById("lg-otp").focus(); return; }
    if (ds.act === "otp-back") { S.login.sent = false; render(true); return; }
    if (ds.act === "login") { S.signedIn = true; S.login = { mode: "otp", sent: false, phone: "", err: "" }; const p = parse(); if (p.page === "login") go("account"); else render(); return; }
    if (ds.act === "callback") { ev.preventDefault(); const ph = (document.getElementById("cb-phone").value || "").replace(/\D/g, ""); if (ph.length < 10) { const er = document.getElementById("cb-err"); er.hidden = false; document.getElementById("cb-phone").setAttribute("aria-invalid", "true"); document.getElementById("cb-phone").focus(); return; } S.callbackSent = true; render(true); return; }
    if (ds.act === "plan-send") { ev.preventDefault(); const ph = (document.getElementById("pl-phone").value || "").replace(/\D/g, ""); if (ph.length < 10) { document.getElementById("pl-err").hidden = false; document.getElementById("pl-phone").setAttribute("aria-invalid", "true"); document.getElementById("pl-phone").focus(); return; } S.planSent = true; render(); return; }
    if (ds.act === "toast") { ev.preventDefault(); GT.toast(ds.msg); return; }
    if (ds.act === "retry") { if (S.outage) GT.toast("Still can't reach the server. Turn off “API outage” in the Demo panel."); else go("home"); return; }

    // Listings
    if (ds.act === "clear-filters") { S.pf = { dest: [], dur: [], days: 0, theme: [], sort: S.pf.sort }; S.rf.tier = []; render(true); return; }
    if (ds.days !== undefined) {
      S.pf.dur = []; S.pf.days = ds.days === "more" ? "more" : ds.days === "reset" ? 0 : Number(ds.days) || 0;
      render(true); document.querySelector(`[data-days="${ds.days === "reset" ? "" : ds.days}"]`)?.focus({ preventScroll: true }); return;
    }
    if (ds.act === "open-filters") { document.getElementById("fsheet").classList.add("open"); document.querySelector("#fsheet input")?.focus(); return; }
    if (ds.act === "close-filters") { document.getElementById("fsheet").classList.remove("open"); return; }

    // Mobile booking sheet
    if (ds.act === "open-book") { document.body.classList.add("book-open"); document.querySelector("#book-sheet [data-act=close-book]")?.focus({ preventScroll: true }); return; }
    if (ds.act === "close-book") { document.body.classList.remove("book-open"); document.querySelector('[data-act="open-book"]')?.focus(); return; }

    // Menu
    if (ds.act === "menu") { const d = document.getElementById("drawer"); d.classList.add("open"); d.setAttribute("aria-hidden", "false"); t.setAttribute("aria-expanded", "true"); d.querySelector(".panel a").focus(); return; }
    if (ds.act === "menu-close") { const d = document.getElementById("drawer"); d.classList.remove("open"); d.setAttribute("aria-hidden", "true"); return; }
    if (ds.act === "search") { ev.preventDefault(); doSearch(); return; }

    // Demo panel
    if (ds.demo) { demo(ds.demo, ds.v); return; }
  });

  document.addEventListener("submit", (ev) => { ev.preventDefault(); if (ev.target.id === "searchbox") doSearch(); });

  document.addEventListener("input", (ev) => {
    const el = ev.target, S = GT.S;
    if (el.getAttribute("role") === "combobox") { showSuggest(el); searchErr(""); return; }
    if (el.id && el.id.startsWith("co-") && el.id !== "co-accept") { S.form[el.id.slice(3)] = el.value; if (S.formErr && S.formErr[el.id.slice(3)]) { delete S.formErr[el.id.slice(3)]; el.removeAttribute("aria-invalid"); const er = document.getElementById(el.id + "-err"); er && er.remove(); } save(); }
  });
  document.addEventListener("focusin", (ev) => { if (ev.target.getAttribute && ev.target.getAttribute("role") === "combobox") showSuggest(ev.target); });

  document.addEventListener("change", (ev) => {
    const el = ev.target, S = GT.S;
    if (el.dataset.filter) { const arr = S.pf[el.dataset.filter]; const i = arr.indexOf(el.value); i >= 0 ? arr.splice(i, 1) : arr.push(el.value); if (el.dataset.filter === "dur") S.pf.days = 0; const open = document.getElementById("fsheet")?.classList.contains("open"); render(true); if (open) document.getElementById("fsheet").classList.add("open"); return; }
    if (el.dataset.rfilter) { const arr = S.rf.tier; const i = arr.indexOf(el.value); i >= 0 ? arr.splice(i, 1) : arr.push(el.value); const open = document.getElementById("fsheet")?.classList.contains("open"); render(true); if (open) document.getElementById("fsheet").classList.add("open"); return; }
    if (el.dataset.act === "sort") { S.pf.sort = el.value; render(true); return; }
    if (el.id === "sf-in" || el.id === "sf-out" || el.id === "sf-date" || el.id === "sf-cdate" || el.id === "sf-trip") { readSearch(); if (el.id === "sf-in") rerenderSearch("#sf-out"); save(); return; }
    if (el.id === "pkg-date") {
      const s = S.pkg, date = el.value >= GT.site.today ? el.value : s.date, p = GT.pkgData(s.slug);
      const lost = GT.nights(p, Object.assign({}, s, { date })).filter((x) => x.changed && !GT.stayFree(x, x.stay));
      if (lost.length) {
        const stays = Object.assign({}, s.stays); lost.forEach((x) => delete stays[x.n]);
        setPkg({ date, stays }, () => `${lost.map((x) => `${x.stay.room.name} isn't available on ${GT.fmtDate(x.date)}, so night ${x.n} is back to the planned stay`).join(". ")}`);
      } else { s.date = date; s.change = null; s.prev = null; GT.refreshPackage(); }
      save(); return;
    }
    if (el.id === "rm-in" || el.id === "rm-out") { const st = S.room; if (el.id === "rm-in") { st.checkin = el.value; if (st.checkout <= st.checkin) st.checkout = GT.addDays(st.checkin, 1); } else st.checkout = el.value > st.checkin ? el.value : GT.addDays(st.checkin, 1); st.change = null; GT.refreshRoom(); save(); return; }
    if (el.id === "cab-date") { S.cab.date = el.value; save(); return; }
    if (el.id === "cab-time") { S.cab.time = el.value; save(); return; }
    if (el.id === "cab-days") { S.cab.days = Number(el.value); requestCab(true); return; }
    if (el.id === "co-accept") { S.acceptNew = el.checked; render(true); document.getElementById("co-accept")?.focus(); return; }
    if (el.dataset.demoToggle) { demo(el.dataset.demoToggle, el.checked); return; }
  });

  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape") {
      document.body.classList.remove("book-open");
      if (closeDests()) document.querySelector('[data-act="dests"]').focus();
      hideSuggest();
      document.getElementById("fsheet")?.classList.remove("open");
      const d = document.getElementById("drawer"); if (d && d.classList.contains("open")) { d.classList.remove("open"); document.querySelector('[data-act="menu"]')?.focus(); }
      const p = document.getElementById("sf-travpop"); if (p && !p.hidden) { p.hidden = true; document.getElementById("sf-trav").focus(); }
      const dp = document.getElementById("demo-panel"); if (dp.classList.contains("open")) { dp.classList.remove("open"); document.getElementById("demo-fab").focus(); }
    }
    const t = ev.target;
    if (t.getAttribute && t.getAttribute("role") === "combobox" && ev.key === "ArrowDown") { ev.preventDefault(); const b = document.querySelector(`#sg-${t.id.replace("sf-", "")} button`); b && b.focus(); }
    if (t.dataset && t.dataset.pick && (ev.key === "ArrowDown" || ev.key === "ArrowUp")) { ev.preventDefault(); const all = [...t.closest(".suggest").querySelectorAll("button")]; const n = all[all.indexOf(t) + (ev.key === "ArrowDown" ? 1 : -1)]; n ? n.focus() : document.getElementById("sf-" + t.dataset.for).focus(); }
    if (t.id === "galm" && (ev.key === "ArrowRight" || ev.key === "ArrowLeft")) { ev.preventDefault(); t.scrollBy({ left: (ev.key === "ArrowRight" ? 1 : -1) * t.clientWidth, behavior: "auto" }); }
    // Arrow keys move between options in a radio group
    const grp = t.closest && t.closest('[role="radiogroup"]');
    if (grp && ["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"].includes(ev.key) && t.getAttribute("role") === "radio") {
      ev.preventDefault();
      const all = [...grp.querySelectorAll('[role="radio"]:not([aria-disabled="true"])')];
      const n = all[(all.indexOf(t) + (ev.key === "ArrowRight" || ev.key === "ArrowDown" ? 1 : -1) + all.length) % all.length];
      n && n.click();
    }
  });

  /* ---------- Demo controls ---------- */
  function demo(key, v) {
    const S = GT.S;
    if (key === "brand") S.brand = v;
    if (key === "advance") S.advance = Number(v);
    if (["slow", "priceChange", "outage", "reduce", "signedIn"].includes(key)) S[key] = !!v;
    if (key === "reset") { const brand = S.brand; GT.S = DEFAULTS(); GT.S.brand = brand; }
    if (key === "advance" && GT.S.cart && GT.S.cart.kind === "package") GT.S.cart = GT.cartFromPackage();
    else if (key === "advance" && GT.S.cart) { const c = GT.S.cart; c.q = Object.assign({}, c.q, { advancePct: GT.advanceOf(c.kind), advance: Math.round((c.q.total * GT.advanceOf(c.kind)) / 100) }); c.q.balance = c.q.total - c.q.advance; }
    render(true);
    if (key !== "reset") document.querySelector(`#demo-panel [data-demo="${key}"][data-v="${v}"], #demo-panel [data-demo-toggle="${key}"]`)?.focus();
  }
  function syncDemo() {
    const S = GT.S, root = document.documentElement;
    root.dataset.brand = S.brand;
    root.dataset.theme = S.theme;
    root.classList.toggle("reduce-motion", S.reduce);
    const p = document.getElementById("demo-panel");
    p.innerHTML = `<h3>Demo controls <button class="btn btn-ghost btn-sm" data-act="demo-close" aria-label="Close demo controls" style="min-height:28px">${GT.i("x")}</button></h3>
      <div class="grp"><b>Brand colour</b><div class="seg">${[["yellow", "Current yellow"], ["teal", "Backwater teal"]].map(([k, l]) => `<button data-demo="brand" data-v="${k}" aria-pressed="${S.brand === k}">${l}</button>`).join("")}</div><span class="tiny muted">Both stay for now; the client confirms the colour later.</span></div>
      <div class="grp"><b>Advance percentage</b><div class="seg">${[0, 10, 15, 20, 25].map((n) => `<button data-demo="advance" data-v="${n}" aria-pressed="${S.advance === n}">${n ? n + "%" : "As set"}</button>`).join("")}</div><span class="tiny muted">“As set” uses each package's own value. A number tries that value everywhere.</span></div>
      <div class="grp"><b>Simulate</b>
        <label class="toggle">Slow, out-of-order cab quotes<input type="checkbox" data-demo-toggle="slow" ${S.slow ? "checked" : ""}></label>
        <label class="toggle">Price changes at payment<input type="checkbox" data-demo-toggle="priceChange" ${S.priceChange ? "checked" : ""}></label>
        <label class="toggle">Homepage API outage<input type="checkbox" data-demo-toggle="outage" ${S.outage ? "checked" : ""}></label>
        <label class="toggle">Reduced motion<input type="checkbox" data-demo-toggle="reduce" ${S.reduce ? "checked" : ""}></label>
        <label class="toggle">Signed in<input type="checkbox" data-demo-toggle="signedIn" ${S.signedIn ? "checked" : ""}></label></div>
      <div class="grp"><a href="#all-pages">All pages and states</a><button class="link-btn" data-demo="reset" data-v="1" style="text-align:left">Reset the demo</button></div>`;
  }
  document.addEventListener("click", (ev) => {
    const t = ev.target.closest("#demo-fab, [data-act=demo-close]");
    if (!t) return;
    const p = document.getElementById("demo-panel");
    p.classList.toggle("open", t.id === "demo-fab" ? !p.classList.contains("open") : false);
    document.getElementById("demo-fab").setAttribute("aria-expanded", String(p.classList.contains("open")));
    if (p.classList.contains("open")) p.querySelector("button[data-demo]").focus(); else document.getElementById("demo-fab").focus();
  });

  /* ---------- Boot ---------- */
  function start(data) {
    GT.S = data && data.brand ? Object.assign(load(), data) : load();
    if (GT.S.cab) { GT.S.cab.pending = false; GT.S.cab.log = []; }
    window.addEventListener("hashchange", () => render());
    render();
  }
  const hot = window.claude && window.claude.hot;
  if (hot) hot.snapshot(() => GT.S);
  if (hot && hot.ready) hot.ready(start); else start((hot && hot.data) || null);
})();
