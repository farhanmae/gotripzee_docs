/*
 * Painted SVG illustrations that stand in for photography in the demo.
 * Lit gradients, atmospheric haze and light motion (clouds drift, water shimmers,
 * stars twinkle). All motion is CSS and stops under prefers-reduced-motion.
 * Release builds use verified photos of the actual property, room or place (docs/09).
 */
(function () {
  const W = 400, H = 260;
  let D = [], k = 0;
  const id = () => "a" + ++k;
  const stopsOf = (stops) => stops.map((s, n) => { const [c, o, op] = Array.isArray(s) ? s : [s]; return `<stop offset="${o ?? n / (stops.length - 1)}" stop-color="${c}"${op != null ? ` stop-opacity="${op}"` : ""}/>`; }).join("");
  const lin = (stops, x2 = 0, y2 = 1) => { const g = id(); D.push(`<linearGradient id="${g}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stopsOf(stops)}</linearGradient>`); return `url(#${g})`; };
  const rad = (stops, cx = 0.5, cy = 0.5, r = 0.5) => { const g = id(); D.push(`<radialGradient id="${g}" cx="${cx}" cy="${cy}" r="${r}">${stopsOf(stops)}</radialGradient>`); return `url(#${g})`; };

  function ridge(y, amp, waves, phase) {
    let d = `M0 ${H} L0 ${y}`;
    for (let x = 0; x <= W; x += 8) {
      const v = y - amp * Math.sin((x / W) * Math.PI * waves + phase) - amp * 0.35 * Math.sin((x / W) * Math.PI * waves * 2.7 + phase * 1.9);
      d += ` L${x} ${v.toFixed(1)}`;
    }
    return d + ` L${W} ${H} Z`;
  }
  const sky = (stops) => `<rect width="${W}" height="${H}" fill="${lin(stops)}"/>`;
  const sun = (x, y, r, core = "#fff6d5", glow = "#ffd36b") => `<circle class="a-glow" cx="${x}" cy="${y}" r="${r * 3.2}" fill="${rad([[glow, 0, 0.55], [glow, 0.35, 0.22], [glow, 1, 0]])}"/><circle cx="${x}" cy="${y}" r="${r}" fill="${rad([[core, 0], [glow, 1]])}"/>`;
  const rays = (x, y, c = "#fff3cf") => `<g class="a-rays" opacity=".28">${Array.from({ length: 7 }, (_, n) => { const a = (-60 + n * 20) * Math.PI / 180, L = 420; return `<path d="M${x} ${y} L${x + Math.sin(a - 0.04) * L} ${y + Math.cos(a - 0.04) * L} L${x + Math.sin(a + 0.04) * L} ${y + Math.cos(a + 0.04) * L}Z" fill="${c}"/>`; }).join("")}</g>`;
  const hill = (y, amp, waves, phase, top, bottom) => `<path d="${ridge(y, amp, waves, phase)}" fill="${lin([top, bottom])}"/>`;
  const haze = (y, h, c = "#ffffff", op = 0.7) => `<rect y="${y}" width="${W}" height="${h}" fill="${lin([[c, 0, 0], [c, 0.5, op], [c, 1, 0]])}"/>`;
  const cloud = (x, y, s, op = 0.9, dur = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="a-drift" style="animation-duration:${38 * dur}s" fill="#fff" opacity="${op}"><ellipse cx="0" cy="0" rx="30" ry="10"/><ellipse cx="16" cy="-7" rx="18" ry="11"/><ellipse cx="-14" cy="-4" rx="14" ry="9"/><ellipse cx="34" cy="-1" rx="12" ry="7"/></g></g>`;
  const palm = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="a-sway" fill="${c}"><path d="M0 0 C4 -30 6 -55 2 -80 L6 -80 C10 -55 8 -30 5 0Z"/><path d="M4 -80 C-20 -92 -36 -84 -44 -70 C-28 -82 -12 -82 4 -78Z"/><path d="M4 -80 C28 -94 44 -86 52 -72 C36 -84 20 -84 4 -78Z"/><path d="M4 -80 C-6 -104 -22 -108 -32 -104 C-16 -100 -6 -92 4 -80Z"/><path d="M4 -80 C14 -104 30 -110 40 -106 C24 -100 14 -92 4 -80Z"/><path d="M4 -80 C-24 -76 -34 -62 -36 -50 C-24 -64 -12 -72 4 -78Z"/></g></g>`;
  const pine = (x, y, s, fill) => `<path transform="translate(${x} ${y}) scale(${s})" fill="${fill}" d="M0 -44 L12 -18 L6 -18 L17 0 L-17 0 L-6 -18 L-12 -18Z"/>`;
  const water = (y, top, bottom) => `<rect y="${y}" width="${W}" height="${H - y}" fill="${lin([top, bottom])}"/>`;
  const shimmer = (y, n, c = "#fff", x0 = 120, spread = 160) => `<g class="a-shimmer">${Array.from({ length: n }, (_, j) => { const w = 20 + ((j * 37) % 50); const x = x0 + ((j * 71) % spread) - spread / 2; return `<rect x="${x}" y="${y + j * 7}" width="${w}" height="2" rx="1" fill="${c}" opacity="${0.35 + (j % 3) * 0.15}" style="animation-delay:${(j % 5) * 0.6}s"/>`; }).join("")}</g>`;
  const stars = (n, maxY) => Array.from({ length: n }, (_, j) => `<circle class="a-twinkle" style="animation-delay:${(j % 7) * 0.5}s" cx="${(j * 137) % 400}" cy="${(j * 53) % maxY}" r="${j % 4 ? 0.9 : 1.6}" fill="#fff"/>`).join("");
  const house = (x, y, w, h, wall, roof, lit) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${lin([wall, shade(wall)])}"/><path d="M${x - 14} ${y + 2} L${x + w / 2} ${y - h * 0.8} L${x + w + 14} ${y + 2}Z" fill="${lin([roof, shade(roof)], 1, 0.4)}"/>
    ${[0.18, 0.62].map((f) => `<rect x="${x + w * f}" y="${y + h * 0.25}" width="${w * 0.2}" height="${h * 0.35}" rx="2" fill="${lit ? rad([["#fff1b8", 0], ["#f6b44a", 1]]) : "#7fb0bf"}"/>`).join("")}<rect x="${x + w * 0.43}" y="${y + h * 0.35}" width="${w * 0.14}" height="${h * 0.65}" fill="#6b3e1f"/>
    ${lit ? `<circle class="a-glow" cx="${x + w / 2}" cy="${y + h * 0.4}" r="${w * 0.7}" fill="${rad([["#ffd27a", 0, 0.35], ["#ffd27a", 1, 0]])}"/>` : ""}`;
  function shade(hex) { const n = parseInt(hex.slice(1), 16); const f = (v) => Math.max(0, Math.round(v * 0.78)); return "#" + [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => f(v).toString(16).padStart(2, "0")).join(""); }

  const car = (x, y, s, body) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="2" cy="4" rx="70" ry="6" fill="#000" opacity=".18"/><path d="M-60 0 L-56 -18 Q-52 -24 -44 -26 L-26 -40 Q-20 -44 -10 -44 L24 -44 Q34 -44 40 -38 L54 -24 Q62 -22 64 -14 L64 0Z" fill="${lin([lighten(body), body, shade(body)])}"/><path d="M-22 -36 L-8 -38 L-8 -26 L-36 -26Z M-2 -38 L22 -38 Q28 -38 32 -34 L40 -26 L-2 -26Z" fill="${lin(["#e9f7fb", "#9cc9d6"], 1, 1)}"/><path d="M-54 -16 L60 -16" stroke="#fff" stroke-opacity=".35" stroke-width="2"/><rect x="56" y="-14" width="7" height="4" rx="2" fill="#fff4c2"/><circle cx="-34" cy="0" r="11" fill="#1d1e1e"/><circle cx="-34" cy="0" r="4.5" fill="#cbcbc7"/><circle cx="40" cy="0" r="11" fill="#1d1e1e"/><circle cx="40" cy="0" r="4.5" fill="#cbcbc7"/></g>`;
  function lighten(hex) { const n = parseInt(hex.slice(1), 16); const f = (v) => Math.min(255, Math.round(v + (255 - v) * 0.35)); return "#" + [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => f(v).toString(16).padStart(2, "0")).join(""); }
  const studio = (body, inner) => sky(["#f4f6f5", "#e3e8e6"]) + `<circle cx="200" cy="120" r="160" fill="${rad([["#ffffff", 0, 0.9], ["#ffffff", 1, 0]])}"/><rect y="196" width="${W}" height="64" fill="${lin(["#d4d9d6", "#eef1ef"])}"/>` + inner;

  const room = (wall, floor, bed, view) => sky([lighten(wall), wall]) + `<rect y="186" width="${W}" height="74" fill="${lin([floor, shade(floor)])}"/>
    <rect x="230" y="36" width="134" height="106" rx="4" fill="${lin(["#bfe3f2", view, "#fde6c4"])}"/>${sunMini()}<path d="M230 118 Q270 90 300 108 T364 98 L364 142 L230 142Z" fill="${lin(["#7fb98a", "#4e9466"])}"/><path d="M230 130 Q280 112 364 126 L364 142 L230 142Z" fill="#3a7a54"/><rect x="230" y="36" width="134" height="106" rx="4" fill="none" stroke="#fff" stroke-width="6"/><line x1="297" y1="36" x2="297" y2="142" stroke="#fff" stroke-width="4"/>
    <path d="M230 142 L364 142 L300 260 L120 260Z" fill="#fff6d8" opacity=".22"/>
    <rect x="36" y="116" width="178" height="84" rx="8" fill="${lin([lighten(bed), bed])}"/><rect x="36" y="148" width="178" height="46" rx="6" fill="${lin(["#ffffff", "#eceeed"])}"/><rect x="48" y="124" width="56" height="26" rx="9" fill="#fbfbfa"/><rect x="112" y="124" width="56" height="26" rx="9" fill="#fbfbfa"/><rect x="36" y="168" width="178" height="26" fill="${bed}" opacity=".6"/>
    <rect x="220" y="160" width="26" height="32" rx="3" fill="${shade(bed)}"/><circle class="a-glow" cx="233" cy="148" r="26" fill="${rad([["#ffd27a", 0, 0.55], ["#ffd27a", 1, 0]])}"/><circle cx="233" cy="148" r="8" fill="#ffe08a"/>`;
  function sunMini() { return `<circle cx="340" cy="62" r="10" fill="#ffe08a"/>`; }

  const scenes = {
    hills: () => sky(["#8ccbdc", "#cfe6e0", "#fde3bd"]) + rays(300, 70) + sun(300, 72, 22) + cloud(80, 52, 1) + cloud(210, 36, 0.7, 0.75, 1.4)
      + hill(140, 16, 2, 0.3, "#b9d8c2", "#9fc7aa") + haze(126, 40, "#fff4dc", 0.8) + hill(174, 16, 3, 1.4, "#7fbb85", "#579a69") + haze(170, 26, "#ffffff", 0.35)
      + hill(212, 13, 2.4, 2.2, "#3f8c5e", "#205a3c") + pine(58, 232, 1.2, lin(["#2f7a52", "#163f2b"])) + pine(86, 240, 0.85, "#1d4f35") + pine(352, 236, 1.05, "#1d4f35"),
    tea: () => sky(["#a9d6e2", "#e7f1e2", "#fbe9c6"]) + sun(84, 64, 18) + cloud(260, 46, 0.9) + hill(132, 14, 2, 2, "#b6d8b0", "#97c690") + haze(120, 40, "#ffffff", 0.75)
      + hill(166, 12, 2.6, 0.6, "#86c07c", "#5aa35f") + Array.from({ length: 10 }, (_, j) => `<path d="M-10 ${190 + j * 8} Q200 ${176 + j * 8.5} 410 ${194 + j * 7}" stroke="${j % 2 ? "#3c8a50" : "#4c9c5b"}" stroke-width="6" stroke-linecap="round" fill="none"/>`).join("") + `<rect y="246" width="${W}" height="14" fill="#2e6e40"/>` + haze(196, 40, "#fff8e6", 0.25),
    backwater: () => sky(["#f7a26b", "#ffcf96", "#ffe9c6"]) + sun(300, 120, 24, "#fff1c2", "#ff9c4a") + cloud(90, 54, 0.9, 0.55) + `<path d="M0 168 Q100 156 200 166 T400 160 L400 176 L0 176Z" fill="#2c5a3e"/>`
      + water(172, "#f2a46e", "#2f7f8f") + `<rect x="270" y="174" width="60" height="70" fill="${lin([["#fff1c2", 0, 0.55], ["#fff1c2", 1, 0]])}"/>` + shimmer(186, 7, "#fff1c2", 300, 70)
      + palm(40, 176, 1.05, "#1d3a2a") + palm(84, 178, 0.75, "#244a33") + palm(372, 176, 0.95, "#1d3a2a")
      + `<g transform="translate(180 208)"><g class="a-bob"><path d="M-74 0 L74 0 L60 15 L-60 15Z" fill="#5a3418"/><path d="M-58 0 Q-50 -28 0 -32 Q50 -28 58 0Z" fill="${lin(["#e0b36a", "#a9773c"])}"/>${[-36, -12, 12, 36].map((x) => `<rect x="${x - 5}" y="-16" width="10" height="9" rx="2" fill="#ffd27a"/>`).join("")}</g></g>` + shimmer(232, 3, "#ffffff", 180, 160),
    backwater2: () => scenes.backwater(),
    beach: () => sky(["#4fb3e0", "#a9def2", "#e8f7f9"]) + sun(320, 58, 18, "#fffbe6", "#ffe27a") + cloud(120, 50, 0.9) + cloud(250, 30, 0.6, 0.7, 1.3)
      + water(148, "#1b8fbf", "#41c4cf") + shimmer(158, 6, "#ffffff", 220, 260) + `<path d="M0 198 Q120 184 240 202 T400 194 L400 206 Q260 214 120 200 T0 210Z" fill="#ffffff" opacity=".75" class="a-foam"/><path d="M0 204 Q120 190 240 208 T400 200 L400 260 L0 260Z" fill="${lin(["#f6e3b6", "#e8c98c"])}"/>`
      + `<path d="M0 148 L0 112 Q34 100 62 120 L96 148Z" fill="${lin(["#c47a52", "#8a4a2e"], 1, 0.5)}"/><path d="M0 148 L0 128 Q40 120 96 148Z" fill="#7a3f26"/>` + palm(330, 210, 0.95, "#1f4a33") + palm(360, 214, 0.7, "#2a5b3f"),
    island: () => sky(["#7cc8e6", "#c9eef4", "#f2fbfb"]) + sun(70, 56, 16, "#fffbe6", "#ffe27a") + cloud(260, 44, 0.8) + water(140, "#1a8fb6", "#2bb6c2")
      + `<ellipse cx="220" cy="192" rx="150" ry="30" fill="${rad([["#9ef0e6", 0], ["#46c9c9", 1]])}"/><ellipse cx="220" cy="186" rx="92" ry="14" fill="${lin(["#fbeec8", "#ecd49a"])}"/>` + shimmer(222, 4, "#ffffff", 220, 260) + palm(190, 186, 0.8, "#1f4a33") + palm(242, 184, 1, "#1f4a33"),
    island2: () => scenes.island(),
    snow: () => sky(["#f6b8c1", "#f7d9cf", "#d2e3f5"]) + sun(320, 92, 16, "#fff4e6", "#ffc29a") + `<path d="M0 200 L80 88 L130 150 L200 58 L280 160 L330 108 L400 178 L400 260 L0 260Z" fill="${lin(["#9fb3cc", "#6d86a6"])}"/>`
      + `<path d="M200 58 L280 160 L240 160 L214 118Z M80 88 L130 150 L104 150Z M330 108 L400 178 L370 178Z" fill="#5a7193" opacity=".6"/><path d="M80 88 L100 118 L88 114 L70 106Z M200 58 L232 106 L214 100 L200 112 L186 98 L172 102Z M330 108 L348 132 L322 126Z" fill="#fffaf6"/>`
      + haze(176, 50, "#ffffff", 0.7) + `<rect y="212" width="${W}" height="48" fill="${lin(["#f9fbff", "#e3ebf5"])}"/>` + pine(40, 232, 1.25, "#24503f") + pine(72, 238, 0.9, "#2c5f4b") + pine(332, 234, 1.1, "#24503f") + pine(364, 240, 0.85, "#2c5f4b"),
    falls: () => sky(["#a6d8e6", "#e2f1e6"]) + `<path d="M0 260 L0 58 Q80 36 150 68 L150 260Z" fill="${lin(["#4f9465", "#1f5a3c"])}"/><path d="M400 260 L400 66 Q320 46 240 74 L240 260Z" fill="${lin(["#5ea271", "#24623f"])}"/>`
      + `<path d="M150 68 Q195 58 240 74 L240 260 L150 260Z" fill="${lin(["#d8f1f6", "#9fd8e4"])}"/><g class="a-fall">${[166, 180, 194, 208, 222].map((x) => `<path d="M${x} 70 L${x} 236" stroke="#fff" stroke-width="5" stroke-dasharray="18 10" opacity=".85"/>`).join("")}</g>`
      + `<ellipse cx="195" cy="238" rx="90" ry="22" fill="${rad([["#ffffff", 0, 0.9], ["#bfe6ee", 1, 0.2]])}"/>` + haze(200, 50, "#ffffff", 0.45),
    resort: () => sky(["#f6b47e", "#fde0b8", "#e6f0e6"]) + sun(330, 70, 18, "#fff1c2", "#ffb35a") + hill(138, 14, 2, 0.9, "#9cc79c", "#76ad7c") + haze(128, 30, "#fff4dc", 0.6)
      + house(64, 150, 272, 60, "#f7efe0", "#a8552e", true) + `<rect y="210" width="${W}" height="50" fill="${lin(["#5a9f6e", "#3c7a51"])}"/><rect x="226" y="222" width="140" height="24" rx="12" fill="${lin(["#7fe0ea", "#2fa9c0"], 1, 0)}"/>` + shimmer(228, 2, "#ffffff", 296, 80) + palm(36, 214, 0.85, "#244a33"),
    cottage: () => sky(["#9fd0e0", "#e5f0e4", "#fbe7c4"]) + hill(148, 16, 2.5, 1.9, "#a3cca2", "#7fb585") + haze(140, 30, "#ffffff", 0.6) + house(130, 152, 140, 58, "#f5ebd8", "#8c4a2c", true)
      + `<rect y="210" width="${W}" height="50" fill="${lin(["#5d9e6a", "#3a7449"])}"/>` + pine(58, 214, 1.25, "#245a3c") + pine(344, 214, 1.15, "#245a3c"),
    cottage2: () => scenes.cottage().replace(/#8c4a2c/g, "#3e6d8c"),
    treehouse: () => sky(["#f4c08e", "#f8e3c4", "#d9ecdf"]) + `<rect x="186" y="110" width="20" height="150" fill="${lin(["#7d5230", "#4f3018"], 1, 0)}"/><circle cx="196" cy="80" r="72" fill="${rad([["#5fae6f", 0.2], ["#2f7347", 1]], 0.4, 0.35, 0.65)}"/><circle cx="128" cy="110" r="46" fill="${rad([["#68b577", 0], ["#357c4d", 1]])}"/><circle cx="266" cy="108" r="48" fill="${rad([["#68b577", 0], ["#357c4d", 1]])}"/>`
      + house(150, 122, 92, 48, "#c08a52", "#6e3f1f", true) + `<path d="M150 170 L242 170 L250 178 L142 178Z" fill="#8c5a2e"/><path d="M230 178 L262 260" stroke="#8c5a2e" stroke-width="5"/>${[0, 1, 2, 3].map((j) => `<path d="M${236 + j * 6} ${194 + j * 16} h12" stroke="#8c5a2e" stroke-width="3"/>`).join("")}<rect y="236" width="${W}" height="24" fill="${lin(["#3e7f50", "#285c38"])}"/>` + rays(330, 20, "#fff0c8"),
    river: () => sky(["#a8d6e4", "#eaf2e6", "#fbe6c2"]) + hill(128, 14, 2, 2.6, "#a4cca3", "#86b98a") + haze(122, 30, "#ffffff", 0.6) + `<path d="M0 190 Q200 160 400 196 L400 260 L0 260Z" fill="${lin(["#6db4c2", "#2f7f8f"])}"/>` + shimmer(206, 5, "#ffffff", 200, 260)
      + house(232, 122, 108, 48, "#f6eddc", "#6e3d22", true) + palm(60, 190, 0.95, "#244a33"),
    room1: () => room("#efe4d2", "#b98d61", "#6e8f9e", "#cfe6f2"),
    room2: () => room("#e4ede7", "#a77c55", "#2f7a6f", "#d6ece6"),
    room3: () => room("#f1e8dc", "#8c6342", "#8a4f3a", "#e3f0f4"),
    room4: () => room("#e9e3ee", "#6f513a", "#3f3a5e", "#e4eef6"),
    dome: () => sky(["#070d24", "#1b2a5c", "#3b4f86"]) + `<path d="M-20 120 Q200 20 420 60 L420 90 Q200 60 -20 150Z" fill="${lin([["#9fb7ff", 0, 0], ["#c9d6ff", 0.5, 0.18], ["#9fb7ff", 1, 0]], 1, 0)}"/>` + stars(46, 150)
      + hill(190, 14, 2, 1, "#1f3a2c", "#0f2219") + `<circle class="a-glow" cx="200" cy="200" r="120" fill="${rad([["#ffcf7a", 0, 0.45], ["#ffcf7a", 1, 0]])}"/><path d="M110 212 A90 90 0 0 1 290 212Z" fill="${lin([["#e6f0ff", 0, 0.25], ["#ffdf9a", 1, 0.55]])}" stroke="#eaf2ff" stroke-width="2.5"/><path d="M200 122 L200 212 M140 142 Q200 182 260 142 M118 182 Q200 202 282 182" stroke="#eaf2ff" stroke-width="1.5" fill="none" opacity=".55"/><rect x="158" y="192" width="84" height="16" rx="5" fill="#ffe3a6"/><rect y="212" width="${W}" height="48" fill="${lin(["#13281d", "#0a1610"])}"/>`,
    pool: () => sky(["#f3b27f", "#fbdcb6", "#eaf1ea"]) + `<rect x="70" y="80" width="260" height="90" fill="${lin(["#faf4e8", "#e9ddc8"])}"/><rect x="60" y="72" width="280" height="12" fill="#6e4f35"/>`
      + [100, 230].map((x) => `<rect x="${x}" y="104" width="70" height="66" fill="${rad([["#fff1b8", 0], ["#f3b04c", 1]])}"/>`).join("") + `<circle class="a-glow" cx="200" cy="140" r="150" fill="${rad([["#ffd27a", 0, 0.25], ["#ffd27a", 1, 0]])}"/>`
      + `<rect y="170" width="${W}" height="90" fill="${lin(["#efe3cc", "#d7c4a4"])}"/><rect x="60" y="186" width="280" height="58" rx="8" fill="${lin(["#6fe1ef", "#1f9fbf"])}"/>` + shimmer(196, 5, "#ffffff", 200, 220) + palm(30, 190, 0.95, "#244a33") + palm(378, 190, 0.85, "#244a33"),
    road: () => sky(["#f6a96f", "#fcd9a8", "#eef1e2"]) + sun(310, 96, 20, "#fff1c2", "#ff9c4a") + hill(150, 16, 2, 0.5, "#94c194", "#6aa574") + haze(140, 30, "#fff4dc", 0.6)
      + `<path d="M0 198 L400 198 L400 260 L0 260Z" fill="${lin(["#5c5f60", "#3d4041"])}"/><g class="a-road">${[0, 1, 2, 3, 4, 5].map((j) => `<rect x="${j * 80}" y="228" width="44" height="4" rx="2" fill="#f5f5f2"/>`).join("")}</g>` + car(200, 222, 1, "#e8b400"),
    car1: () => studio("#d84a3a", car(200, 206, 1.6, "#d84a3a")),
    car2: () => studio("#f2f2ef", car(200, 206, 1.7, "#e9ebe9")),
    car3: () => studio("#4a5c6a", car(200, 206, 1.85, "#4a5c6a")),
    van: () => studio("#fff", `<g transform="translate(200 206)"><ellipse cx="0" cy="6" rx="136" ry="8" fill="#000" opacity=".16"/><path d="M-120 0 L-120 -86 Q-120 -94 -112 -94 L80 -94 Q96 -94 104 -80 L124 -40 L124 0Z" fill="${lin(["#ffffff", "#e3e5e3"])}" stroke="#a9aba7" stroke-width="1.5"/><path d="M-108 -80 H80 L96 -50 H-108Z" fill="${lin(["#e9f7fb", "#9cc9d6"])}"/><path d="M-70 -80 V-50 M-30 -80 V-50 M10 -80 V-50 M50 -80 V-50" stroke="#f5f5f2" stroke-width="4"/><rect x="-120" y="-30" width="244" height="8" fill="${lin(["#14a3a5", "#0f766e"], 1, 0)}"/><circle cx="-74" cy="0" r="16" fill="#1d1e1e"/><circle cx="-74" cy="0" r="6" fill="#cbcbc7"/><circle cx="74" cy="0" r="16" fill="#1d1e1e"/><circle cx="74" cy="0" r="6" fill="#cbcbc7"/></g>`),
  };

  const labels = {
    hills: "Green hills of Wayanad", tea: "Tea estate slopes", backwater: "Houseboat on the backwaters at sunset", backwater2: "Backwaters", beach: "Cliff beach", island: "Island lagoon", island2: "Island beach",
    snow: "Snow peaks at dawn", falls: "Waterfall in a green gorge", resort: "Hillside resort", cottage: "Cottage in the hills", cottage2: "Lakeside homestay", treehouse: "Tree house in the canopy",
    river: "Riverside villa", room1: "Budget room", room2: "Standard room", room3: "Premium room", room4: "Platinum suite", dome: "Dome stay under the stars", pool: "Villa with a private pool",
    road: "Car on a hill road", car1: "Hatchback", car2: "Sedan", car3: "MUV", van: "Tempo Traveller",
  };

  let uid = 0;
  GT.art = function (kind, label) {
    const fn = scenes[kind] || scenes.hills;
    D = []; k = 0;
    const body = fn();
    const n = ++uid;
    // gradient ids must be unique per instance on the page
    const svg = (`<defs>${D.join("")}</defs>` + body).replace(/id="(a\d+)"/g, `id="$1_${n}"`).replace(/url\(#(a\d+)\)/g, `url(#$1_${n})`);
    const name = label || labels[kind] || "Illustration";
    return `<svg class="art" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${name} (illustration)">${svg}</svg>`;
  };
})();
