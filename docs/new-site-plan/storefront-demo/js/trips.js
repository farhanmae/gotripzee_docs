/*
 * Package trips: which stay is chosen for each night, what it costs, and how the trip is shared.
 * Rules agreed on 23 Dec 2026:
 *  - only stays approved by the team can be picked (GT.stays);
 *  - a dearer stay adds the difference to the package price, a cheaper stay never lowers it;
 *  - the advance percentage belongs to the package.
 */
(function () {
  /* ---------- Package data with a generated itinerary where none is written ---------- */
  const LEVEL = { budget: [0, 0], standard: [1, 0], premium: [2, 0], platinum: [2, 1] };

  GT.pkgData = (slug) => {
    const p = GT.packages.find((x) => x.slug === slug) || GT.packages[0];
    if (p.ready) return p;
    p.ready = true;
    p.pickup = p.pickup || p.pickupCity;
    if (!p.areas) p.areas = p.route.flatMap(([stop, n]) => Array(n).fill(stop));
    if (!p.plan) {
      p.plan = {};
      Object.keys(p.tiers).forEach((t) => {
        const [pi, ri] = LEVEL[t] || LEVEL.standard;
        p.plan[t] = p.areas.map((a) => { const h = GT.stays[a][pi]; return `${h.id}.${h.rooms[ri].id}`; });
      });
    }
    if (!p.itinerary) {
      let day = 1;
      const last = p.route[p.route.length - 1][0];
      const arrival = { "Breakfast": "Not included on the arrival day", "Breakfast and dinner": "Dinner" }[p.meals] || p.meals;
      p.itinerary = [];
      p.route.forEach(([stop, n]) => {
        for (let k = 0; k < n; k++) p.itinerary.push({ day: day++, title: k === 0 ? `Arrive in ${stop}` : `Explore ${stop}`, stop, meals: day === 2 ? arrival : p.meals, drive: k === 0 ? "Transfer by private car" : "Local sightseeing by private car", items: [{ t: `Sightseeing around ${stop}`, s: "included" }, { t: "Entry tickets at sights", s: "extra", note: "paid at the gate" }] });
      });
      p.itinerary.push({ day, title: `Departure from ${last}`, stop: last, meals: "Breakfast", drive: `Drop at ${p.pickupCity}`, items: [{ t: "Drop by private car", s: "included" }] });
      p.highlights = [`${GT.plural(p.nights, "night")} in the stays you choose`, "Private car with driver", p.meals, "Help on call and WhatsApp"];
      p.includes = [`${GT.plural(p.nights, "night")} in the stays you choose`, `Meals: ${p.meals.toLowerCase()}`, "Private car with driver", "GST"];
      p.excludes = ["Flights and trains", "Entry tickets", p.meals === "All meals" ? "Snacks and drinks" : "Meals not listed"];
    }
    return p;
  };

  /* Route stops with the days they cover, so a stop can open its days. */
  GT.stopsFor = (p) => {
    if (p.stops) return p.stops;
    if (p.slug === "wayanad-couple-escape") return (p.stops = [["Kozhikode", "Pickup", [1]], ["Kalpetta", "1 night", [1], true], ["Vythiri", "1 night", [2], true], ["Pookode", "Day visit", [3]], ["Kozhikode", "Drop", [3]]]);
    let day = 1;
    const mid = p.route.map(([stop, n]) => { const days = Array.from({ length: n }, () => day++); return [stop, GT.plural(n, "night"), days, true]; });
    return (p.stops = [[p.pickupCity, "Pickup", [1]], ...mid, [p.pickupCity, "Drop", [day]]]);
  };

  /* ---------- Stays per night ---------- */
  GT.findStay = (area, id) => {
    const [pid, rid] = (id || "").split(".");
    const prop = (GT.stays[area] || []).find((h) => h.id === pid);
    const room = prop && prop.rooms.find((r) => r.id === rid);
    return room ? { id, prop, room } : null;
  };

  /* One entry per night: the planned stay, the chosen stay and what the choice adds per person. */
  GT.nights = (p, sel) => p.areas.map((area, k) => {
    const n = k + 1, plannedId = p.plan[sel.tier][k];
    const planned = GT.findStay(area, plannedId);
    const stay = GT.findStay(area, (sel.stays || {})[n]) || planned;
    return { n, area, date: GT.addDays(sel.date, k), planned, stay, changed: stay.id !== planned.id, extra: GT.stayExtra(planned, stay) };
  });
  GT.stayExtra = (planned, stay) => Math.max(0, stay.room.rate - planned.room.rate);
  GT.stayFree = (night, stay) => stay.id === night.planned.id || !(stay.room.unavailableOn || []).includes(night.date);
  GT.stayName = (s) => `${s.prop.name}, ${s.prop.place} · ${s.room.name}`;

  /* Photos of one stay, grouped the way guests look for them. */
  GT.stayPhotos = (s) => [
    { name: "Property", photos: [[s.prop.art, s.prop.name], ["entrance", "Entrance and reception"]] },
    { name: "Room", photos: [[s.room.art, s.room.name], ["balcony", "View from the room"]] },
    { name: "Bathroom", photos: [[s.room.bath, `Bathroom, ${s.room.name}`]] },
    { name: "Facilities", photos: [...(s.room.privatePool ? [["pool", "Private pool, only for this villa"]] : []), ...(s.prop.pool ? [["room3", "Shared pool, open to all guests"]] : []), ["dining", "Restaurant"], ["campfire", "Evening campfire"]] },
  ];

  /* ---------- Price ---------- */
  GT.advanceOf = (kind, p) => GT.S.advance || (p && p.advance) || GT.site.advance[kind];
  GT.wasPrice = (p, amount) => (p.offer ? Math.round(amount / (1 - p.offer.pct / 100) / 100) * 100 : amount);
  GT.balanceDate = (start) => { const d = GT.addDays(start, -3); return d > GT.site.today ? GT.fmtDate(d) : ""; };

  GT.quotePackage = (sel) => {
    const p = GT.pkgData(sel.slug);
    const perAdult = p.tiers[sel.tier] / 2, childEach = Math.round(perAdult * 0.5);
    const travellers = sel.adults + sel.children;
    const adults = perAdult * sel.adults, kids = childEach * sel.children;
    const wasA = GT.wasPrice(p, adults), wasK = kids ? GT.wasPrice(p, kids) : 0;
    const save = wasA + wasK - adults - kids;
    const lines = [[`${GT.packageTiers[sel.tier].name} package · ${GT.plural(sel.adults, "adult")}`, wasA]];
    if (kids) lines.push([`${GT.plural(sel.children, "child", "children")} (6–11 years)`, wasK]);
    if (save) lines.push([p.offer.name, -save]);
    GT.nights(p, sel).filter((x) => x.changed).forEach((x) => lines.push([`Night ${x.n} stay · ${x.stay.room.name}`, x.extra * travellers, "No extra cost"]));
    const total = lines.reduce((s, l) => s + l[1], 0);
    return GT.finishQuote({ kind: "package", lines, total, save, was: total + save, start: sel.date, scope: `${p.days} days / ${p.nights} nights · ${GT.party(sel.adults, sel.children)} · taxes included`, travellers }, p);
  };

  /* ---------- Share ---------- */
  GT.tripLink = (sel) => {
    const own = /^(localhost|127\.0\.0\.1|farhanmae\.github\.io)$/.test(location.hostname);
    const base = own ? location.origin + location.pathname : GT.site.demoUrl;
    const stays = Object.entries(sel.stays || {}).map(([n, id]) => `${n}:${id}`).join(",");
    return `${base}#package-${sel.slug}?t=${sel.tier}&d=${sel.date}&a=${sel.adults}&c=${sel.children}${stays ? `&s=${stays}` : ""}`;
  };

  /* Reads a shared link. Anything unknown is ignored, so an old link still opens the package. */
  GT.readTripLink = (slug, query) => {
    const p = GT.packages.find((x) => x.slug === slug);
    if (!p) return null;
    GT.pkgData(slug);
    const q = new URLSearchParams(query), int = (k, d, lo, hi) => { const v = parseInt(q.get(k), 10); return Number.isNaN(v) ? d : Math.min(hi, Math.max(lo, v)); };
    const tier = p.tiers[q.get("t")] ? q.get("t") : p.tiers.standard ? "standard" : Object.keys(p.tiers)[0];
    const d = q.get("d") || "", okDate = /^\d{4}-\d\d-\d\d$/.test(d) && GT.iso(GT.d(d)) === d && d >= GT.site.today;
    const sel = { slug, tier, date: okDate ? d : GT.S.pkg.date, adults: int("a", 2, 1, 12), children: int("c", 0, 0, 6), stays: {} };
    let dropped = q.get("d") && !okDate ? 1 : 0;
    const plan = GT.nights(p, sel);
    (q.get("s") || "").split(",").filter(Boolean).forEach((bit) => {
      const [n, id] = bit.split(":"), night = plan[Number(n) - 1], stay = night && GT.findStay(night.area, id);
      if (stay && GT.stayFree(night, stay)) { if (id !== night.planned.id) sel.stays[night.n] = id; } else dropped++;
    });
    return { sel, dropped };
  };

  GT.tripText = (sel, withLink = true) => {
    const p = GT.pkgData(sel.slug), q = GT.quotePackage(sel);
    return [
      `${p.name} (${p.days} days / ${p.nights} nights), ${GT.packageTiers[sel.tier].name}`,
      `Dates: ${GT.fmtDate(sel.date)} to ${GT.fmtDate(GT.addDays(sel.date, p.nights))}`,
      `Travellers: ${GT.party(sel.adults, sel.children)}`,
      `Pickup: ${p.pickup}`,
      ...GT.nights(p, sel).map((x) => `Night ${x.n}: ${GT.stayName(x.stay)}`),
      `Trip price: ${GT.money(q.total)}${q.save ? ` (saving ${GT.money(q.save)})` : ""}, ${GT.money(q.advance)} to book`,
      ...(withLink ? [GT.tripLink(sel)] : []),
    ].join("\n");
  };

  /* What the page the guest is on should put in the WhatsApp message. */
  GT.chatContext = (page) => {
    const S = GT.S;
    if (page === "package" || page === "compare" || (page === "checkout" && S.cart && S.cart.kind === "package")) return `\n\n${GT.tripText(S.pkg)}`;
    if (page === "get-quote" && S.pkg.slug) return `\n\n${GT.tripText(S.pkg)}`;
    if (page === "plan-my-trip" && S.plan.who) return `\n\n${GT.planText(S.plan)}`;
    if (page === "checkout" && S.cart) return `\n\n${S.cart.title}\n${S.cart.sub}\nPrice: ${GT.money(S.cart.q.total)}`;
    if (page === "room") {
      const h = GT.propData(S.room.slug), r = h.rooms.find((x) => x.id === S.room.roomId) || h.rooms[0];
      return `\n\n${h.name}, ${h.area} · ${r.name}\n${GT.fmtDate(S.room.checkin)} to ${GT.fmtDate(S.room.checkout)}\n${GT.plural(S.room.rooms, "room")}, ${GT.party(S.room.adults, S.room.children)}`;
    }
    if (page === "cab") { const r = GT.cabRoutes.find((x) => x.slug === S.cab.route); if (r) return `\n\nCab from ${r.from} to ${r.to}\n${GT.fmtDate(S.cab.date)}, ${S.cab.time}\n${GT.plural(S.cab.pax, "traveller")}, ${GT.plural(S.cab.bags, "bag")}`; }
    return "";
  };
})();
