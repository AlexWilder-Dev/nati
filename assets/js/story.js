// Nati's Whole Foods: "A day at Nati's".
// Each pinned scene holds still while a scroll-linked timeline plays, and the clock in the
// top bar keeps the story's time, from half past seven to seven o'clock. Everything readable
// is in the HTML; this only animates it. Without GSAP, or with reduced motion, the page
// shows each scene finished.
{
  const root = document.documentElement;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const { gsap, ScrollTrigger, Lenis } = window;

  if (reduce || !gsap || !ScrollTrigger) {
    root.classList.remove("motion");
  } else {
    root.classList.add("motion");
    gsap.registerPlugin(ScrollTrigger);

    // Smooth scrolling on GSAP's clock, so scroll and animation never disagree.
    let lenis = null;
    if (Lenis) {
      lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.9 });
      window.__lenis = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    }
    for (const a of document.querySelectorAll("[data-top]")) {
      a.addEventListener("click", (e) => { if (!lenis) return; e.preventDefault(); lenis.scrollTo(0, { duration: 3.2 }); });
    }
    for (const a of document.querySelectorAll('a[href^="#"]:not([data-top])')) {
      a.addEventListener("click", (e) => {
        const target = document.querySelector(a.getAttribute("href"));
        if (!target || !lenis) return;
        e.preventDefault();
        lenis.scrollTo(target, { offset: -70, duration: 2.4 });
      });
    }

    // ---------- The top bar: clock, chapter and colours ----------
    const top = document.querySelector(".top");
    const clockText = document.querySelector("[data-clock]");
    const chapterText = document.querySelector("[data-chapter]");
    const hHand = document.querySelector(".clock .h"), mHand = document.querySelector(".clock .m");
    const hhmm = (m) => `${String(Math.floor(m / 60) % 24).padStart(2, "0")}:${String(Math.floor(m % 60)).padStart(2, "0")}`;
    const setClock = (minutes, chapter) => {
      const label = hhmm(minutes);
      if (clockText && clockText.textContent !== label) clockText.textContent = label;
      if (chapterText && chapter && chapterText.textContent !== chapter) chapterText.textContent = chapter;
      if (hHand) hHand.setAttribute("transform", `rotate(${((minutes / 60) % 12) * 30} 15 15)`);
      if (mHand) mHand.setAttribute("transform", `rotate(${(minutes % 60) * 6} 15 15)`);
    };
    const THEMES = {
      light: { fg: "#1f1b19", bg: "rgba(242, 236, 227, 0)" },
      paper: { fg: "#1f1b19", bg: "rgba(242, 236, 227, 0.92)" },
      dark: { fg: "#f4ede3", bg: "rgba(20, 15, 13, 0)" },
      night: { fg: "#f4ede3", bg: "rgba(27, 23, 21, 0.94)" },
    };
    let themeNow = "";
    const theme = (name) => {
      if (name === themeNow) return;
      themeNow = name;
      const t = THEMES[name];
      top.classList.toggle("light", name === "light" || name === "paper");
      gsap.to(root, { "--fg": t.fg, "--top-bg": t.bg, duration: 0.6, overwrite: "auto" });
    };
    theme("light");

    // ---------- The camera ----------
    // Each photograph sits in a frame sized to cover the screen. A camera position is a point
    // in the photo (fx, fy as fractions), a zoom, and where on screen that point should sit
    // (ax, ay on wide screens; mx, my on phones, where the words sit lower). The frame never
    // shows an edge: positions are clamped so the photo always covers the screen.
    const frames = [];
    const frameOf = (el) => el.querySelector(":scope > picture, :scope > .frame");
    const sizeFrames = () => {
      const vw = window.innerWidth, vh = window.innerHeight;
      for (const f of frames) {
        const W = Math.max(vw, vh * f.ratio), H = W / f.ratio;
        f.node.style.width = `${W}px`;
        f.node.style.height = `${H}px`;
        f.W = W; f.H = H;
      }
    };
    const shot = (layer, ratio) => {
      const node = frameOf(layer);
      const f = { node, ratio, W: 0, H: 0 };
      frames.push(f);
      sizeFrames();
      return f;
    };
    const place = (f, k) => {
      const vw = window.innerWidth, vh = window.innerHeight, narrow = vw < 860;
      const ax = narrow ? (k.mx ?? 0.5) : (k.ax ?? 0.5);
      const ay = narrow ? (k.my ?? 0.38) : (k.ay ?? 0.5);
      const s = narrow ? (k.ms ?? k.s) : k.s;
      let x = ax * vw - s * k.fx * f.W, y = ay * vh - s * k.fy * f.H;
      x = Math.min(0, Math.max(vw - s * f.W, x));
      y = Math.min(0, Math.max(vh - s * f.H, y));
      return { x, y, scale: s };
    };
    // A camera move through a list of keyframes: [{ at, fx, fy, s, ... }, ...].
    const camera = (tl, f, keys, ease = "power1.inOut") => {
      const v = (k) => ({ x: () => place(f, k).x, y: () => place(f, k).y, scale: () => place(f, k).scale });
      tl.set(f.node, v(keys[0]), 0);
      for (let i = 1; i < keys.length; i++) {
        tl.fromTo(f.node, v(keys[i - 1]), { ...v(keys[i]), duration: keys[i].at - keys[i - 1].at, ease: keys[i].ease || ease, immediateRender: false }, keys[i - 1].at);
      }
    };
    ScrollTrigger.addEventListener("refreshInit", sizeFrames);

    // ---------- Scenes ----------
    // rests: where a scene is meant to be seen at rest (0 → 1 through the scene). The pacing
    //        below always settles on one of these, never between them.
    // beats: lines of text, each visible over a window of progress. They switch with a short
    //        timed fade, so a line is never left half-faded by scrolling.
    // themes: the top bar's colours from a point in the scene.
    const zones = [];
    const timelines = [];
    // After a resize, GSAP re-reads every camera position; make each scene redraw where it is,
    // so a scene never shows a stale frame at its first rest.
    ScrollTrigger.addEventListener("refresh", () => {
      for (const tl of timelines) {
        const p = tl.scrollTrigger ? tl.scrollTrigger.progress : tl.progress();
        tl.progress(p < 0.5 ? p + 0.002 : p - 0.002, true).progress(p, true);
      }
    });
    const scene = (sel, { rests = [0], beats = [], themes = [[0, "dark"]] }, build) => {
      const el = document.querySelector(sel);
      if (!el) return;
      zones.push({ el, rests });
      const beatEls = beats.map(([s, from, to]) => ({ node: el.querySelector(s), from, to, shown: null }));
      const showBeats = (p, instant) => {
        for (const b of beatEls) {
          const want = p >= b.from && p < b.to;
          if (want === b.shown || !b.node) continue;
          b.shown = want;
          gsap.killTweensOf(b.node);
          if (instant) gsap.set(b.node, { autoAlpha: want ? 1 : 0, y: 0 });
          else if (want) gsap.fromTo(b.node, { autoAlpha: 0, y: 28 }, { autoAlpha: 1, y: 0, duration: 0.8, delay: 0.1, ease: "power3.out" });
          else gsap.to(b.node, { autoAlpha: 0, y: -18, duration: 0.35, ease: "power2.in" });
        }
      };
      showBeats(0, true);
      const themeAt = (p) => { let name = themes[0][1]; for (const [from, n] of themes) if (p >= from) name = n; return name; };
      const t0 = Number(el.dataset.t0), t1 = Number(el.dataset.t1);
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: el, start: "top top", end: "bottom bottom", scrub: 0.6, invalidateOnRefresh: true,
          onUpdate: (st) => {
            const p = st.progress;
            showBeats(p, false);
            theme(themeAt(p));
            setClock(t0 + (t1 - t0) * p, el.dataset.chapter);
          },
        },
      });
      // The top bar takes the scene's colours once it fills most of the screen.
      ScrollTrigger.create({ trigger: el, start: "top 50%", end: "bottom 50%", onToggle: (st) => st.isActive && theme(themeAt(st.direction > 0 ? 0 : 1)) });
      build(tl, (s) => el.querySelector(s), (s) => el.querySelectorAll(s), el);
      tl.to({}, { duration: 0.0001 }, 1); // every timeline spans 0 → 1
      tl.progress(0.001).progress(0); // show the opening frame before the first scroll
      timelines.push(tl);
      return tl;
    };

    // 1. Opening: the corner of Fulham High Street. The camera goes in through the window's
    //    "Nati's" lettering and comes out inside, where the same lettering reads backwards.
    scene(".s-open", {
      rests: [0, 0.42, 0.86],
      beats: [[".title", 0, 0.2], [".b1", 0.22, 0.58], [".b2", 0.68, 1.01]],
      themes: [[0, "light"], [0.62, "dark"]],
    }, (tl, q) => {
      const out = shot(q(".out"), 1200 / 799);
      const inside = shot(q(".in"), 765 / 1020);
      camera(tl, out, [
        { at: 0, fx: 0.55, fy: 0.42, s: 1.0, ms: 1.0, mx: 0.5, my: 0.5 },
        { at: 0.5, fx: 0.56, fy: 0.45, s: 1.6, ms: 1.7, mx: 0.5, my: 0.5 },
        { at: 0.68, fx: 0.562, fy: 0.465, s: 4.2, ms: 4.4, mx: 0.5, my: 0.5, ease: "power3.in" },
      ]);
      camera(tl, inside, [
        { at: 0.58, fx: 0.09, fy: 0.16, s: 2.6, mx: 0.5, my: 0.5 },
        { at: 1, fx: 0.4, fy: 0.3, s: 1.04, mx: 0.5, my: 0.42, ease: "power2.out" },
      ]);
      tl.fromTo(q(".veil"), { opacity: 1 }, { opacity: 0.88, duration: 0.1 }, 0.14)
        .to(q(".veil"), { opacity: 0, duration: 0.08 }, 0.56)
        .fromTo(q(".in"), { opacity: 0 }, { opacity: 1, duration: 0.1 }, 0.6)
        .fromTo(q(".shade"), { opacity: 0 }, { opacity: 1, duration: 0.12 }, 0.66);
    });

    // 2. A line from Nati, on paper.
    const poem = document.querySelector(".poem");
    if (poem) {
      zones.push({ el: poem, targets: [poem.querySelector("blockquote")] });
      gsap.from(poem.querySelectorAll(".kicker, blockquote span, blockquote em, .seal, .caption"), {
        autoAlpha: 0, y: 34, duration: 1.2, stagger: 0.22, ease: "power3.out",
        scrollTrigger: { trigger: poem, start: "top 62%" },
      });
      ScrollTrigger.create({
        trigger: poem, start: "top 50%", end: "bottom 50%",
        onToggle: (st) => st.isActive && (theme("paper"), setClock(458, "Buongiorno")),
      });
    }

    // 3. Quarter to eight: from the milk jug up to Nati laughing.
    scene(".s-coffee", { rests: [0, 0.86], beats: [[".b1", 0, 0.46], [".b2", 0.52, 1.01]] }, (tl, q) => {
      const f = shot(q(".cam"), 1200 / 799);
      camera(tl, f, [
        { at: 0, fx: 0.64, fy: 0.74, s: 2.1, ax: 0.68, ay: 0.55, mx: 0.55, my: 0.32 },
        { at: 0.5, fx: 0.56, fy: 0.5, s: 1.5, ax: 0.66, ay: 0.5, mx: 0.5, my: 0.34 },
        { at: 1, fx: 0.47, fy: 0.3, s: 1.14, ax: 0.64, ay: 0.4, mx: 0.5, my: 0.3, ms: 1.0 },
      ]);
    });

    // 4. The board: from the chalkboard's lattes across to the man who wrote them.
    scene(".s-board", { rests: [0, 0.48, 0.9], beats: [[".b1", 0, 0.52], [".b2", 0.56, 1.01]] }, (tl, q, qa) => {
      const f = shot(q(".cam"), 1200 / 799);
      camera(tl, f, [
        { at: 0, fx: 0.13, fy: 0.26, s: 1.75, ax: 0.26, ay: 0.46, mx: 0.5, my: 0.3 },
        { at: 0.5, fx: 0.16, fy: 0.3, s: 1.55, ax: 0.26, ay: 0.48, mx: 0.5, my: 0.3 },
        { at: 1, fx: 0.43, fy: 0.37, s: 1.16, ax: 0.68, ay: 0.44, mx: 0.45, my: 0.3, ms: 1.0 },
      ]);
      qa(".b1 .list li").forEach((li, i) => tl.fromTo(li, { autoAlpha: 0, x: -24 }, { autoAlpha: 1, x: 0, duration: 0.05, ease: "power2.out" }, 0.08 + i * 0.05));
    });

    // 5. Midday, on paper: the food, reinvented. The clock runs through lunch as you read.
    const counter = document.querySelector(".counter");
    if (counter) {
      const t0 = Number(counter.dataset.t0), t1 = Number(counter.dataset.t1);
      zones.push({ el: counter, targets: [counter.querySelector(".chapter"), ...counter.querySelectorAll(".card")] });
      ScrollTrigger.create({
        trigger: counter, start: "top 50%", end: "bottom 50%",
        onToggle: (st) => st.isActive && theme("paper"),
        onUpdate: (st) => setClock(t0 + (t1 - t0) * st.progress, counter.dataset.chapter),
      });
      gsap.from(counter.querySelectorAll(".chapter > *"), {
        autoAlpha: 0, y: 34, duration: 1.1, stagger: 0.18, ease: "power3.out",
        scrollTrigger: { trigger: counter, start: "top 62%" },
      });
      for (const card of counter.querySelectorAll(".card")) {
        const img = card.querySelector(".card-photo img");
        gsap.fromTo(img, { yPercent: -7, scale: 1.16 }, { yPercent: 7, scale: 1.06, ease: "none", scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: 0.6 } });
        gsap.fromTo(card.querySelector(".card-photo"), { clipPath: "inset(12% 10% 12% 10%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "power2.out", scrollTrigger: { trigger: card, start: "top 85%", end: "top 35%", scrub: 0.6 } });
        gsap.from(card.querySelectorAll(".card-text > *"), { autoAlpha: 0, y: 30, duration: 1, stagger: 0.12, ease: "power3.out", scrollTrigger: { trigger: card, start: "top 62%" } });
      }
    }

    // 6. Three o'clock: the camera settles on the latte while the words write themselves in.
    const still = document.querySelector(".s-still");
    if (still) {
      const head = still.querySelector("[data-split]");
      const late = still.querySelector("[data-late]");
      head.innerHTML = [...head.textContent].map((c) => (c === " " ? " " : `<span class="ch">${c}</span>`)).join("");
      const chars = head.querySelectorAll(".ch");
      gsap.set(chars, { autoAlpha: 0, yPercent: 55, rotate: 6 });
      gsap.set(late, { autoAlpha: 0, y: 20 });
      let written = false;
      const write = (on) => {
        if (on === written) return;
        written = on;
        gsap.killTweensOf([...chars, late]);
        if (on) {
          gsap.to(chars, { autoAlpha: 1, yPercent: 0, rotate: 0, duration: 1.1, stagger: 0.06, ease: "power3.out" });
          gsap.to(late, { autoAlpha: 1, y: 0, duration: 1, delay: 0.9, ease: "power3.out" });
        } else {
          gsap.to([...chars, late], { autoAlpha: 0, duration: 0.3 });
          gsap.set(chars, { yPercent: 55, rotate: 6, delay: 0.3 });
        }
      };
      ScrollTrigger.create({ trigger: still, start: "top 35%", end: "bottom top", onToggle: (st) => write(st.isActive) });
    }
    scene(".s-still", { rests: [0, 0.72] }, (tl, q) => {
      const f = shot(q(".cam"), 1080 / 1350);
      camera(tl, f, [
        { at: 0, fx: 0.5, fy: 0.3, s: 1.0, ay: 0.42, my: 0.4 },
        { at: 1, fx: 0.575, fy: 0.655, s: 1.55, ay: 0.36, my: 0.36, ms: 1.45, ease: "power1.inOut" },
      ]);
      tl.fromTo(q(".vignette"), { opacity: 0.75 }, { opacity: 1, duration: 1 }, 0);
    });

    // 7. Five o'clock: close on a pressed juice, then up to the window and the neon.
    scene(".s-class", {
      rests: [0, 0.4, 0.76],
      beats: [[".b1", 0, 0.32], [".b2", 0.36, 0.66], [".b3", 0.7, 1.01]],
    }, (tl, q, qa) => {
      const f = shot(q(".cam"), 765 / 1020);
      camera(tl, f, [
        { at: 0, fx: 0.52, fy: 0.74, s: 1.22, ax: 0.68, ay: 0.55, mx: 0.5, my: 0.36 },
        { at: 0.5, fx: 0.5, fy: 0.58, s: 1.12, ax: 0.66, ay: 0.5, mx: 0.5, my: 0.34 },
        { at: 1, fx: 0.43, fy: 0.25, s: 1.04, ax: 0.64, ay: 0.4, mx: 0.5, my: 0.3 },
      ]);
      qa(".b2 .list li").forEach((li, i) => tl.fromTo(li, { autoAlpha: 0, x: -24 }, { autoAlpha: 1, x: 0, duration: 0.04, ease: "power2.out" }, 0.4 + i * 0.035));
    });

    // 8. Six o'clock: along the shelf by the window, up to the panettone, across to the records.
    scene(".s-shelf", {
      rests: [0, 0.46, 0.88],
      beats: [[".b1", 0, 0.3], [".b2", 0.34, 0.66], [".b3", 0.7, 1.01]],
    }, (tl, q) => {
      const f = shot(q(".cam"), 1200 / 1600);
      camera(tl, f, [
        { at: 0, fx: 0.2, fy: 0.5, s: 1.45, ax: 0.7, ay: 0.5, mx: 0.5, my: 0.34 },
        { at: 0.46, fx: 0.86, fy: 0.27, s: 1.55, ax: 0.7, ay: 0.48, mx: 0.5, my: 0.32 },
        { at: 1, fx: 0.58, fy: 0.33, s: 1.08, ax: 0.66, ay: 0.42, mx: 0.5, my: 0.32 },
      ]);
    });

    // 9. Seven o'clock: the same corner after dark; the window, the neon and the lamps come on.
    scene(".s-dusk", { rests: [0, 0.8], beats: [[".b1", 0, 0.46], [".b2", 0.52, 1.01]] }, (tl, q, qa) => {
      const f = shot(q(".cam"), 1200 / 799);
      camera(tl, f, [
        { at: 0, fx: 0.55, fy: 0.45, s: 1.35, my: 0.45 },
        { at: 1, fx: 0.53, fy: 0.42, s: 1.06, my: 0.42, ms: 1.0 },
      ]);
      tl.fromTo(q(".night"), { opacity: 0.62 }, { opacity: 1, duration: 0.36 }, 0);
      const glows = qa(".glow");
      glows.forEach((g, i) => tl.fromTo(g, { opacity: 0 }, { opacity: 1, duration: 0.06, ease: "steps(4)" }, 0.3 + i * 0.07));
      // lights off again for the last beat: the window last of all
      [...glows].reverse().forEach((g, i) => tl.to(g, { opacity: 0, duration: 0.05, ease: "steps(3)" }, 0.6 + i * 0.06));
    });

    // 10. Visit: the clock runs on past closing; the close rises in.
    const close = document.querySelector(".s-close");
    if (close) {
      ScrollTrigger.create({
        trigger: close, start: "top 60%", end: "bottom bottom",
        onToggle: (st) => st.isActive && theme("night"),
        onUpdate: (st) => setClock(1142 + 6 * st.progress, "Ci vediamo"),
      });
      gsap.from(close.querySelectorAll(".wrap > *:not(.info)"), {
        autoAlpha: 0, y: 46, duration: 1.1, stagger: 0.12, ease: "power3.out",
        scrollTrigger: { trigger: close, start: "top 62%" },
      });
    }

    // ---------- Pacing ----------
    // Not a scroll hijack: wheel, trackpad, touch and keys all scroll normally. But the story
    // is a row of rest points, one per beat: inside each pinned scene, the line from Nati, the
    // food chapter and each of its cards, and the start of the close. When the scroll comes to
    // rest it settles on the next one in the direction of travel, so one gesture is one beat
    // and you never stop between two. A nudge past COMMIT of the screen carries on to the next
    // beat; anything smaller springs back. From the close onwards, scrolling is free.
    if (lenis && zones.length) {
      const COMMIT = 0.08; // of the viewport height
      const IDLE = 140;    // ms without input before settling
      const closeEl = document.querySelector(".s-close");
      let rests = [], freeFrom = Infinity, dir = 1, timer = 0, snapping = false, touching = false;
      const pageTop = (el) => el.getBoundingClientRect().top + window.scrollY;
      const measure = () => {
        const vh = window.innerHeight, out = [];
        for (const z of zones) {
          if (z.rests) {
            const top = pageTop(z.el), h = z.el.offsetHeight;
            for (const p of z.rests) out.push(top + p * (h - vh));
          } else {
            // centre each target on screen (or put its top under the bar if it's taller than the screen)
            for (const t of z.targets) {
              const top = pageTop(t), h = t.offsetHeight;
              out.push(h > vh * 0.86 ? top - vh * 0.1 : top + h / 2 - vh / 2);
            }
          }
        }
        if (closeEl) out.push(pageTop(closeEl));
        rests = [...new Set(out.map((v) => Math.max(0, Math.round(v))))].sort((a, b) => a - b);
        freeFrom = rests[rests.length - 1] + 2;
      };
      ScrollTrigger.addEventListener("refresh", measure);
      measure();

      const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
      const glideTo = (target) => {
        const from = lenis.scroll, dist = Math.abs(target - from);
        if (dist < 2) return;
        snapping = true;
        const duration = Math.min(1.8, Math.max(0.7, (dist / window.innerHeight) * 0.7));
        lenis.scrollTo(target, { duration, easing: ease, onComplete: () => { snapping = false; } });
      };
      const settle = () => {
        if (touching) return;
        const y = typeof lenis.targetScroll === "number" ? lenis.targetScroll : lenis.scroll;
        if (y >= freeFrom) return;
        const commit = window.innerHeight * COMMIT;
        let prev = rests[0], next = rests[rests.length - 1];
        for (const r of rests) { if (r <= y) prev = r; if (r > y) { next = r; break; } }
        if (Math.abs(y - prev) < 2) return glideTo(prev);
        glideTo(dir > 0 ? (y - prev > commit ? next : prev) : (next - y > commit ? prev : next));
      };
      const later = () => { clearTimeout(timer); timer = setTimeout(settle, IDLE); };

      // Wheel and trackpad: one gesture moves at most one beat. Lenis's target can run well past
      // the next rest on a hard flick, so clamp it there; a long, continuous push (over ~0.9s)
      // is let through to the beat after.
      const gesture = { from: null, t: 0, last: 0 };
      lenis.on("scroll", () => {
        if (snapping || touching || input !== "wheel") return;
        const y = lenis.targetScroll;
        if (gesture.from === null || y >= freeFrom) return;
        const now = performance.now();
        if (now - gesture.t > 900) return; // a long push: let it carry on
        const next = dir > 0 ? rests.find((r) => r > gesture.from + 2) : [...rests].reverse().find((r) => r < gesture.from - 2);
        if (next === undefined) return;
        if ((dir > 0 && y > next) || (dir < 0 && y < next)) lenis.scrollTo(next, { lerp: 0.085, force: true });
      });

      let input = "wheel", lastY = window.scrollY;
      window.addEventListener("wheel", (e) => {
        const now = performance.now();
        if (now - gesture.last > 220 || Math.sign(e.deltaY) !== dir) { gesture.from = lenis.scroll; gesture.t = now; }
        gesture.last = now;
        input = "wheel"; snapping = false;
        if (e.deltaY) dir = Math.sign(e.deltaY);
        later();
      }, { passive: true });
      window.addEventListener("touchstart", () => {
        input = "touch"; touching = true; clearTimeout(timer);
        if (snapping) { snapping = false; lenis.scrollTo(window.scrollY, { immediate: true, force: true }); }
      }, { passive: true });
      window.addEventListener("touchend", () => { touching = false; later(); }, { passive: true });
      window.addEventListener("scroll", () => {
        const y = window.scrollY;
        if (!snapping && input === "touch" && y !== lastY) dir = Math.sign(y - lastY);
        lastY = y;
        if (input === "touch" && !touching && !snapping) later();
      }, { passive: true });

      // Keys step one beat at a time through the story; normal scrolling below it.
      window.addEventListener("keydown", (e) => {
        if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
        const t = e.target;
        if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT|BUTTON)$/.test(t.tagName))) return;
        const y = lenis.scroll;
        const down = ["PageDown", "ArrowDown"].includes(e.key) || (e.key === " " && !e.shiftKey);
        const up = ["PageUp", "ArrowUp"].includes(e.key) || (e.key === " " && e.shiftKey);
        if (!down && !up) return;
        if (down && y >= freeFrom - 2) return;
        if (up && y > freeFrom + window.innerHeight * 0.5) return;
        e.preventDefault();
        input = "key"; dir = down ? 1 : -1;
        const target = down ? rests.find((r) => r > y + 4) : [...rests].reverse().find((r) => r < y - 4);
        if (target !== undefined) glideTo(target);
      });
      window.__rests = () => [{ rests }];
    }
    window.addEventListener("load", () => ScrollTrigger.refresh());
  }
}
