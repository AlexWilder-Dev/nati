// Nati's Whole Foods: the home page, told on scroll.
// Each pinned scene holds still while the camera moves over one of Nati's photographs and its
// words come in. Everything readable is in the HTML; this only animates it. Without GSAP, or
// with reduced motion, the page shows each scene finished.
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
      a.addEventListener("click", (e) => { if (!lenis) return; e.preventDefault(); lenis.scrollTo(0, { duration: 3 }); });
    }
    for (const a of document.querySelectorAll('a[href^="#"]:not([data-top])')) {
      a.addEventListener("click", (e) => {
        const target = document.querySelector(a.getAttribute("href"));
        if (!target || !lenis) return;
        e.preventDefault();
        lenis.scrollTo(target, { offset: -70, duration: 2.2 });
      });
    }

    // ---------- The top bar's colours follow what's underneath ----------
    const top = document.querySelector(".top");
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
    // (ax, ay on wide screens; mx, my on phones, where the words sit lower). Positions are
    // clamped so the photo always covers the screen.
    const frames = [];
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
      const f = { node: layer.querySelector(":scope > picture, :scope > .frame"), ratio, W: 0, H: 0 };
      frames.push(f);
      sizeFrames();
      return f;
    };
    const place = (f, k) => {
      const vw = window.innerWidth, vh = window.innerHeight, narrow = vw < 860;
      const ax = narrow ? (k.mx ?? 0.5) : (k.ax ?? 0.5);
      const ay = narrow ? (k.my ?? 0.34) : (k.ay ?? 0.5);
      const s = narrow ? (k.ms ?? k.s) : k.s;
      let x = ax * vw - s * k.fx * f.W, y = ay * vh - s * k.fy * f.H;
      x = Math.min(0, Math.max(vw - s * f.W, x));
      y = Math.min(0, Math.max(vh - s * f.H, y));
      return { x, y, scale: s };
    };
    const camera = (tl, f, keys, ease = "power1.inOut") => {
      const v = (k) => ({ x: () => place(f, k).x, y: () => place(f, k).y, scale: () => place(f, k).scale });
      tl.set(f.node, v(keys[0]), 0);
      for (let i = 1; i < keys.length; i++) {
        tl.fromTo(f.node, v(keys[i - 1]), { ...v(keys[i]), duration: keys[i].at - keys[i - 1].at, ease: keys[i].ease || ease, immediateRender: false }, keys[i - 1].at);
      }
    };
    ScrollTrigger.addEventListener("refreshInit", sizeFrames);

    // ---------- Scenes ----------
    // rests: where a scene is meant to be seen at rest (0 → 1 through the scene).
    // beats: blocks of words, each shown over a window of the scene. They switch with a short
    //        timed fade (lists arriving line by line), so nothing is left half-faded mid-scroll.
    const zones = [];
    const timelines = [];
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
          const items = b.node.querySelectorAll(".list li, .things li");
          gsap.killTweensOf([b.node, ...items]);
          if (instant) { gsap.set(b.node, { autoAlpha: want ? 1 : 0, y: 0 }); gsap.set(items, { autoAlpha: 1, x: 0 }); }
          else if (want) {
            gsap.fromTo(b.node, { autoAlpha: 0, y: 28 }, { autoAlpha: 1, y: 0, duration: 0.8, delay: 0.1, ease: "power3.out" });
            if (items.length) gsap.fromTo(items, { autoAlpha: 0, x: -18 }, { autoAlpha: 1, x: 0, duration: 0.6, delay: 0.35, stagger: 0.06, ease: "power2.out" });
          } else gsap.to(b.node, { autoAlpha: 0, y: -18, duration: 0.35, ease: "power2.in" });
        }
      };
      showBeats(0, true);
      const themeAt = (p) => { let name = themes[0][1]; for (const [from, n] of themes) if (p >= from) name = n; return name; };
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: el, start: "top top", end: "bottom bottom", scrub: 0.6, invalidateOnRefresh: true,
          onUpdate: (st) => { showBeats(st.progress, false); theme(themeAt(st.progress)); },
        },
      });
      ScrollTrigger.create({ trigger: el, start: "top 50%", end: "bottom 50%", onToggle: (st) => st.isActive && theme(themeAt(st.direction > 0 ? 0 : 1)) });
      build(tl, (s) => el.querySelector(s), (s) => el.querySelectorAll(s), el);
      tl.to({}, { duration: 0.0001 }, 1); // every timeline spans 0 → 1
      tl.progress(0.001).progress(0); // show the opening frame before the first scroll
      timelines.push(tl);
      return tl;
    };

    // 1. The corner of Fulham High Street. The camera goes in through the window's "Nati's"
    //    lettering and comes out inside, where the same lettering reads backwards on the glass.
    scene(".s-open", {
      rests: [0, 0.86],
      beats: [[".title", 0, 0.34], [".b1", 0.66, 1.01]],
      themes: [[0, "light"], [0.6, "dark"]],
    }, (tl, q) => {
      const out = shot(q(".out"), 1200 / 799);
      const inside = shot(q(".in"), 765 / 1020);
      camera(tl, out, [
        { at: 0, fx: 0.55, fy: 0.42, s: 1.0, mx: 0.5, my: 0.5 },
        { at: 0.4, fx: 0.56, fy: 0.45, s: 1.55, ms: 1.7, mx: 0.5, my: 0.5 },
        { at: 0.62, fx: 0.562, fy: 0.465, s: 4.2, ms: 4.4, mx: 0.5, my: 0.5, ease: "power3.in" },
      ]);
      camera(tl, inside, [
        { at: 0.52, fx: 0.09, fy: 0.16, s: 2.6, mx: 0.5, my: 0.5 },
        { at: 1, fx: 0.4, fy: 0.3, s: 1.04, mx: 0.5, my: 0.36, ease: "power2.out" },
      ]);
      tl.fromTo(q(".veil"), { opacity: 1 }, { opacity: 0, duration: 0.14 }, 0.32)
        .fromTo(q(".in"), { opacity: 0 }, { opacity: 1, duration: 0.1 }, 0.54)
        .fromTo(q(".shade"), { opacity: 0 }, { opacity: 1, duration: 0.12 }, 0.6);
    });

    // 2. Nati: from the chalkboard across to the man who wrote it.
    scene(".s-nati", { rests: [0, 0.82], beats: [[".b1", 0, 0.48], [".b2", 0.54, 1.01]] }, (tl, q) => {
      const f = shot(q(".cam"), 1200 / 799);
      camera(tl, f, [
        { at: 0, fx: 0.16, fy: 0.3, s: 1.55, ax: 0.26, ay: 0.48, mx: 0.5, my: 0.3 },
        { at: 1, fx: 0.43, fy: 0.37, s: 1.14, ax: 0.68, ay: 0.44, mx: 0.45, my: 0.3, ms: 1.0 },
      ]);
    });

    // 3. The food, on paper. Cards drift past their words.
    const counter = document.querySelector(".counter");
    if (counter) {
      zones.push({ el: counter, targets: [counter.querySelector(".chapter"), ...counter.querySelectorAll(".card")] });
      ScrollTrigger.create({ trigger: counter, start: "top 50%", end: "bottom 50%", onToggle: (st) => st.isActive && theme("paper") });
      gsap.from(counter.querySelectorAll(".chapter > *"), {
        autoAlpha: 0, y: 34, duration: 1.1, stagger: 0.18, ease: "power3.out",
        scrollTrigger: { trigger: counter, start: "top 62%" },
      });
      for (const card of counter.querySelectorAll(".card")) {
        const img = card.querySelector(".card-photo img");
        if (img) {
          gsap.fromTo(img, { yPercent: -7, scale: 1.16 }, { yPercent: 7, scale: 1.06, ease: "none", scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: 0.6 } });
          gsap.fromTo(card.querySelector(".card-photo"), { clipPath: "inset(12% 10% 12% 10%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "power2.out", scrollTrigger: { trigger: card, start: "top 85%", end: "top 35%", scrub: 0.6 } });
        }
        gsap.from(card.querySelectorAll(".card-text > *, .card-frame > *"), { autoAlpha: 0, y: 30, duration: 1, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: card, start: "top 62%" } });
      }
    }

    // 4. The juice bar: close on a pressed juice, then up to the window and the neon.
    scene(".s-juice", { rests: [0, 0.82], beats: [[".b1", 0, 0.48], [".b2", 0.54, 1.01]] }, (tl, q) => {
      const f = shot(q(".cam"), 765 / 1020);
      camera(tl, f, [
        { at: 0, fx: 0.52, fy: 0.72, s: 1.18, ax: 0.7, ay: 0.55, mx: 0.5, my: 0.3 },
        { at: 1, fx: 0.43, fy: 0.27, s: 1.04, ax: 0.66, ay: 0.42, mx: 0.5, my: 0.28 },
      ]);
    });

    // 5. Coffee: from the milk jug up to Nati laughing at the machine.
    scene(".s-coffee", { rests: [0, 0.82], beats: [[".b1", 0, 0.48], [".b2", 0.54, 1.01]] }, (tl, q) => {
      const f = shot(q(".cam"), 1200 / 799);
      camera(tl, f, [
        { at: 0, fx: 0.64, fy: 0.74, s: 1.9, ax: 0.7, ay: 0.55, mx: 0.55, my: 0.28 },
        { at: 1, fx: 0.48, fy: 0.32, s: 1.14, ax: 0.66, ay: 0.4, mx: 0.5, my: 0.28, ms: 1.0 },
      ]);
    });

    // 6. The room: the record sleeves, then out to the shelf and the panettone.
    scene(".s-room", { rests: [0, 0.82], beats: [[".b1", 0, 0.48], [".b2", 0.54, 1.01]] }, (tl, q) => {
      const f = shot(q(".cam"), 1200 / 1600);
      camera(tl, f, [
        { at: 0, fx: 0.58, fy: 0.33, s: 1.18, ax: 0.66, ay: 0.42, mx: 0.5, my: 0.3 },
        { at: 1, fx: 0.5, fy: 0.42, s: 1.02, ax: 0.62, ay: 0.46, mx: 0.35, my: 0.3 },
      ]);
    });

    // 7. Visit: the close rises in.
    const close = document.querySelector(".s-close");
    if (close) {
      ScrollTrigger.create({ trigger: close, start: "top 60%", end: "bottom bottom", onToggle: (st) => st.isActive && theme("night") });
      gsap.from(close.querySelectorAll(".wrap > *:not(.info)"), {
        autoAlpha: 0, y: 46, duration: 1.1, stagger: 0.12, ease: "power3.out",
        scrollTrigger: { trigger: close, start: "top 62%" },
      });
    }

    // ---------- Pacing ----------
    // Not a scroll hijack: wheel, trackpad, touch and keys all scroll normally. But the story is
    // a row of rest points, one per beat: inside each pinned scene, the food chapter and each of
    // its cards, and the start of the close. When the scroll comes to rest it settles on the next
    // one in the direction of travel, so one gesture is one beat and you never stop between two.
    // A nudge past COMMIT of the screen carries on; anything smaller springs back. From the close
    // onwards, scrolling is free.
    if (lenis && zones.length) {
      const COMMIT = 0.08; // of the viewport height
      const IDLE = 140;    // ms without input before settling
      let rests = [], freeFrom = Infinity, dir = 1, timer = 0, snapping = false, touching = false, input = "wheel";
      const pageTop = (el) => el.getBoundingClientRect().top + window.scrollY;
      const measure = () => {
        const vh = window.innerHeight, out = [];
        for (const z of zones) {
          if (z.rests) {
            const t = pageTop(z.el), h = z.el.offsetHeight;
            for (const p of z.rests) out.push(t + p * (h - vh));
          } else {
            for (const t of z.targets) {
              const tt = pageTop(t), h = t.offsetHeight;
              out.push(h > vh * 0.86 ? tt - vh * 0.1 : tt + h / 2 - vh / 2);
            }
          }
        }
        if (close) out.push(pageTop(close));
        rests = [...new Set(out.map((v) => Math.max(0, Math.round(v))))].sort((a, b) => a - b);
        freeFrom = rests[rests.length - 1] + 2;
      };
      ScrollTrigger.addEventListener("refresh", measure);
      measure();

      const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
      const glideTo = (target) => {
        const dist = Math.abs(target - lenis.scroll);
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

      // One wheel or trackpad gesture moves at most one beat, however hard: clamp Lenis's target
      // at the next rest. A long, continuous push (over ~0.9s) is let through to the beat after.
      const gesture = { from: null, t: 0, last: 0 };
      lenis.on("scroll", () => {
        if (snapping || touching || input !== "wheel" || gesture.from === null) return;
        const y = lenis.targetScroll;
        if (y >= freeFrom || performance.now() - gesture.t > 900) return;
        const next = dir > 0 ? rests.find((r) => r > gesture.from + 2) : [...rests].reverse().find((r) => r < gesture.from - 2);
        if (next === undefined) return;
        if ((dir > 0 && y > next) || (dir < 0 && y < next)) lenis.scrollTo(next, { lerp: 0.085, force: true });
      });

      let lastY = window.scrollY;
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
