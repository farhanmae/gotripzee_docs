/*
 * Plan my trip: one question a screen, then matching trips · app/(site)/plan-my-trip/page.tsx
 * The client's review of 2 Dec 2026 asked for a trip finder (who, budget, month). The owner added
 * trip length and destination on 23 Dec 2026. Each step has its own address, so the phone's
 * Back button goes one step back and the answers stay in GT.S.plan.
 */
(function () {
  const i = GT.i, e = GT.esc, m = GT.money;
  const STEPS = ["who", "days", "where", "when", "budget"];
  const WHO = [
    { id: "couple", name: "Couple", sub: "Just the two of us", icon: "heart", adults: 2, children: 0, tags: ["Couples"] },
    { id: "family", name: "Family", sub: "With children or parents", icon: "home", adults: 2, children: 1, ask: true, tags: ["Family"] },
    { id: "group", name: "Friends group", sub: "Three people or more", icon: "users", adults: 4, children: 0, ask: true, tags: ["First visit", "Beach"] },
    { id: "solo", name: "Just me", sub: "Travelling alone", icon: "user", adults: 1, children: 0, tags: ["Nature", "Hills"] },
    { id: "adventure", name: "Adventure crew", sub: "Treks and outdoors", icon: "view", adults: 4, children: 0, ask: true, tags: ["Adventure", "Nature"] },
  ];
  const DAYS = [["2", "2 days"], ["3", "3 days"], ["4", "4 days"], ["5", "5 days"], ["6", "6 days"], ["7", "7 days or more"], ["any", "Not sure yet"]];
  const BUDGET = [["8000", "Under ₹8,000", 0], ["15000", "₹8,000 to ₹15,000", 8000], ["30000", "₹15,000 to ₹30,000", 15000], ["max", "Over ₹30,000", 30000], ["any", "Not sure yet", 0]];
  const MONTH = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const months = () => { const [y, mo] = GT.site.today.split("-").map(Number); return Array.from({ length: 8 }, (_, k) => { const d = new Date(y, mo - 1 + k, 1); return [`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`, `${MONTH[d.getMonth()]} ${d.getFullYear()}`]; }); };

  const daysFit = (p, d) => !d || d === "any" || (d === "7" ? p.days >= 7 : p.days === Number(d));
  const whereFit = (p, w) => !w || w === "any" || p.dest === w;
  const price = (p) => GT.packageFrom(p).now;
  const budgetFit = (p, b) => { if (!b || b === "any") return true; const row = BUDGET.find((x) => x[0] === b), v = price(p); return b === "max" ? v >= row[2] : v <= Number(b); };
  const who = () => WHO.find((x) => x.id === GT.S.plan.who);
  const label = {
    who: (P) => `${who().name} · ${GT.party(P.adults, P.children)}`,
    days: (P) => (P.days === "any" ? "Any length" : DAYS.find((x) => x[0] === P.days)[1]),
    where: (P) => (P.where === "any" ? "Anywhere" : P.where),
    when: (P) => (P.when === "any" ? "Flexible dates" : months().find((x) => x[0] === P.when)[1]),
    budget: (P) => (P.budget === "any" ? "Any budget" : BUDGET.find((x) => x[0] === P.budget)[1] + " each"),
  };

  /* Exact matches first. With none, the closest trips are offered and named as such. */
  GT.planMatches = (P) => {
    const w = who(), rank = (p) => (w && w.tags.some((t) => p.tags.includes(t)) ? 0 : 1);
    const sort = (l) => l.slice().sort((a, b) => rank(a) - rank(b) || b.rating - a.rating);
    const exact = GT.packages.filter((p) => daysFit(p, P.days) && whereFit(p, P.where) && budgetFit(p, P.budget));
    if (exact.length) return { exact: true, list: sort(exact) };
    const want = P.days === "any" ? 0 : Number(P.days);
    const gap = (p) => (whereFit(p, P.where) ? 0 : 10) + (want ? Math.abs(p.days - want) : 0) + (budgetFit(p, P.budget) ? 0 : 3);
    return { exact: false, list: GT.packages.slice().sort((a, b) => gap(a) - gap(b) || rank(a) - rank(b)).slice(0, 3) };
  };
  GT.planText = (P) => STEPS.filter((s) => P[s]).map((s) => `${{ who: "Travellers", days: "Length", where: "Destination", when: "When", budget: "Budget" }[s]}: ${label[s](P)}`).join("\n");

  const card = (step, id, name, sub, icon, on) => `<button type="button" class="plan-opt" role="radio" aria-checked="${on}" data-plan="${step}" data-v="${e(id)}">${icon ? `<span class="ic">${i(icon)}</span>` : ""}<span><b>${e(name)}</b>${sub ? `<span class="small muted">${e(sub)}</span>` : ""}</span></button>`;

  const VIEW = {
    who: (P) => {
      const w = who();
      return `<div class="plan-grid" role="radiogroup" aria-label="Who is travelling">${WHO.map((x) => card("who", x.id, x.name, x.sub, x.icon, P.who === x.id)).join("")}</div>
        ${w && w.ask ? `<div class="card plan-count" id="plan-count"><b>How many of you?</b>${GT.stepper("plan-adults", "Adults", "12 years and over", P.adults, 1, 12)}${GT.stepper("plan-children", "Children", "0–11 years", P.children, 0, 6)}</div>` : ""}`;
    },
    days: (P) => `<div class="plan-grid tight" role="radiogroup" aria-label="Number of days">${DAYS.map(([k, l]) => card("days", k, l, k === "any" ? "Show every length" : k === "7" ? "6 nights or more" : GT.plural(Number(k) - 1, "night"), "", P.days === k)).join("")}</div>`,
    where: (P) => `<div class="plan-places" role="radiogroup" aria-label="Destination">${[...new Set(GT.packages.map((p) => p.dest))].map((d) => [d, GT.packages.filter((p) => p.dest === d && daysFit(p, P.days)).length]).sort((a, b) => !!b[1] - !!a[1]).map(([d, n]) => {
      const at = GT.destinations.find((x) => x.name === d);
      return `<button type="button" class="plan-place" role="radio" aria-checked="${P.where === d}" data-plan="where" data-v="${d}"><span class="pic">${GT.art(at ? at.art : "backwater2", "")}</span><span><b>${d}</b><span class="small muted">${n ? `${GT.plural(n, "trip")}${P.days === "any" ? "" : " of this length"}` : "We can plan this for you"}</span></span></button>`;
    }).join("")}</div><div class="plan-grid" style="margin-top:12px">${card("where", "any", "Not sure, suggest places", "We show trips from every destination", "globe", P.where === "any")}</div>`,
    when: (P) => `<div class="plan-grid tight" role="radiogroup" aria-label="Month">${months().map(([k, l]) => card("when", k, l, "", "", P.when === k)).join("")}${card("when", "any", "I'm flexible", "", "", P.when === "any")}</div>`,
    budget: (P) => `<div class="plan-grid" role="radiogroup" aria-label="Budget per person">${BUDGET.map(([k, l]) => card("budget", k, l, k === "any" ? "Show every price" : "", "", P.budget === k)).join("")}</div>`,
  };
  const TITLE = { who: "Who is travelling?", days: "How many days?", where: "Where would you like to go?", when: "When do you want to go?", budget: "What is your budget per person?" };

  const contact = (btn) => `<div class="form-grid"><div class="inp"><label for="pl-name">Your name</label><input id="pl-name" autocomplete="name"></div><div class="inp"><label for="pl-phone">Mobile (WhatsApp)</label><input id="pl-phone" type="tel" autocomplete="tel"><span class="field-err" id="pl-err" hidden>Enter a 10-digit mobile number so we can reply</span></div></div>
    <button class="btn btn-primary" data-act="plan-send">${btn}</button><p class="tiny muted" style="margin:0">This sends an enquiry, not a booking. Nothing is charged.</p>`;
  const sent = () => `<div class="wrap" style="max-width:640px;padding-top:24px"><div class="card status-hero"><div class="big ok">${i("check")}</div><h1 style="font-size:26px">Request received</h1><p class="muted">A trip planner will send options and a written quote on WhatsApp, usually within 2 working hours. Nothing is booked or charged yet.</p><a class="btn btn-outline" href="#home">Back to home</a></div></div>`;

  /* The first question still unanswered; a direct link to a later step opens this one instead. */
  const firstOpen = (P) => STEPS.find((s) => !P[s]) || "trips";

  GT.pages["plan-my-trip"] = (arg) => {
    const P = GT.S.plan;
    if (GT.S.planSent) return sent();
    let step = arg === "trips" || STEPS.includes(arg) ? arg : "who";
    const open = firstOpen(P);
    if (open !== "trips" && (step === "trips" || STEPS.indexOf(step) > STEPS.indexOf(open))) step = open;
    const n = STEPS.indexOf(step), done = STEPS.filter((s) => P[s]);
    const picks = (list) => `<div class="chips wrap-chips plan-picks" aria-label="Your answers">${list.map((s) => `<a class="chip" href="#plan-my-trip-${s}" aria-label="Change: ${e(label[s](P))}">${e(label[s](P))}${i("edit")}</a>`).join("")}</div>`;

    if (step === "trips") {
      const { exact, list } = GT.planMatches(P);
      return `<div class="wrap">${GT.crumbs([["Home", "#home"], ["Plan my trip"]])}
        <h1>${exact ? `${GT.plural(list.length, "trip")} for you` : "No exact match, but these are close"}</h1>
        <p class="muted">${exact ? "Open one to choose stays, change dates and see the full price." : "Pick a close one and change it, or let us plan the trip you described."}</p>
        ${picks(STEPS)}
        <div class="result-list plan-results">${list.map((p) => `<div data-plan-trip="${p.slug}">${GT.packageRow(p)}</div>`).join("")}</div>
        <form class="card card-pad stack plan-ask" data-form="plan" novalidate><h2 style="font-size:20px;margin:0">Want us to plan it for you?</h2><p class="small muted" style="margin:4px 0 0">Your answers go with the request. A trip planner replies on WhatsApp with options and a written quote.</p>${contact("Send my request")}</form>
        <button class="btn btn-ghost" data-act="plan-reset">${i("refresh")}Start again</button></div>`;
    }
    const w = who(), needsNext = P[step] && (step !== "who" || w.ask || arg);
    return `<div class="wrap plan">${GT.crumbs([["Home", "#home"], ["Plan my trip"]])}
      <div class="plan-top"><span class="small"><b>Step ${n + 1} of ${STEPS.length}</b></span><div class="plan-bar" role="progressbar" aria-label="Plan my trip" aria-valuemin="0" aria-valuemax="${STEPS.length}" aria-valuenow="${n + 1}">${STEPS.map((s, k) => `<i class="${k <= n ? "on" : ""}"></i>`).join("")}</div></div>
      <h1>${TITLE[step]}</h1>
      ${done.filter((s) => STEPS.indexOf(s) < n).length ? picks(done.filter((s) => STEPS.indexOf(s) < n)) : `<p class="muted">Five quick taps, then we show trips that fit.</p>`}
      <div id="plan-view">${VIEW[step](P)}</div>
      <div class="plan-nav">${n ? `<a class="btn btn-outline" href="#plan-my-trip${n > 1 ? "-" + STEPS[n - 1] : ""}">${i("left")}Back</a>` : "<span></span>"}${needsNext ? `<button class="btn btn-primary" data-act="plan-next" data-step="${step}">${n === STEPS.length - 1 ? "Show trips" : "Next"}${i("right")}</button>` : ""}</div>
    </div>`;
  };

  /* A tap answers the question. It moves on by itself unless the party size still has to be set. */
  GT.planPick = (step, v) => {
    const P = GT.S.plan;
    if (step === "who") { const w = WHO.find((x) => x.id === v); if (P.who !== v) Object.assign(P, { adults: w.adults, children: w.children }); P.who = v; if (w.ask) return "stay"; } else P[step] = v;
    return GT.planNext(step);
  };
  GT.planNext = (step) => `plan-my-trip-${STEPS[STEPS.indexOf(step) + 1] || "trips"}`;
  GT.planRedraw = () => GT.part("plan-view", VIEW.who(GT.S.plan));
  /* Opening a suggested trip carries the party over, and the first Saturday of the chosen month. */
  GT.planOpen = (slug) => {
    const P = GT.S.plan, s = GT.S.pkg;
    Object.assign(s, { adults: P.adults, children: Math.min(6, P.children), change: null, prev: null });
    if (P.when && P.when !== "any") { let d = `${P.when}-01`; while (GT.d(d).getDay() !== 6 || d <= GT.addDays(GT.site.today, 3)) d = GT.addDays(d, 1); if (s.date.slice(0, 7) !== P.when) { s.date = d; if (s.slug === slug) s.stays = {}; } }
  };

  /* ---------- Quote request for a trip already chosen ---------- */
  GT.pages["get-quote"] = () => {
    const s = GT.S.pkg;
    if (GT.S.planSent) return sent();
    if (!s.slug) return GT.pages["plan-my-trip"]("");
    const p = GT.pkgData(s.slug);
    return `<div class="wrap" style="max-width:760px">${GT.crumbs([["Home", "#home"], [p.name, `#package-${p.slug}`], ["Free quote"]])}<h1>Get a free quote</h1><p class="muted">We check this trip and send a written quote you can accept online.</p>
      <form class="card card-pad stack" data-form="plan" novalidate style="margin-top:14px"><div><b>Your trip</b><pre class="trip-text" style="margin:8px 0">${e(GT.tripText(s, false))}</pre><a href="#package-${p.slug}">Change it</a></div>
        <div class="inp"><label for="pl-note">Anything to add? (optional)</label><textarea id="pl-note" placeholder="For example: we need a cot, or a later pickup"></textarea></div>${contact("Ask for my quote")}</form></div>`;
  };
})();
