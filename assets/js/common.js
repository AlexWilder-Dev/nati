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
    const hero = document.querySelector(".s-open .out img, .page-head .cut img");
    if (hero && !hero.complete) {
      hero.addEventListener("load", () => requestAnimationFrame(start), { once: true });
      hero.addEventListener("error", start, { once: true });
      setTimeout(start, 1400);
    } else {
      requestAnimationFrame(() => requestAnimationFrame(start));
    }
  }

  // Crossing from another page: the raspberry blind comes down, and goes up on this one (assets/css/crossing.css).
  // If this page's picture isn't ready when the blind is down, it waits there, though never for long.
  const DOWN = 350; // ms: the blind is fully down between 340 and 360
  const drawn = new Promise((done) => document.addEventListener("DOMContentLoaded", done, { once: true })); // every script has run
  const wait = (ms) => new Promise((done) => setTimeout(done, ms));
  const cross = (transition) => {
    const picture = location.hash ? null : document.querySelector(".s-open .out img, .page-head .cut img");
    let ready = false;
    const all = Promise.all([drawn, picture && picture.decode().catch(() => {})]).then(() => { ready = true; });
    transition.ready.then(async () => {
      const blind = document.getAnimations().filter((a) => (a.animationName || "").startsWith("blind-"));
      await Promise.race([all, wait(DOWN)]);
      if (ready) return;
      for (const a of blind) { a.pause(); a.currentTime = DOWN; }
      await Promise.race([all, wait(1500)]);
      for (const a of blind) a.play();
    }).catch(() => {});
    // The browser won't pass a tap on to the page mid-crossing: finish at once, and give it to whatever was tapped.
    const early = (e) => {
      if (e.target !== root) return;
      transition.skipTransition();
      over.then(() => {
        const hit = document.elementFromPoint(e.clientX, e.clientY);
        const does = hit && hit.closest("a, button");
        if (does) does.click();
      });
    };
    const over = transition.finished.catch(() => {}).then(() => window.removeEventListener("click", early));
    window.addEventListener("click", early);
    over.then(() => wait(700)).then(() => root.classList.remove("crossing"));
  };
  if (window.__crossing) cross(window.__crossing);
  window.addEventListener("pagereveal", (e) => { if (e.viewTransition && e.viewTransition !== window.__crossed) cross((window.__crossed = e.viewTransition)); });
  window.addEventListener("pageswap", () => root.classList.remove("crossing")); // leaving again straight away
  // Once this page has settled, fetch what the others open with, so the blind has nothing to wait for.
  const base = new URL("../../", document.currentScript.src);
  const opens = { "": ["assets/css/home.css", "assets/img/front-1200.webp"], "menu/": ["assets/css/site.css", "assets/img/cut/nati.webp"], "shop/": ["assets/css/site.css", "assets/img/cut/juice.webp", "assets/img/cut/panettone.webp"] };
  const saving = navigator.connection && navigator.connection.saveData;
  if (!saving && "onpagereveal" in window) window.addEventListener("load", () => wait(4000).then(() => {
    for (const [page, files] of Object.entries(opens)) {
      if (new URL(page, base).pathname === location.pathname) continue;
      for (const f of [page, ...files]) fetch(new URL(f, base), { priority: "low" }).catch(() => {});
    }
  }), { once: true });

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
  let barWas = 0, wideWas = 0;
  const barHeight = () => {
    // a phone's toolbars coming and going is a resize too, and changes nothing here
    if (!bar || root.clientWidth === wideWas) return;
    wideWas = root.clientWidth;
    if (bar.offsetHeight !== barWas) root.style.setProperty("--topbar", `${(barWas = bar.offsetHeight)}px`);
  };
  barHeight();
  window.addEventListener("resize", barHeight);

  // The menu's and the shop's top bar takes a solid backing once you scroll. (The home page's follows
  // whatever is underneath it: see story.js.)
  let backed = null;
  const backing = () => { const y = window.scrollY > 40; if (bar && y !== backed) bar.classList.toggle("scrolled", (backed = y)); };
  window.addEventListener("scroll", backing, { passive: true });
  backing();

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
  // seeds in Nati's pomegranate, the way Sakura's petals drift through its garden. On the menu and in the
  // shop a few carry on down the raspberry sign, behind its lettering, and only there.
  const canvas = document.querySelector("canvas.seeds");
  const sign = canvas && canvas.closest(".page-head");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (canvas && !reduce) {
    const ctx = canvas.getContext("2d");
    const COLOURS = sign ? ["#7c1730", "#f0b9c4", "#8a1d38", "#e59aa8"] : ["#b5455a", "#c2364f", "#9e2b40", "#d77486"];
    let W = 0, H = 0, dpr = 1, seeds = [], boost = 0, lastY = window.scrollY, frame = 0, inView = true;
    const make = (anywhere) => ({
      x: Math.random() * W,
      y: anywhere ? Math.random() * H : -20 - Math.random() * H * 0.3,
      r: 2.2 + Math.random() * 2.8,
      vx: -0.15 + Math.random() * 0.3,
      vy: 0.25 + Math.random() * 0.45,
      a: Math.random() * Math.PI,
      va: -0.01 + Math.random() * 0.02,
      sway: Math.random() * Math.PI * 2,
      c: COLOURS[Math.floor(Math.random() * COLOURS.length)],
      o: 0.45 + Math.random() * 0.4,
    });
    const touch = matchMedia("(hover: none) and (pointer: coarse)").matches;
    const resize = () => {
      // a phone's toolbars coming and going is a resize too: no need for a new canvas and new seeds
      if (sign ? canvas.offsetWidth === W && canvas.offsetHeight === H : touch && window.innerWidth === W) return;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      W = sign ? canvas.offsetWidth : window.innerWidth; H = sign || touch ? canvas.offsetHeight : window.innerHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(sign ? Math.min(12, Math.max(7, (W * H) / 60000)) : Math.min(28, Math.max(12, (W * H) / 52000)));
      seeds = Array.from({ length: n }, () => make(true));
    };
    resize();
    if (sign) new ResizeObserver(resize).observe(canvas); else window.addEventListener("resize", resize);
    window.addEventListener("scroll", () => {
      const y = window.scrollY;
      boost = Math.min(9, boost + Math.abs(y - lastY) * 0.02);
      lastY = y;
    }, { passive: true });
    // only while there's something to see
    const run = () => { cancelAnimationFrame(frame); if (!document.hidden && inView) frame = requestAnimationFrame(tick); };
    document.addEventListener("visibilitychange", run);
    if (sign) new IntersectionObserver(([e]) => { inView = e.isIntersecting; run(); }).observe(canvas);
    // on the sign they fade out before they reach the small print or the buttons
    let quiet = [];
    const clear = () => {
      const c = canvas.getBoundingClientRect();
      quiet = [...document.querySelectorAll(".page-head .under, .page-head .earliest, .top .brand, .top .links")].map((el) => {
        const b = el.getBoundingClientRect(), y = el.closest(".top") ? 0 : c.top;
        return { l: b.left - c.left, r: b.right - c.left, t: b.top - y, b: b.bottom - y };
      }).filter((b) => b.r > b.l);
    };
    const away = (x, y) => {
      let o = 1;
      for (const b of quiet) o = Math.min(o, (Math.hypot(Math.max(b.l - x, 0, x - b.r), Math.max(b.t - y, 0, y - b.b)) - 12) / 34);
      return Math.max(0, o);
    };
    if (sign) { const moved = new ResizeObserver(clear); for (const el of document.querySelectorAll(".page-head, .page-head .under, .page-head .earliest, .top .links")) moved.observe(el); }
    function tick() {
      boost *= 0.94;
      ctx.clearRect(0, 0, W, H);
      for (const s of seeds) {
        s.sway += 0.012;
        s.x += s.vx + Math.sin(s.sway) * 0.25 - boost * 0.05;
        s.y += s.vy * (1 + boost * 0.35);
        s.a += s.va * (1 + boost * 0.3);
        if (s.y > H + 20 || s.x < -30 || s.x > W + 30) Object.assign(s, make(false), { x: Math.random() * (W + 60) });
        // on a phone they fade out above the toolbar, where the canvas has to stop
        const o = touch && !sign ? s.o * Math.max(0, Math.min(1, (H - 8 - s.y) / 90)) : sign ? s.o * away(s.x, s.y) : s.o;
        ctx.save();
        ctx.translate(s.x, s.y);
        ctx.rotate(s.a);
        ctx.globalAlpha = o;
        // a seed: a small, slightly pointed drop with a highlight
        ctx.beginPath();
        ctx.moveTo(0, -s.r * 1.35);
        ctx.bezierCurveTo(s.r, -s.r * 0.6, s.r * 0.95, s.r * 0.9, 0, s.r * 1.1);
        ctx.bezierCurveTo(-s.r * 0.95, s.r * 0.9, -s.r, -s.r * 0.6, 0, -s.r * 1.35);
        ctx.fillStyle = s.c;
        ctx.fill();
        ctx.globalAlpha = o * 0.55;
        ctx.beginPath();
        ctx.ellipse(-s.r * 0.3, -s.r * 0.25, s.r * 0.22, s.r * 0.42, -0.4, 0, Math.PI * 2);
        ctx.fillStyle = "#fff";
        ctx.fill();
        ctx.restore();
      }
      frame = requestAnimationFrame(tick);
    }
    run();
  }
})();
