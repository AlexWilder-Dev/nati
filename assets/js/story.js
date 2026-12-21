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
    let guard = () => true; // the pacing below decides what each wheel or touch movement may do
    if (Lenis) {
      lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.9, virtualScroll: (data) => guard(data) });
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
      // shade: a soft fall-off behind the bar, so it reads over any photograph
      light: { fg: "#1f1b19", bg: "rgba(242, 236, 227, 0)", shade: "rgba(247, 226, 229, 0.62)" },
      paper: { fg: "#1f1b19", bg: "rgba(242, 236, 227, 0.92)", shade: "rgba(242, 236, 227, 0)" },
      dark: { fg: "#f4ede3", bg: "rgba(20, 15, 13, 0)", shade: "rgba(20, 15, 13, 0.72)" },
      night: { fg: "#f4ede3", bg: "rgba(27, 23, 21, 0.94)", shade: "rgba(27, 23, 21, 0)" },
    };
    let themeNow = "";
    const theme = (name) => {
      if (name === themeNow) return;
      themeNow = name;
      const t = THEMES[name];
      top.classList.toggle("light", name === "light" || name === "paper");
      gsap.to(root, { "--fg": t.fg, "--top-bg": t.bg, "--top-shade": t.shade, duration: 0.6, overwrite: "auto" });
    };
    theme("light");

    // ---------- The camera ----------
    // Each photograph sits in a frame sized to cover the screen. A camera position is a point
    // in the photo (fx, fy as fractions), a zoom, and where on screen that point should sit
    // (ax, ay on wide screens; mx, my on phones, where the words sit lower). A phone sees a much
    // narrower slice, so it can look at a different point (mfx, mfy) and zoom (ms). Positions
    // are clamped so the photo always covers the screen.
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
      const fx = narrow ? (k.mfx ?? k.fx) : k.fx, fy = narrow ? (k.mfy ?? k.fy) : k.fy;
      let x = ax * vw - s * fx * f.W, y = ay * vh - s * fy * f.H;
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
    //    At rest the photo is out of focus behind the name; the first scroll pulls it sharp.
    scene(".s-open", {
      rests: [0, 0.86],
      beats: [[".title", 0, 0.34], [".b1", 0.66, 1.01]],
      themes: [[0, "light"], [0.6, "dark"]],
    }, (tl, q) => {
      const out = shot(q(".out"), 1200 / 799);
      const haze = shot(q(".haze"), 1200 / 799);
      const inside = shot(q(".in"), 765 / 1020);
      const walkUp = [
        { at: 0, fx: 0.55, fy: 0.42, s: 1.0, mx: 0.5, my: 0.5 },
        { at: 0.4, fx: 0.56, fy: 0.45, s: 1.55, ms: 1.7, mx: 0.5, my: 0.5 },
        { at: 0.62, fx: 0.562, fy: 0.465, s: 4.2, ms: 4.4, mx: 0.5, my: 0.5, ease: "power3.in" },
      ];
      camera(tl, out, walkUp);
      camera(tl, haze, walkUp);
      camera(tl, inside, [
        { at: 0.52, fx: 0.09, fy: 0.16, s: 2.6, mx: 0.5, my: 0.5 },
        { at: 1, fx: 0.4, fy: 0.3, s: 1.04, ax: 0.64, ay: 0.46, mfx: 0.4, mfy: 0.22, ms: 1.42, mx: 0.5, my: 0.3, ease: "power2.out" },
      ]);
      tl.fromTo(q(".haze"), { opacity: 1 }, { opacity: 0, duration: 0.2 }, 0.06);
      tl.fromTo(q(".veil"), { opacity: 1 }, { opacity: 0, duration: 0.14 }, 0.32)
        .fromTo(q(".in"), { opacity: 0 }, { opacity: 1, duration: 0.1 }, 0.54)
        .fromTo(q(".shade"), { opacity: 0 }, { opacity: 1, duration: 0.12 }, 0.6);
    });

    // 2. Nati: from the chalkboard across to the man who wrote it.
    scene(".s-nati", { rests: [0, 0.82], beats: [[".b1", 0, 0.48], [".b2", 0.54, 1.01]] }, (tl, q) => {
      const f = shot(q(".cam"), 1200 / 799);
      camera(tl, f, [
        { at: 0, fx: 0.16, fy: 0.3, s: 1.55, ax: 0.26, ay: 0.48, mfx: 0.47, mfy: 0.32, mx: 0.66, my: 0.32, ms: 1.0 },
        { at: 1, fx: 0.43, fy: 0.37, s: 1.14, ax: 0.68, ay: 0.44, mfx: 0.47, mfy: 0.32, mx: 0.5, my: 0.28, ms: 1.22 },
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
        gsap.from(card.querySelectorAll(".card-text > *"), { autoAlpha: 0, y: 30, duration: 1, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: card, start: "top 62%" } });
      }
    }

    // 4. The juice bar: close on a pressed juice, then across the room to the crate of fruit and
    //    the door the classes come out of.
    scene(".s-juice", { rests: [0, 0.82], beats: [[".b1", 0, 0.48], [".b2", 0.54, 1.01]] }, (tl, q) => {
      camera(tl, shot(q(".cam"), 765 / 1020), [
        { at: 0, fx: 0.52, fy: 0.72, s: 1.18, ax: 0.7, ay: 0.55, mfx: 0.52, mfy: 0.72, ms: 1.75, mx: 0.5, my: 0.3 },
        { at: 0.6, fx: 0.5, fy: 0.62, s: 1.5, ax: 0.7, ay: 0.5, mfx: 0.52, mfy: 0.66, ms: 2, mx: 0.5, my: 0.3 },
      ]);
      camera(tl, shot(q(".cam2"), 2048 / 1536), [
        { at: 0.4, fx: 0.95, fy: 0.52, s: 2.3, ax: 0.7, ay: 0.5, mfx: 0.95, mfy: 0.56, ms: 1.9, mx: 0.6, my: 0.3 },
        { at: 1, fx: 0.86, fy: 0.42, s: 1.45, ax: 0.74, ay: 0.46, mfx: 0.84, mfy: 0.36, ms: 1.28, mx: 0.5, my: 0.26, ease: "power2.out" },
      ]);
      tl.fromTo(q(".cam2"), { opacity: 0 }, { opacity: 1, duration: 0.12 }, 0.42);
    });

    // 5. Coffee: from the milk jug up to Nati laughing at the machine.
    scene(".s-coffee", { rests: [0, 0.82], beats: [[".b1", 0, 0.48], [".b2", 0.54, 1.01]] }, (tl, q) => {
      const f = shot(q(".cam"), 1200 / 799);
      camera(tl, f, [
        { at: 0, fx: 0.64, fy: 0.74, s: 1.9, ax: 0.7, ay: 0.55, mfx: 0.62, mfy: 0.72, ms: 1.85, mx: 0.52, my: 0.3 },
        { at: 1, fx: 0.48, fy: 0.32, s: 1.14, ax: 0.66, ay: 0.4, mx: 0.5, my: 0.28, ms: 1.0 },
      ]);
    });

    // 6. The room: the wall of sleeves, then into the window corner, the shelf and the panettone.
    scene(".s-room", { rests: [0, 0.82], beats: [[".b1", 0, 0.48], [".b2", 0.54, 1.01]] }, (tl, q) => {
      camera(tl, shot(q(".wall"), 2048 / 1536), [
        { at: 0, fx: 0.42, fy: 0.3, s: 1.62, ax: 0.62, ay: 0.46, mfx: 0.42, mfy: 0.25, ms: 1.35, mx: 0.5, my: 0.28 },
        { at: 0.6, fx: 0.34, fy: 0.32, s: 2.1, ax: 0.6, ay: 0.48, mfx: 0.34, mfy: 0.26, ms: 1.8, mx: 0.5, my: 0.3 },
      ]);
      camera(tl, shot(q(".cam"), 1200 / 1600), [
        { at: 0.4, fx: 0.55, fy: 0.36, s: 1.4, ax: 0.62, ay: 0.46, mfx: 0.4, mfy: 0.42, ms: 1.5, mx: 0.5, my: 0.3 },
        { at: 1, fx: 0.5, fy: 0.46, s: 1.0, ax: 0.62, ay: 0.46, mfx: 0.3, mfy: 0.42, ms: 1.2, mx: 0.45, my: 0.3, ease: "power2.out" },
      ]);
      tl.fromTo(q(".cam"), { opacity: 0 }, { opacity: 1, duration: 0.12 }, 0.42);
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
    // The story is a row of rest points, one per beat: inside each pinned scene, the food chapter
    // and each of its cards, and the start of the close. Inside the story, one gesture is one beat,
    // however hard it is: a wheel flick, a trackpad swipe (with its long momentum tail) or a swipe
    // on a phone moves to the next rest and no further. Everything else in that gesture is absorbed,
    // so a hard flick can never skip a scene. A fresh gesture starts after a short pause, or when a
    // new flick clearly takes over from a dying one. Keys step one beat at a time. From the close
    // onwards, scrolling is free.
    if (lenis && zones.length) {
      const QUIET = 240;   // ms without wheel input that ends a gesture
      const SWIPE = 26;    // px a finger must travel before a swipe counts
      let rests = [], freeFrom = Infinity, snapping = false, target = null, timer = 0;
      const pageTop = (el) => el.getBoundingClientRect().top + window.scrollY;
      const measure = () => {
        const vh = window.innerHeight, out = [];
        for (const z of zones) {
          if (z.rests) {
            const t = pageTop(z.el), h = z.el.offsetHeight;
            for (const p of z.rests) out.push(t + p * (h - vh));
          } else {
            const zt = pageTop(z.el);
            for (const t of z.targets) {
              const tt = pageTop(t), h = t.offsetHeight;
              if (h > vh * 0.86) {
                // Taller than the screen (a card on a phone): rest with its top in view, then step
                // down until its foot is in view too, so nothing in it is skipped.
                const first = tt - vh * 0.1, last = tt + h - vh * 0.92;
                const n = last - first > 24 ? Math.ceil((last - first) / (vh * 0.7)) : 0;
                for (let k = 0; k <= n; k++) out.push(n ? first + ((last - first) * k) / n : first);
              } else {
                // Centred, but never so high that the scene before shows above it.
                out.push(Math.max(zt, tt + h / 2 - vh / 2));
              }
            }
          }
        }
        if (close) out.push(pageTop(close));
        rests = [...new Set(out.map((v) => Math.max(0, Math.round(v))))].sort((a, b) => a - b);
        freeFrom = rests[rests.length - 1];
      };
      ScrollTrigger.addEventListener("refresh", measure);
      measure();

      const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
      const glideTo = (to) => {
        const dist = Math.abs(to - lenis.scroll);
        target = to;
        if (dist < 2) { target = null; return; }
        snapping = true;
        const duration = Math.min(1.7, Math.max(0.75, (dist / window.innerHeight) * 0.7));
        lenis.scrollTo(to, { duration, easing: ease, force: true, onComplete: () => { snapping = false; target = null; } });
      };
      // The next beat from here in a direction, counting from where a glide is already heading.
      const step = (d) => {
        const from = target ?? lenis.scroll;
        return d > 0 ? rests.find((r) => r > from + 4) : [...rests].reverse().find((r) => r < from - 4);
      };
      // Is this movement inside the story (paced) or below it (free)?
      const paced = (d) => {
        const y = target ?? lenis.scroll;
        if (d > 0) return y < freeFrom - 2;
        return y <= freeFrom + 2;
      };

      const g = { last: 0, started: 0, abs: 0, dir: 0, touchAcc: 0, touchFired: false };
      guard = ({ deltaY, event }) => {
        if (!rests.length || !deltaY && !event.type.startsWith("touch")) return true;
        const type = event.type;
        if (type === "wheel") {
          const d = Math.sign(deltaY);
          if (!paced(d)) return true;
          event.preventDefault();
          // Time gestures by when the wheel moved, not when this ran: while the page is busy, one flick's
          // events arrive in clumps, and the gaps between clumps would pass for new gestures.
          const now = event.timeStamp || performance.now(), abs = Math.abs(deltaY);
          const fresh = now - g.last > QUIET || d !== g.dir || (abs > 24 && abs > g.abs * 2.2 && now - g.started > 380);
          g.last = now; g.abs = abs;
          if (fresh) {
            g.started = now; g.dir = d;
            const to = step(d);
            if (to !== undefined) glideTo(to);
          }
          return false;
        }
        if (type === "touchstart") { g.touchAcc = 0; g.touchFired = false; return true; }
        if (type === "touchmove") {
          g.touchAcc += deltaY;
          const d = Math.sign(g.touchAcc);
          if (!paced(d || 1)) return true;
          if (event.cancelable) event.preventDefault();
          if (!g.touchFired && Math.abs(g.touchAcc) > SWIPE) {
            g.touchFired = true;
            const to = step(d);
            if (to !== undefined) glideTo(to);
          }
          return false;
        }
        // Lifting the finger mustn't cancel the glide a swipe has started.
        if (type === "touchend" && (g.touchFired || snapping)) return false;
        return true;
      };

      // Anything that moves the page another way (a scrollbar drag, find-in-page) settles on the
      // nearest beat once it stops.
      window.addEventListener("scroll", () => {
        if (snapping) return;
        clearTimeout(timer);
        timer = setTimeout(() => {
          const y = lenis.scroll;
          if (snapping || y >= freeFrom - 2) return;
          const near = rests.reduce((b, r) => (Math.abs(r - y) < Math.abs(b - y) ? r : b), rests[0]);
          if (Math.abs(near - y) > 2) glideTo(near);
        }, 260);
      }, { passive: true });

      // Keys step one beat at a time through the story; normal scrolling below it.
      window.addEventListener("keydown", (e) => {
        if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
        const t = e.target;
        if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT|BUTTON)$/.test(t.tagName))) return;
        const down = ["PageDown", "ArrowDown"].includes(e.key) || (e.key === " " && !e.shiftKey);
        const up = ["PageUp", "ArrowUp"].includes(e.key) || (e.key === " " && e.shiftKey);
        if (!down && !up) return;
        const d = down ? 1 : -1;
        if (!paced(d)) return;
        e.preventDefault();
        const to = step(d);
        if (to !== undefined) glideTo(to);
      });
      window.__rests = () => [{ rests }];
    }
    window.addEventListener("load", () => ScrollTrigger.refresh());
  }
}
