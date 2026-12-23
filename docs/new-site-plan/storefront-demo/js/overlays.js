/*
 * Dialogs that open over any page: change a stay, photo viewer, WhatsApp menu and share trip.
 * They live outside #app, so closing one leaves the page, its scroll position and the choices as they were.
 */
(function () {
  const i = GT.i, e = GT.esc, m = GT.money;
  const dlg = document.getElementById("dlg"), viewer = document.getElementById("viewer");
  const show = (el, html) => { el.innerHTML = html; if (!el.open) el.showModal(); };
  const head = (title, sub) => `<div class="ov-head"><div><h2>${title}</h2>${sub ? `<p class="small muted">${sub}</p>` : ""}</div><button class="btn btn-ghost" data-o="close" aria-label="Close">${i("x")}</button></div>`;

  [dlg, viewer].forEach((el) => {
    el.addEventListener("click", (ev) => { if (ev.target === el) el.close(); });
    el.addEventListener("close", () => { el.innerHTML = ""; });
  });

  /* ---------- Change a stay ---------- */
  let C = null;
  const trip = () => ({ s: GT.S.pkg, p: GT.pkgData(GT.S.pkg.slug) });
  const heads = () => GT.S.pkg.adults + GT.S.pkg.children;

  GT.openStay = (mode, night) => { const { s, p } = trip(); C = { mode, night, scope: String(night), pick: GT.nights(p, s)[night - 1].stay.id }; drawStay(); };

  /* Nights that can take the same change: same area, and the same property when only the room changes. */
  function peers() {
    const { s, p } = trip(), all = GT.nights(p, s), cur = all[C.night - 1];
    return all.filter((x) => x.area === cur.area && (C.mode === "property" || x.stay.prop.id === cur.stay.prop.id));
  }
  const scoped = () => (C.scope === "all" ? peers() : peers().filter((x) => String(x.n) === C.scope));
  const extraFor = (stay) => scoped().reduce((t, x) => t + GT.stayExtra(x.planned, stay), 0) * heads();
  const blocked = (stay) => scoped().find((x) => !GT.stayFree(x, stay));
  const price = (n) => (n ? `+${m(n)}` : "No extra cost");
  const nightList = (ns) => (ns.length === 1 ? `Night ${ns[0]}` : ns.length === 2 ? `Nights ${ns[0]} and ${ns[1]}` : `Nights ${ns.slice(0, -1).join(", ")} and ${ns[ns.length - 1]}`);

  /* The room offered first in a property: the best one without extra cost, else the cheapest that is free. */
  function firstRoom(prop) {
    const { s, p } = trip(), cur = GT.nights(p, s)[C.night - 1];
    if (cur.stay.prop.id === prop.id) return cur.stay;
    const all = prop.rooms.map((r) => ({ id: `${prop.id}.${r.id}`, prop, room: r }));
    const free = all.filter((x) => !blocked(x));
    const inPlan = free.filter((x) => !extraFor(x)).sort((a, b) => b.room.rate - a.room.rate)[0];
    return inPlan || free.sort((a, b) => a.room.rate - b.room.rate)[0] || all[0];
  }

  function nextStays() {
    const stays = Object.assign({}, GT.S.pkg.stays);
    scoped().forEach((x) => { if (C.pick === x.planned.id) delete stays[x.n]; else stays[x.n] = C.pick; });
    return stays;
  }

  function drawStay(focus) {
    const { s, p } = trip(), all = GT.nights(p, s), cur = all[C.night - 1], ps = peers();
    const pick = GT.findStay(cur.area, C.pick);
    const scopes = ps.map((x) => [String(x.n), `Night ${x.n}`]);
    if (ps.length > 1) scopes.push(["all", ps.length === 2 ? "Both nights" : `All ${ps.length} nights`]);
    const roomChips = (prop) => `<div class="room-chips" role="radiogroup" aria-label="Room at ${e(prop.name)}">${prop.rooms.map((r) => { const st = { id: `${prop.id}.${r.id}`, prop, room: r }, no = blocked(st); return `<button class="chip" role="radio" aria-checked="${C.pick === st.id}" aria-pressed="${C.pick === st.id}" ${no ? "disabled" : ""} data-o="pick" data-id="${st.id}">${e(r.name)} · ${no ? "not available" : price(extraFor(st))}</button>`; }).join("")}</div>`;
    const row = (st, title, sub, on, foot) => {
      const no = blocked(st);
      return `<div class="stay-opt ${on ? "on" : ""}"><button class="opt" role="radio" aria-checked="${on}" ${no ? 'aria-disabled="true"' : ""} data-o="pick" data-id="${st.id}"><span class="radio"></span><span class="row" style="flex-wrap:nowrap;gap:12px"><span class="thumb">${GT.art(C.mode === "room" ? st.room.art : st.prop.art)}</span><span><span class="o-title">${e(title)}</span><span class="o-sub" style="display:block">${no ? `Not available on ${GT.fmtDate(no.date)}` : e(sub)}</span></span></span><span class="o-price">${no ? "" : price(extraFor(st))}<small>${no ? "" : `for ${GT.plural(heads(), "traveller")}`}</small></span></button>
        <div class="opt-more"><button class="link-btn small" data-o="stay-photos" data-area="${e(cur.area)}" data-id="${st.id}" data-group="${C.mode === "room" ? 1 : 0}" aria-label="Photos of ${e(title)}">${i("image")}Photos</button>${foot || ""}</div></div>`;
    };
    const props = GT.stays[cur.area];
    const list = C.mode === "property"
      ? props.map((h) => { const on = pick.prop.id === h.id, st = on ? pick : firstRoom(h); return row(st, h.name, `${h.place} · ${h.level} · ${st.room.name}`, on, on && h.rooms.length > 1 ? roomChips(h) : ""); }).join("")
      : cur.stay.prop.rooms.map((r) => { const st = { id: `${cur.stay.prop.id}.${r.id}`, prop: cur.stay.prop, room: r }; return row(st, r.name, r.bed + (r.privatePool ? " · private pool" : ""), C.pick === st.id); }).join("");

    const targets = scoped(), moved = targets.filter((x) => x.stay.id !== C.pick), after = Object.assign({}, s, { stays: nextStays() });
    const q0 = GT.quotePackage(s), q1 = GT.quotePackage(after), rest = all.filter((x) => !moved.some((y) => y.n === x.n));
    const no = blocked(pick);
    const preview = no ? `<p>${e(pick.room.name)} is not available on ${GT.fmtDate(no.date)}. Pick another stay or night.</p>` : moved.length ? `<ul class="pv">${moved.map((x) => `<li><b>Night ${x.n}</b> ${e(x.stay.prop.name)} · ${e(x.stay.room.name)} ${i("right")} <b>${e(pick.prop.name)} · ${e(pick.room.name)}</b></li>`).join("")}</ul>
        ${rest.length ? `<p class="small muted">${nightList(rest.map((x) => x.n))} ${rest.length === 1 ? "stays" : "stay"} as ${rest.length === 1 ? "it is" : "they are"}${rest.length === 1 ? `: ${e(rest[0].stay.room.name)}, ${e(rest[0].stay.prop.name)}` : ""}.</p>` : ""}
        <p class="pv-price"><span>Trip price ${q1.total === q0.total ? `stays <b>${m(q1.total)}</b>` : `${m(q0.total)} ${i("right")} <b>${m(q1.total)}</b>`}</span><span>Due today <b>${m(q1.advance)}</b></span></p>` : `<p class="muted">Pick a different ${C.mode} to see what changes.</p>`;
    const scroll = dlg.querySelector(".ov-body")?.scrollTop || 0;
    show(dlg, `${head(`Change ${C.mode}`, C.mode === "property" ? `Night ${cur.n}, ${GT.short(cur.date)}. Every stay here is approved by our team.` : `${e(cur.stay.prop.name)}, night ${cur.n}, ${GT.short(cur.date)}`)}
      <div class="ov-body">
        ${scopes.length > 1 ? `<div class="scope-pick"><b class="small">Apply to</b><div class="chips wrap-chips" role="radiogroup" aria-label="Apply to">${scopes.map(([k, l]) => `<button class="chip" role="radio" aria-checked="${C.scope === k}" aria-pressed="${C.scope === k}" data-o="scope" data-id="${k}">${l}</button>`).join("")}</div></div>` : ""}
        <div class="opts" role="radiogroup" aria-label="${C.mode === "property" ? "Property" : "Room"}">${list}</div>
        <p class="tiny muted">A stay that costs more than the planned one adds the difference. A simpler stay does not lower the package price.</p>
      </div>
      <div class="ov-foot"><div class="preview" aria-live="polite">${preview}</div><div class="row"><button class="btn btn-outline" data-o="close">Cancel</button><button class="btn btn-primary" style="flex:1" data-o="confirm" ${moved.length && !no ? "" : "disabled"}>Confirm change</button></div></div>`);
    dlg.querySelector(".ov-body").scrollTop = scroll;
    if (focus) dlg.querySelector(focus)?.focus({ preventScroll: true });
  }

  /* ---------- Photo viewer ---------- */
  let V = null;
  GT.openPhotos = (title, groups, g = 0, n = 0) => { V = { title, groups, g, n }; drawPhotos(); };
  const flat = () => V.groups.flatMap((gr, g) => gr.photos.map((ph, n) => ({ g, n, ph })));
  function drawPhotos(focus) {
    const gr = V.groups[V.g], [art, label] = gr.photos[V.n], all = flat(), at = all.findIndex((x) => x.g === V.g && x.n === V.n);
    show(viewer, `${head(e(V.title))}
      <div class="chips vw-tabs" role="group" aria-label="Photo groups">${V.groups.map((x, k) => `<button class="chip" aria-pressed="${k === V.g}" data-o="vgroup" data-id="${k}">${e(x.name)} (${x.photos.length})</button>`).join("")}</div>
      <figure class="vw-main"><div class="vw-img">${GT.art(art, label)}</div>
        <button class="gal-nav prev" data-o="vstep" data-id="-1" aria-label="Previous photo">${i("left")}</button><button class="gal-nav next" data-o="vstep" data-id="1" aria-label="Next photo">${i("right")}</button>
        <figcaption aria-live="polite"><b>${e(gr.name)}</b> · ${e(label)}<span>${at + 1} / ${all.length}</span></figcaption></figure>
      <div class="vw-thumbs">${all.map((x) => `<button data-o="vpick" data-g="${x.g}" data-n="${x.n}" aria-label="${e(V.groups[x.g].name)}: ${e(x.ph[1])}" ${x.g === V.g && x.n === V.n ? 'aria-current="true"' : ""}>${GT.art(x.ph[0], "")}</button>`).join("")}</div>
      <p class="demo-note">Sample photos. Release needs verified photos of each property and room.</p>`);
    viewer.querySelector('[aria-current="true"]')?.scrollIntoView({ block: "nearest", inline: "center" });
    viewer.querySelector('.vw-tabs [aria-pressed="true"]')?.scrollIntoView({ block: "nearest", inline: "center" });
    if (focus) viewer.querySelector(focus)?.focus({ preventScroll: true });
  }
  function stepPhoto(d) { const all = flat(), at = all.findIndex((x) => x.g === V.g && x.n === V.n), nx = all[(at + d + all.length) % all.length]; V.g = nx.g; V.n = nx.n; drawPhotos(`[data-o="vstep"][data-id="${d}"]`); }
  viewer.addEventListener("keydown", (ev) => { if (ev.key === "ArrowRight" || ev.key === "ArrowLeft") { ev.preventDefault(); stepPhoto(ev.key === "ArrowRight" ? 1 : -1); } });
  let sx = null;
  viewer.addEventListener("pointerdown", (ev) => { sx = ev.target.closest(".vw-img") ? ev.clientX : null; });
  viewer.addEventListener("pointerup", (ev) => { if (sx !== null && Math.abs(ev.clientX - sx) > 40) stepPhoto(ev.clientX < sx ? 1 : -1); sx = null; });

  /* ---------- WhatsApp: one menu, one account per team ---------- */
  let W = null;
  GT.openChat = (team) => { W = { team: null, ref: "", ctx: GT.chatContext(GT.page), text: {} }; if (team) pickTeam(team); else drawChat(); };
  function pickTeam(id) {
    W.team = GT.site.waTeams.find((t) => t.id === id);
    if (!(id in W.text)) W.text[id] = id === "support" ? "Hi GoTripzee, I need help with my booking.\nWhat I need: " : W.ctx ? `Hi GoTripzee, I'd like to ask about this trip:${W.ctx}` : "Hi GoTripzee, I'd like to plan a trip.\nWhere: \nDates: \nTravellers: ";
    drawChat();
  }
  const chatText = () => (W.ref.trim() && W.team.askRef ? `Booking reference: ${W.ref.trim()}\n` : "") + W.text[W.team.id];
  const chatHref = () => `https://wa.me/${W.team.number}?text=${encodeURIComponent(chatText())}`;
  function drawChat() {
    if (!W.team) {
      show(dlg, `${head("Chat on WhatsApp", "What can we help you with?")}<div class="ov-body"><div class="opts">${GT.site.waTeams.map((t) => `<button class="opt team" data-o="team" data-id="${t.id}"><span class="ic">${i(t.icon)}</span><span><span class="o-title">${t.name}</span><span class="o-sub" style="display:block">${t.sub}</span></span>${i("right")}</button>`).join("")}</div>
        <p class="small muted">You can review and edit your message before sending. ${GT.site.hours}.</p></div>`);
      return;
    }
    const t = W.team;
    show(dlg, `${head(t.name, t.sub)}<div class="ov-body stack">
        ${t.askRef ? `<div class="inp"><label for="wa-ref">Booking reference (optional)</label><input id="wa-ref" placeholder="GTZ-24817" autocomplete="off" value="${e(W.ref)}"><span class="hint">It is on your voucher and in My account.</span></div>` : ""}
        <div class="inp"><label for="wa-text">Your message</label><textarea id="wa-text" rows="${t.askRef ? 5 : 11}">${e(W.text[t.id])}</textarea><span class="hint">Edit anything. It is sent only when you press send in WhatsApp.</span></div>
      </div><div class="ov-foot"><div class="row"><button class="btn btn-outline" data-o="wa-back">${i("left")}Back</button><a class="btn btn-wa" style="flex:1" id="wa-go" target="_blank" rel="noopener" href="${chatHref()}">${i("wa")}Open WhatsApp</a></div><p class="tiny muted" style="margin:8px 0 0">Demo: the two team numbers are not connected yet, so WhatsApp asks you who to send it to.</p></div>`);
  }
  dlg.addEventListener("input", (ev) => {
    if (ev.target.id === "wa-ref") W.ref = ev.target.value; else if (ev.target.id === "wa-text") W.text[W.team.id] = ev.target.value; else return;
    document.getElementById("wa-go").href = chatHref();
  });

  /* ---------- Share this trip ---------- */
  function drawShare() {
    const s = GT.S.pkg, link = GT.tripLink(s);
    show(dlg, `${head("Share this trip", "The link opens the same dates, guests and stays.")}<div class="ov-body stack"><pre class="trip-text">${e(GT.tripText(s, false))}</pre>
      <div class="inp"><label for="sh-link">Link</label><input id="sh-link" readonly value="${e(link)}"></div></div>
      <div class="ov-foot"><div class="row"><button class="btn btn-outline" style="flex:1" data-o="copy">${i("copy")}Copy link</button><a class="btn btn-wa" style="flex:1" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(GT.tripText(s))}">${i("wa")}WhatsApp</a></div></div>`);
  }
  async function copyLink(btn) {
    const f = document.getElementById("sh-link");
    let ok = false;
    try { await navigator.clipboard.writeText(f.value); ok = true; } catch (_) { f.focus(); f.select(); try { ok = document.execCommand("copy"); } catch (_e) {} }
    btn.innerHTML = ok ? `${i("check")}Copied` : "Press Ctrl+C to copy";
    GT.announce(ok ? "Link copied" : "The link is selected. Copy it from the box.");
  }

  /* ---------- Clicks ---------- */
  document.addEventListener("click", (ev) => {
    const t = ev.target.closest("[data-o]");
    if (!t) return;
    const o = t.dataset.o, id = t.dataset.id;
    if (o === "close") t.closest("dialog").close();
    else if (o === "stay") GT.openStay(t.dataset.mode, Number(t.dataset.night));
    else if (o === "scope") { C.scope = id; drawStay(`[data-o="scope"][data-id="${id}"]`); }
    else if (o === "pick") { if (t.getAttribute("aria-disabled") === "true") return; C.pick = id; drawStay(`.opts [data-o="pick"][data-id="${id}"]`); }
    else if (o === "confirm") {
      const stays = nextStays(), pick = GT.findStay(peers()[0].area, C.pick), ns = scoped().filter((x) => x.stay.id !== C.pick).map((x) => x.n), n = C.night, mode = C.mode;
      dlg.close();
      GT.setPkg({ stays }, () => `${nightList(ns)}: now <b>${e(pick.prop.name)} · ${e(pick.room.name)}</b>`, ns.includes(n) ? n : ns[0]);
      document.querySelector(`[data-o="stay"][data-mode="${mode}"][data-night="${n}"]`)?.focus({ preventScroll: true });
      document.querySelector("#part-stays .change")?.scrollIntoView({ block: "nearest" });
    }
    else if (o === "stay-photos") { const st = GT.findStay(t.dataset.area, id); GT.openPhotos(`${st.prop.name} · ${st.room.name}`, GT.stayPhotos(st), Number(t.dataset.group || 0)); }
    else if (o === "gallery") { const g = GT.gal; GT.openPhotos(g.title, g.groups, Number(t.dataset.g || 0), Number(t.dataset.n || 0)); }
    else if (o === "vgroup") { V.g = Number(id); V.n = 0; drawPhotos(`[data-o="vgroup"][data-id="${id}"]`); }
    else if (o === "vstep") stepPhoto(Number(id));
    else if (o === "vpick") { V.g = Number(t.dataset.g); V.n = Number(t.dataset.n); drawPhotos('[aria-current="true"]'); }
    else if (o === "chat") GT.openChat(id);
    else if (o === "team") pickTeam(id);
    else if (o === "wa-back") { W.team = null; drawChat(); }
    else if (o === "share") drawShare();
    else if (o === "copy") copyLink(t);
  });

  /* The chat icon steps aside while someone is typing on a phone. */
  const typing = (el) => el && el.matches && el.matches("textarea, input:not([type=checkbox]):not([type=radio]):not([type=date]):not([type=time]):not([type=month])");
  document.addEventListener("focusin", (ev) => document.body.classList.toggle("typing", !!typing(ev.target)));
  document.addEventListener("focusout", () => document.body.classList.remove("typing"));
})();
