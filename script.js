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

/* ===== Hero pipeline boards (illustration only): a GoHighLevel pipeline, then a call nurturing pipeline, sliding back and forth ===== */
(function () {
  const HEAD = 44, CARD_H = 58, GAP = 10, PAD = 7, MAX = 4, DONE = 3;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function makeBoard(slide, tags, opts) {
    const COLS = opts.cols;
    const cols = Array.from({ length: COLS }, () => []);
    const ORDER = Array.from({ length: COLS - 2 }, (_, i) => COLS - 3 - i);   // columns that can pass a card on, front-most first
    const FATE = ["won", "lost", "won", "won", "lost", "won"], DROP = [0, 1, 0, 0, 2, 0];   // some leads are not interested and end in Lost
    let seq = 0, done = 0, spawning = true, timer = null, step = 0, onDone = null;
    const total = () => cols.reduce((n, l) => n + l.length, 0);

    function place() {
      const w = slide.clientWidth / COLS;
      cols.forEach((list, ci) => list.forEach((card, ri) => {
        card.style.width = (w - PAD * 2) + "px";
        card.style.transform = "translate(" + (ci * w + PAD) + "px," + (HEAD + PAD + ri * (CARD_H + GAP)) + "px)";
        card.classList.toggle("calling", !!opts.callingCol && ci === opts.callingCol && !card.classList.contains("won") && !card.classList.contains("lost"));
      }));
    }
    function spawn(ci) {
      if (cols[ci].length >= MAX) return null;
      const el = document.createElement("div");
      el.className = "pcard new";
      el.fate = FATE[seq % FATE.length]; el.drop = DROP[seq % DROP.length];
      el.innerHTML = "<i></i><i></i><small>" + tags[seq++ % tags.length] + "</small>";
      slide.appendChild(el);
      cols[ci].push(el);
      place();
      requestAnimationFrame(() => requestAnimationFrame(() => el.classList.remove("new")));
      return el;
    }
    function move(from) {
      const card = cols[from][0];
      if (!card) return false;
      const to = card.fate === "lost" && from === card.drop ? COLS - 1 : from + 1;   // lost leads jump to the last column
      if (cols[to].length >= MAX) return false;
      cols[from].shift();
      cols[to].push(card);
      if (to >= COLS - 2) {
        done++;
        card.classList.add(to === COLS - 1 ? "lost" : "won");
        setTimeout(() => {
          card.classList.add("gone");
          setTimeout(() => {
            const i = cols[to].indexOf(card);
            if (i > -1) cols[to].splice(i, 1);
            card.remove();
            place();
          }, 700);
        }, to === COLS - 1 ? 1800 : 2400);
      }
      place();
      return true;
    }
    function reset() {
      clearInterval(timer);
      cols.forEach(l => { l.forEach(c => c.remove()); l.length = 0; });
      done = 0; spawning = true; step = 0;
      [0, 0, 0, 1, 1, 2].forEach(spawn);
    }
    function tick() {
      if (document.hidden) return;
      if (done >= DONE) spawning = false;
      if (spawning) {
        move(ORDER[step++ % ORDER.length]);
        if (cols[0].length < 3) spawn(0);
      } else {                                   // drain: push the front-most cards through until the board is empty
        for (const from of ORDER) if (move(from)) break;
        if (total() === 0) { clearInterval(timer); if (onDone) setTimeout(onDone, 500); }
      }
    }
    return {
      place, reset,
      start(done) { onDone = done; timer = setInterval(tick, 1500); }
    };
  }

  const slides = document.getElementById("slides");
  const note = document.getElementById("boardNote");
  const A = makeBoard(document.getElementById("slideA"),
    ["Web form", "Missed call", "Site chat", "Ad lead", "Referral", "QR scan"], { cols: 5 });
  const B = makeBoard(document.getElementById("slideB"),
    ["Quote", "Old lead", "Cold lead", "Callback", "Referral", "Warm"], { cols: 6, callingCol: 1 });
  const TEXT = ["Illustration of a GoHighLevel pipeline.", "Illustration of a call nurturing pipeline."];

  function setNote(i) {
    note.style.opacity = 0;
    setTimeout(() => { note.textContent = TEXT[i]; note.style.opacity = 1; }, 450);
  }
  function show(i) {                       // slide to board i (0 = pipeline, 1 = call nurturing), restart it, then wait for it to finish
    const b = i ? B : A;
    b.reset();
    slides.classList.toggle("two", !!i);
    setNote(i);
    setTimeout(() => { b.place(); b.start(() => show(1 - i)); }, 1100);
  }

  A.reset(); B.reset();
  addEventListener("resize", () => { A.place(); B.place(); });
  if (reduce) return;
  A.start(() => show(1));
})();

/* ===== Red curtain: the folds slide and swell as you scroll, and sway gently when you stop ===== */
(function () {
  const el = document.getElementById("curtain");
  if (!el) return;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let cur = scrollY, t0 = performance.now();
  function set(y, t) {
    const sway = reduce ? 0 : Math.sin(t / 2600) * 16;
    el.style.setProperty("--sx", (-y * 0.45 + sway) + "px");
    el.style.setProperty("--sx2", (y * 0.28 - sway * 0.6) + "px");
    el.style.setProperty("--sw", (1 + 0.16 * Math.sin(y / 380)).toFixed(4));
    el.style.setProperty("--scrim", Math.min(0.82, 0.08 + (y / (innerHeight * 1.2)) * 0.74).toFixed(3));   // curtain fades back so text stays easy to read
  }
  function loop(now) {
    if (!document.hidden) { cur += (scrollY - cur) * 0.09; set(cur, now - t0); }
    if (!reduce) requestAnimationFrame(loop);
  }
  set(scrollY, 0);
  if (!reduce) requestAnimationFrame(loop);
  else addEventListener("scroll", () => set(scrollY, 0), { passive: true });
})();

/* ===== Moving background: glowing red and gold dots joined by faint lines, slowly zooming toward you in a loop ===== */
(function () {
  const c = document.getElementById("bg");
  const x = c.getContext("2d");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const SPEED = 0.045;                 // zoom speed (bigger = faster)
  const LINK = 150;                    // lines join dots closer than this (pixels)
  const RGB = ["224,30,38", "255,72,72", "150,12,20", "212,175,55"];   // red, bright red, dark red, gold
  let W, H, F, pts = [], t0 = 0;
  const rand = (a, b) => a + Math.random() * (b - a);
  const smooth = (a, b, v) => { v = Math.min(1, Math.max(0, (v - a) / (b - a))); return v * v * (3 - 2 * v); };

  function glow(rgb) {                 // soft glowing ball, drawn once and reused
    const s = document.createElement("canvas"); s.width = s.height = 64;
    const g = s.getContext("2d"), r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    r.addColorStop(0, "rgba(" + rgb + ",1)"); r.addColorStop(0.18, "rgba(" + rgb + ",.8)");
    r.addColorStop(0.45, "rgba(" + rgb + ",.22)"); r.addColorStop(1, "rgba(" + rgb + ",0)");
    g.fillStyle = r; g.fillRect(0, 0, 64, 64); return s;
  }
  const sprites = RGB.map(glow);

  function dot(initial) {
    return { x: rand(-1, 1) * W / (2 * F), y: rand(-1, 1) * H / (2 * F),
      z: initial ? rand(0.08, 1) : rand(0.95, 1.05), c: (() => { const q = Math.random(); return q < 0.28 ? 0 : q < 0.55 ? 1 : q < 0.78 ? 2 : 3; })(),
      r: rand(1, 2.6), ph: rand(0, 6.28) };
  }
  function size() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight; F = Math.max(W, H) * 0.5;
    c.width = W * dpr; c.height = H * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(Math.min(80, W * H / 16000));
    pts = []; for (let i = 0; i < n; i++) pts.push(dot(true));
  }
  function draw(t) {
    x.clearRect(0, 0, W, H);
    const P = pts.map(p => {
      const k = F / p.z, fade = smooth(1.05, 0.9, p.z) * smooth(0.08, 0.3, p.z);   // fade in far away, fade out as it passes you
      return { sx: W / 2 + p.x * k, sy: H / 2 + p.y * k, a: fade, p, k };
    });
    x.lineWidth = 1;
    for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) {
      const a = P[i], b = P[j], dx = a.sx - b.sx, dy = a.sy - b.sy, d = Math.sqrt(dx * dx + dy * dy);
      if (d < LINK) {
        x.strokeStyle = "rgba(" + RGB[a.p.c] + "," + (0.16 * (1 - d / LINK) * Math.min(a.a, b.a)).toFixed(3) + ")";
        x.beginPath(); x.moveTo(a.sx, a.sy); x.lineTo(b.sx, b.sy); x.stroke();
      }
    }
    x.globalCompositeOperation = "lighter";
    P.forEach(o => {
      if (o.a <= 0.01) return;
      const pulse = 0.85 + 0.15 * Math.sin(t * 0.002 + o.p.ph);
      const g = o.p.r * (0.9 + (1 / o.p.z - 1) * 0.5) * 4.2;     // closer = bigger
      x.globalAlpha = Math.min(1, o.a * pulse * 0.95);
      x.drawImage(sprites[o.p.c], o.sx - g, o.sy - g, g * 2, g * 2);
    });
    x.globalAlpha = 1; x.globalCompositeOperation = "source-over";
  }
  function step(dt) {
    pts.forEach((p, i) => {
      p.z -= SPEED * dt;
      const k = F / p.z, sx = W / 2 + p.x * k, sy = H / 2 + p.y * k;
      if (p.z < 0.08 || sx < -30 || sx > W + 30 || sy < -30 || sy > H + 30) pts[i] = dot(false);   // loop: reborn far away
    });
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

  const C = 2 * Math.PI * 180, DURATION = 2800;
  const arc = document.getElementById("arc"), head = document.getElementById("head");
  const count = document.getElementById("count");
  const lwText = document.getElementById("lwtext"), lwLine = document.getElementById("lwline");

  const digits = n => Array.from({ length: n }, (_, i) => "<i>" + i + "</i>").join("");
  count.innerHTML =
    '<span class="col" id="d2"><span class="strip"><i>&nbsp;</i><i>1</i></span></span>' +
    '<span class="col" id="d1"><span class="strip">' + digits(10) + "</span></span>" +
    '<span class="col" id="d0"><span class="strip">' + digits(10) + "</span></span>" +
    '<span class="pct">%</span>';
  if (lwText) lwText.innerHTML = [..."STEVOLUTION"].map(ch => "<b>" + ch + "</b>").join("");
  const lwLetters = lwText ? [...lwText.children] : [];
  const col = id => document.getElementById(id);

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
    if (lwLetters.length) lwLetters.forEach((e, i) => e.classList.toggle("on", p >= ((i + 1) / lwLetters.length) * 100 - 4));   // letters light up one by one
    if (lwLine) lwLine.style.transform = "scaleX(" + (p / 100) + ")";
  }

  const ease = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  function run() {
    root.classList.add("intro-on");
    clearTimeout(run.safe);
    run.safe = setTimeout(() => { el.classList.add("out", "done"); root.classList.remove("intro-on"); }, 10000);   // safety net: after 10 s the page always opens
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
