// Nati's Whole Foods: things every page shares. London time, the live "open now" line,
// today's row in the hours, and the pomegranate seeds that drift through the story.
(() => {
  const DAYS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
  const london = () => {
    const parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/London", year: "numeric", month: "2-digit", day: "2-digit",
      weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
    }).formatToParts(new Date());
    const get = (t) => parts.find((p) => p.type === t).value;
    return {
      iso: `${get("year")}-${get("month")}-${get("day")}`,
      weekday: get("weekday").toLowerCase().slice(0, 3),
      day: DAYS.indexOf(get("weekday").toLowerCase().slice(0, 3)),
      minutes: Number(get("hour")) * 60 + Number(get("minute")),
    };
  };
  const mins = (hm) => { const [h, m] = hm.split(":").map(Number); return h * 60 + m; };
  const say = (hm) => {
    const [h, m] = hm.split(":").map(Number);
    const h12 = h % 12 || 12, ap = h % 24 >= 12 ? "pm" : "am";
    return m ? `${h12}:${String(m).padStart(2, "0")}${ap}` : `${h12}${ap}`;
  };
  // Opening hours, shared with the shop's collection times. Keep in step with the hours tables and JSON-LD.
  const HOURS = { mon: ["07:30", "19:00"], tue: ["07:30", "19:00"], wed: ["07:30", "19:00"], thu: ["07:30", "19:00"], fri: ["07:30", "19:00"], sat: ["08:00", "17:00"], sun: ["08:00", "17:00"] };
  window.NATI = { DAYS, HOURS, london, mins, say };

  // Arrival: pages load faded down to paper (html.arrive, set in the head) and fade up once the
  // opening photograph is ready, so it never pops in half-drawn. The classes go once it's done.
  const root = document.documentElement;
  if (root.classList.contains("arrive")) {
    let started = false;
    const start = () => {
      if (started) return;
      started = true;
      root.classList.add("in");
      setTimeout(() => root.classList.remove("arrive", "in"), 3200);
    };
    const hero = document.querySelector(".hero-nati img, .page-head .cut img");
    if (hero && !hero.complete) {
      hero.addEventListener("load", () => requestAnimationFrame(start), { once: true });
      hero.addEventListener("error", start, { once: true });
      setTimeout(start, 1400);
    } else {
      requestAnimationFrame(() => requestAnimationFrame(start));
    }
  }

  const now = london();
  for (const row of document.querySelectorAll(`tr[data-day="${now.weekday}"]`)) {
    row.classList.add("today");
    row.setAttribute("aria-current", "date");
  }
  for (const el of document.querySelectorAll("[data-year]")) el.textContent = now.iso.slice(0, 4);

  const status = document.querySelector("[data-status]");
  if (status) {
    const [o, c] = HOURS[now.weekday];
    let text, open = false;
    if (now.minutes < mins(o)) text = `Opens today at ${say(o)}.`;
    else if (now.minutes < mins(c)) { text = `Open now, until ${say(c)}.`; open = true; }
    else text = `Closed now. Opens tomorrow at ${say(HOURS[DAYS[(now.day + 1) % 7]][0])}.`;
    status.querySelector("[data-status-text]").textContent = text;
    status.classList.toggle("open", open);
  }

  // Things that stick below the top bar need its height.
  const bar = document.querySelector(".top");
  const barHeight = () => bar && document.documentElement.style.setProperty("--topbar", `${bar.offsetHeight}px`);
  barHeight();
  window.addEventListener("resize", barHeight);

  // On a phone each bay's words sit on a counter with the photograph standing on top of it, so the
  // photograph needs to know how tall the words came out.
  const bays = document.querySelectorAll(".bay");
  const floors = () => { for (const b of bays) b.style.setProperty("--floor", `${b.querySelector(".words").offsetHeight}px`); };
  if (bays.length) { floors(); window.addEventListener("resize", floors); window.addEventListener("load", floors); if (document.fonts) document.fonts.ready.then(floors); }

  // Inner pages: the top bar takes a backing once you scroll.
  if (document.body.classList.contains("inner")) {
    const top = document.querySelector(".top");
    const onScroll = () => top && top.classList.toggle("scrolled", window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // The menu's tabs, on a phone: mark the section being read, and keep its tab in view.
  const menuTabs = document.querySelector(".tabs");
  if (menuTabs && "IntersectionObserver" in window) {
    const links = [...menuTabs.querySelectorAll("a")];
    const seen = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        for (const a of links) {
          const on = a.hash === `#${e.target.id}`;
          if (on) { a.setAttribute("aria-current", "true"); menuTabs.scrollTo({ left: a.offsetLeft - (menuTabs.clientWidth - a.offsetWidth) / 2, behavior: "smooth" }); } else a.removeAttribute("aria-current");
        }
      }
    }, { rootMargin: "-32% 0px -62% 0px" });
    for (const a of links) { const sec = document.querySelector(a.hash); if (sec) seen.observe(sec); }
  }

  // ---------- Pomegranate seeds ----------
  // A few ruby seeds drift down through the story, quicker while you scroll. They're the
  // seeds in Nati's pomegranate, the way Sakura's petals drift through its garden.
  const canvas = document.querySelector("canvas.seeds");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (canvas && !reduce) {
    const ctx = canvas.getContext("2d");
    // ruby seeds on light walls; on the raspberry, teal and black ones they need paler company
    const COLOURS = { light: ["#b5455a", "#c2364f", "#9e2b40", "#d77486"], dark: ["#7c1730", "#f0b9c4", "#6b1128", "#e59aa8"] };
    let W = 0, H = 0, dpr = 1, seeds = [], boost = 0, lastY = window.scrollY, running = true;
    const make = (anywhere) => ({
      x: Math.random() * W,
      y: anywhere ? Math.random() * H : -20 - Math.random() * H * 0.3,
      r: 2.2 + Math.random() * 2.8,
      vx: -0.15 + Math.random() * 0.3,
      vy: 0.25 + Math.random() * 0.45,
      a: Math.random() * Math.PI,
      va: -0.01 + Math.random() * 0.02,
      sway: Math.random() * Math.PI * 2,
      c: Math.floor(Math.random() * 4),
      o: 0.45 + Math.random() * 0.4,
    });
    const resize = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      W = window.innerWidth; H = window.innerHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(28, Math.max(12, (W * H) / 52000)));
      seeds = Array.from({ length: n }, () => make(true));
    };
    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", () => {
      const y = window.scrollY;
      boost = Math.min(9, boost + Math.abs(y - lastY) * 0.02);
      lastY = y;
    }, { passive: true });
    document.addEventListener("visibilitychange", () => { running = !document.hidden; if (running) requestAnimationFrame(tick); });
    let t = 0;
    function tick() {
      if (!running) return;
      t += 1;
      boost *= 0.94;
      ctx.clearRect(0, 0, W, H);
      const tones = COLOURS[root.dataset.ground] || COLOURS.light;
      for (const s of seeds) {
        s.sway += 0.012;
        s.x += s.vx + Math.sin(s.sway) * 0.25 - boost * 0.05;
        s.y += s.vy * (1 + boost * 0.35);
        s.a += s.va * (1 + boost * 0.3);
        if (s.y > H + 20 || s.x < -30 || s.x > W + 30) Object.assign(s, make(false), { x: Math.random() * (W + 60) });
        ctx.save();
        ctx.translate(s.x, s.y);
        ctx.rotate(s.a);
        ctx.globalAlpha = s.o;
        // a seed: a small, slightly pointed drop with a highlight
        ctx.beginPath();
        ctx.moveTo(0, -s.r * 1.35);
        ctx.bezierCurveTo(s.r, -s.r * 0.6, s.r * 0.95, s.r * 0.9, 0, s.r * 1.1);
        ctx.bezierCurveTo(-s.r * 0.95, s.r * 0.9, -s.r, -s.r * 0.6, 0, -s.r * 1.35);
        ctx.fillStyle = tones[s.c];
        ctx.fill();
        ctx.globalAlpha = s.o * 0.55;
        ctx.beginPath();
        ctx.ellipse(-s.r * 0.3, -s.r * 0.25, s.r * 0.22, s.r * 0.42, -0.4, 0, Math.PI * 2);
        ctx.fillStyle = "#fff";
        ctx.fill();
        ctx.restore();
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
})();
