/* ===== CONFIG: edit this block only =====
   Leave a value empty ("") and that button stays hidden.
   Set preview to false before the site goes public. */
const CONFIG = {
  preview: false,
  intro: true,      // the 0 to 100 percent opening screen
  booking: "https://calendar.app.google/3bcR7YiDv8os7q456",
  email: "evets.marinas13@gmail.com",
  whatsapp: "639662969691",   // digits with country code, for example 639171234567
  onlinejobs: "",
  linkedin: "",
  cv: ""
};

/* ===== Preview bar and contact links ===== */
(function () {
  document.documentElement.classList.toggle("is-preview", CONFIG.preview);
  document.getElementById("previewBar").hidden = !CONFIG.preview;

  const ICON = {
    calendar: '<path fill="currentColor" d="M17 12h-5v5h5v-5zM16 1v2H8V1H6v2H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V5a2 2 0 00-2-2h-1V1h-2zm3 18H5V8h14v11z"/>',
    mail: '<path fill="currentColor" d="M20 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2zm0 4.2l-8 5-8-5V6l8 5 8-5v2.2z"/>',
    whatsapp: '<path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" d="M12 3a9 9 0 00-7.8 13.5L3 21l4.6-1.2A9 9 0 1012 3z"/><path fill="currentColor" transform="translate(6.6 6.6) scale(.45)" d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1.02l-2.2 2.2z"/>'
  };
  // [key, label, link, icon, text shown on the button]
  const digits = v => String(v).replace(/\D/g, "");
  const defs = [
    ["booking", "Book a call", v => v, "calendar", () => "Book a call"],
    ["email", "Email", v => "mailto:" + v, "mail", v => v],
    ["whatsapp", "WhatsApp", v => "https://wa.me/" + digits(v), "whatsapp", v => "+" + digits(v)],
    ["onlinejobs", "OnlineJobs.PH profile", v => v, null, () => "OnlineJobs.PH profile"],
    ["linkedin", "LinkedIn", v => v, null, () => "LinkedIn"],
    ["cv", "Read my CV", v => v, null, () => "Read my CV"]
  ];
  const box = document.getElementById("links");
  const missing = [];
  let n = 0;
  defs.forEach(([key, label, href, icon, text]) => {
    if (!CONFIG[key]) { if (key === "email" || key === "whatsapp") missing.push(label); return; }
    const a = document.createElement("a");
    a.className = "btn" + (n === 0 ? " primary" : "");
    a.href = href(CONFIG[key]);
    a.setAttribute("aria-label", label + ": " + text(CONFIG[key]));
    if (icon) a.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICON[icon] + "</svg>";
    a.appendChild(document.createTextNode(text(CONFIG[key])));
    if (key !== "email") { a.target = "_blank"; a.rel = "noopener"; }
    box.appendChild(a);
    n++;
  });
  const todo = document.getElementById("linksTodo");
  if (missing.length) todo.textContent = "Add your " + missing.join(" and ") + " in the CONFIG block at the top of script.js. Empty ones stay hidden.";
  else todo.remove();
})();

/* ===== Screenshot boxes =====
   If the file exists in images/, it shows. If not, the dashed box stays.
   In a preview you can also click a box and pick a file to see how it will look. */
(function () {
  const picker = document.getElementById("picker");
  const lb = document.createElement("div");
  lb.className = "lightbox"; lb.hidden = true;
  lb.innerHTML = '<img alt=""><button type="button" class="btn">Close</button>';
  document.body.appendChild(lb);
  const closeLarge = () => { lb.hidden = true; };
  function showLarge(src, alt) {
    lb.querySelector("img").src = src; lb.querySelector("img").alt = alt;
    lb.hidden = false; lb.querySelector("button").focus();
  }
  lb.addEventListener("click", closeLarge);
  addEventListener("keydown", e => { if (e.key === "Escape") closeLarge(); });
  let target = null;

  document.querySelectorAll(".shot").forEach(fig => {
    const src = fig.dataset.src;
    fig.tabIndex = 0;
    fig.setAttribute("role", "button");
    fig.innerHTML =
      "<b>" + fig.dataset.label + "</b>" +
      "<span>" + fig.dataset.hint + "</span>" +
      "<code>" + src + "</code>";
    const img = new Image();
    img.alt = fig.dataset.label;
    img.addEventListener("load", () => {
      fig.classList.add("has-img");
      fig.style.aspectRatio = img.naturalWidth + " / " + img.naturalHeight;
    });
    fig.appendChild(img);
    img.src = src;

    const open = () => {
      if (fig.classList.contains("has-img") && !fig.classList.contains("local")) { showLarge(img.src, img.alt); return; }
      target = fig; picker.click();
    };
    fig.addEventListener("click", open);
    fig.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
  });

  picker.addEventListener("change", () => {
    const f = picker.files[0];
    if (!f || !target) return;
    const img = target.querySelector("img");
    img.src = URL.createObjectURL(f);
    target.classList.add("has-img", "local");
    picker.value = "";
  });
})();

/* ===== Timeline: the line fills as you scroll ===== */
(function () {
  const tl = document.getElementById("timeline");
  const items = [...tl.children];
  function update() {
    const r = tl.getBoundingClientRect();
    const mid = window.innerHeight * 0.6;
    const p = Math.min(1, Math.max(0, (mid - r.top) / r.height));
    tl.style.setProperty("--p", p.toFixed(3));
    items.forEach(li => li.classList.toggle("lit", li.getBoundingClientRect().top < mid));
  }
  addEventListener("scroll", update, { passive: true });
  addEventListener("resize", update);
  update();
})();

/* ===== Hero pipeline board (illustration only) ===== */
(function () {
  const board = document.getElementById("board");
  const COLS = 4, HEAD = 44, CARD_H = 58, GAP = 10, PAD = 7, MAX = 4;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const tags = ["Web form", "Missed call", "Site chat", "Ad lead", "Referral", "QR scan"];
  const cols = [[], [], [], []];
  let seq = 0;

  function place(c) {
    const w = board.clientWidth / COLS;
    cols.forEach((list, ci) => list.forEach((card, ri) => {
      card.style.width = (w - PAD * 2) + "px";
      card.style.transform = "translate(" + (ci * w + PAD) + "px," + (HEAD + PAD + ri * (CARD_H + GAP)) + "px)";
    }));
  }

  function spawn(ci) {
    if (cols[ci].length >= MAX) return null;
    const el = document.createElement("div");
    el.className = "pcard new";
    el.innerHTML = "<i></i><i></i><small>" + tags[seq++ % tags.length] + "</small>";
    board.appendChild(el);
    cols[ci].push(el);
    place();
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.remove("new")));
    return el;
  }

  function move(from) {
    const card = cols[from][0];
    if (!card || cols[from + 1].length >= MAX) return false;
    cols[from].shift();
    cols[from + 1].push(card);
    if (from + 1 === COLS - 1) {
      card.classList.add("won");
      setTimeout(() => {
        card.classList.add("gone");
        setTimeout(() => {
          const i = cols[COLS - 1].indexOf(card);
          if (i > -1) cols[COLS - 1].splice(i, 1);
          card.remove();
          place();
        }, 700);
      }, 2400);
    }
    place();
    return true;
  }

  // start with a few cards already in the pipeline
  [0, 0, 0, 1, 1, 2].forEach(spawn);
  addEventListener("resize", place);
  if (reduce) return;

  let step = 0;
  setInterval(() => {
    if (document.hidden) return;
    const order = [2, 1, 0];
    const pick = order[step % 3];
    step++;
    move(pick);
    if (cols[0].length < 3) spawn(0);
  }, 1500);
})();

/* ===== Moving background: flying through space. Glowing stars rush toward you, galaxies and nebulas drift past, and it loops forever ===== */
(function () {
  const c = document.getElementById("bg");
  const x = c.getContext("2d");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const SPEED = 0.13;                       // how fast the ship flies (bigger = faster)
  const COLORS = [                          // star colors: mostly white and pale blue, a few brand colors
    ["255,255,255", 0.50], ["170,210,255", 0.18], ["212,175,55", 0.12],
    ["170,120,255", 0.10], ["224,30,38", 0.10]
  ];
  let W, H, F, stars = [], gals = [], nebs = [], t0 = 0;

  const rand = (a, b) => a + Math.random() * (b - a);
  const smooth = (a, b, v) => { v = Math.min(1, Math.max(0, (v - a) / (b - a))); return v * v * (3 - 2 * v); };

  /* ---- sprites drawn once, then stamped many times ---- */
  function glow(rgb) {
    const s = document.createElement("canvas"); s.width = s.height = 64;
    const g = s.getContext("2d"), r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(0.12, "rgba(" + rgb + ",.95)");
    r.addColorStop(0.35, "rgba(" + rgb + ",.28)"); r.addColorStop(1, "rgba(" + rgb + ",0)");
    g.fillStyle = r; g.fillRect(0, 0, 64, 64); return s;
  }
  function galaxy(core, arm) {
    const S = 256, s = document.createElement("canvas"); s.width = s.height = S;
    const g = s.getContext("2d"); g.translate(S / 2, S / 2); g.globalCompositeOperation = "lighter";
    const halo = g.createRadialGradient(0, 0, 0, 0, 0, S / 2);
    halo.addColorStop(0, "rgba(" + core + ",.55)"); halo.addColorStop(0.18, "rgba(" + arm + ",.18)"); halo.addColorStop(1, "rgba(" + arm + ",0)");
    g.fillStyle = halo; g.fillRect(-S / 2, -S / 2, S, S);
    for (let i = 0; i < 1800; i++) {
      const arms = i % 2, d = Math.pow(Math.random(), 0.65), a = d * 9 + arms * Math.PI;
      const j = (1 - d * 0.6) * 0.5, px = Math.cos(a) * d * 118 + (Math.random() - 0.5) * 20 * j * 3, py = Math.sin(a) * d * 118 + (Math.random() - 0.5) * 20 * j * 3;
      g.fillStyle = "rgba(" + (d < 0.3 ? core : arm) + "," + (0.25 + Math.random() * 0.6).toFixed(2) + ")";
      g.fillRect(px, py, 1.4, 1.4);
    }
    return s;
  }
  function nebula(rgb) {
    const s = document.createElement("canvas"); s.width = s.height = 128;
    const g = s.getContext("2d"), r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    r.addColorStop(0, "rgba(" + rgb + ",.5)"); r.addColorStop(0.5, "rgba(" + rgb + ",.16)"); r.addColorStop(1, "rgba(" + rgb + ",0)");
    g.fillStyle = r; g.fillRect(0, 0, 128, 128); return s;
  }
  const glows = COLORS.map(k => glow(k[0]));
  const galSprites = [galaxy("255,226,160", "120,150,255"), galaxy("255,200,200", "170,110,255"), galaxy("255,240,200", "90,190,255")];
  const nebSprites = [nebula("150,90,255"), nebula("224,30,38"), nebula("80,160,255")];

  function pickColor() {
    let r = Math.random();
    for (let i = 0; i < COLORS.length; i++) { r -= COLORS[i][1]; if (r <= 0) return i; }
    return 0;
  }
  const spanX = () => W / (2 * F), spanY = () => H / (2 * F);

  function star(initial) {
    return { x: rand(-1, 1) * spanX(), y: rand(-1, 1) * spanY(), z: initial ? rand(0.03, 1) : rand(0.92, 1),
      col: pickColor(), size: rand(0.7, 1.5), ph: rand(0, 6.28), tw: rand(0.6, 1.8) };
  }
  function body(initial, list) {                       // a galaxy or a nebula, placed off to the side so it sweeps past
    const ang = rand(0, 6.28), dist = rand(0.22, 0.85);
    return { x: Math.cos(ang) * dist * spanX() * 1.1, y: Math.sin(ang) * dist * spanY() * 1.1,
      z: initial ? rand(0.25, 1) : rand(0.9, 1.15), spr: Math.floor(Math.random() * 3),
      rot: rand(0, 6.28), spin: rand(-0.06, 0.06), tilt: rand(0.38, 0.8), R: rand(0.05, 0.085) };
  }
  function size() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight; F = Math.max(W, H) * 0.5;
    c.width = W * dpr; c.height = H * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(Math.min(520, Math.max(140, W * H / 3500)));
    stars = []; for (let i = 0; i < n; i++) stars.push(star(true));
    gals = []; for (let i = 0; i < 4; i++) gals.push(body(true));
    nebs = []; for (let i = 0; i < 3; i++) nebs.push(body(true));
  }

  function draw(t) {
    const sway = reduce ? 0 : Math.sin(t * 0.00012) * W * 0.02, cx = W / 2 + sway, cy = H / 2 + (reduce ? 0 : Math.cos(t * 0.0001) * H * 0.015);
    x.globalCompositeOperation = "source-over"; x.clearRect(0, 0, W, H);
    x.globalCompositeOperation = "lighter";

    nebs.forEach(n => {                                  // soft colored clouds
      const s = n.R * 7 * F / n.z, a = 0.2 * smooth(1.1, 0.8, n.z) * smooth(0.12, 0.45, n.z);
      if (a <= 0.005) return;
      x.globalAlpha = a; x.drawImage(nebSprites[n.spr], cx + n.x * F / n.z - s / 2, cy + n.y * F / n.z - s / 2, s, s);
    });
    gals.forEach(g => {                                  // spinning spiral galaxies
      const s = g.R * 2 * F / g.z, a = 0.7 * smooth(1.1, 0.75, g.z) * smooth(0.06, 0.28, g.z);
      if (a <= 0.005) return;
      x.save(); x.globalAlpha = a; x.translate(cx + g.x * F / g.z, cy + g.y * F / g.z);
      x.rotate(g.rot); x.scale(1, g.tilt); x.drawImage(galSprites[g.spr], -s / 2, -s / 2, s, s); x.restore();
    });
    stars.forEach(p => {                                 // glowing stars with short speed streaks up close
      const k = F / p.z, sx = cx + p.x * k, sy = cy + p.y * k;
      const near = 1 - p.z, tw = 0.82 + 0.18 * Math.sin(t * 0.001 * p.tw + p.ph);
      const a = Math.min(1, near * 1.5 + 0.12) * smooth(1, 0.86, p.z) * tw;
      const d = (0.5 + near * 5.5) * p.size * (reduce ? 1 : 1);
      x.globalAlpha = a;
      if (p.z < 0.4 && !reduce) {
        const k2 = F / (p.z + SPEED * 0.07);
        x.strokeStyle = "rgba(" + COLORS[p.col][0] + ",.55)"; x.lineWidth = Math.max(0.6, d * 0.22); x.lineCap = "round";
        x.beginPath(); x.moveTo(cx + p.x * k2, cy + p.y * k2); x.lineTo(sx, sy); x.stroke();
      }
      const g = d * 3.2; x.drawImage(glows[p.col], sx - g, sy - g, g * 2, g * 2);
    });
    x.globalAlpha = 1; x.globalCompositeOperation = "source-over";
  }
  function step(dt) {
    const v = SPEED * dt;
    stars.forEach((p, i) => { p.z -= v; const k = F / p.z, sx = W / 2 + p.x * k, sy = H / 2 + p.y * k;
      if (p.z < 0.02 || sx < -40 || sx > W + 40 || sy < -40 || sy > H + 40) stars[i] = star(false); });
    gals.forEach((g, i) => { g.z -= v * 0.85; g.rot += g.spin * dt; if (g.z < 0.05) gals[i] = body(false); });
    nebs.forEach((n, i) => { n.z -= v * 0.7; if (n.z < 0.1) nebs[i] = body(false); });
  }
  function loop(now) {
    const dt = Math.min(0.05, (now - t0) / 1000 || 0); t0 = now;
    if (!document.hidden) { step(dt); draw(now); }
    requestAnimationFrame(loop);
  }
  size();
  addEventListener("resize", () => { size(); if (reduce) draw(0); });
  if (reduce) draw(0); else requestAnimationFrame(now => { t0 = now; loop(now); });
})();


/* ===== Opening screen: a counter rolls 0 to 100, then the page opens ===== */
(function () {
  const root = document.documentElement;
  const el = document.getElementById("intro");
  if (!CONFIG.intro) root.classList.remove("intro-on");
  if (!el) return;

  const C = 2 * Math.PI * 180, DURATION = 2800, TICKS = 24;
  const arc = document.getElementById("arc"), head = document.getElementById("head");
  const count = document.getElementById("count"), ticks = document.getElementById("ticks");

  const digits = n => Array.from({ length: n }, (_, i) => "<i>" + i + "</i>").join("");
  count.innerHTML =
    '<span class="col" id="d2"><span class="strip"><i>&nbsp;</i><i>1</i></span></span>' +
    '<span class="col" id="d1"><span class="strip">' + digits(10) + "</span></span>" +
    '<span class="col" id="d0"><span class="strip">' + digits(10) + "</span></span>" +
    '<span class="pct">%</span>';
  ticks.innerHTML = "<i></i>".repeat(TICKS);
  const col = id => document.getElementById(id);
  const tickEls = [...ticks.children];

  function paint(p) {
    arc.style.strokeDashoffset = C * (1 - p / 100);
    const a = (p / 100) * 2 * Math.PI;
    head.setAttribute("cx", (200 + 180 * Math.cos(a)).toFixed(2));
    head.setAttribute("cy", (200 + 180 * Math.sin(a)).toFixed(2));
    const h = p >= 100 ? 1 : 0, t = Math.floor(p / 10) % 10, o = p % 10;
    col("d2").classList.toggle("off", h === 0);
    col("d1").classList.toggle("off", p < 10);
    col("d2").firstChild.style.transform = "translateY(" + (-h) + "em)";
    col("d1").firstChild.style.transform = "translateY(" + (-t) + "em)";
    col("d0").firstChild.style.transform = "translateY(" + (-o) + "em)";
    const lit = Math.round((p / 100) * TICKS);
    tickEls.forEach((e, i) => e.classList.toggle("on", i < lit));
  }

  const ease = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  function run() {
    root.classList.add("intro-on");
    el.classList.remove("out", "done");
    paint(0);
    let loaded = document.readyState === "complete";
    if (!loaded) addEventListener("load", () => { loaded = true; }, { once: true });
    const start = performance.now();
    (function frame(now) {
      const t = Math.min(1, (now - start) / DURATION);
      let p = Math.floor(ease(t) * 100);
      if (!loaded && now - start < 7000) p = Math.min(p, 99);
      paint(p);
      if (p < 100) { requestAnimationFrame(frame); return; }
      setTimeout(() => {
        el.classList.add("out");
        setTimeout(() => {
          el.classList.add("done");
          setTimeout(() => root.classList.remove("intro-on"), 1000);
        }, 380);
      }, 350);
    })(performance.now());
  }

  if (root.classList.contains("intro-on")) run();
  const replay = document.getElementById("replay");
  if (replay) replay.addEventListener("click", () => { scrollTo(0, 0); run(); });
})();


/* ===== Sticky menu: keep it under the preview bar and mark the section being read ===== */
(function () {
  const root = document.documentElement;
  const bar = document.querySelector(".preview-bar");
  const setBar = () => root.style.setProperty("--pb", (bar && !bar.hidden ? bar.offsetHeight : 0) + "px");
  setBar(); addEventListener("resize", setBar);
  const links = [...document.querySelectorAll(".nav nav a[href^='#']")];
  const map = new Map(links.map(a => [a.getAttribute("href").slice(1), a]));
  if (!("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    links.forEach(a => a.classList.remove("on"));
    const a = map.get(e.target.id); if (a) a.classList.add("on");
  }), { rootMargin: "-40% 0px -55% 0px" });
  map.forEach((_, id) => { const el = document.getElementById(id); if (el) io.observe(el); });
})();
