// Nati's Whole Foods: the home page, told on scroll.
// The sign folds down onto the shopfront and the camera goes in through the window; then one long
// walk past the counter, a painted wall at a time, out into the lounge; then the shelf, and the street.
// Everything readable is in the HTML; this only moves it. Without GSAP, or with reduced motion,
// the page shows each part finished.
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
        lenis.scrollTo(target, { offset: target.id === "visit" ? 0 : -70, duration: 2.2, force: true });
      });
    }

    // ---------- The top bar's colours follow what's underneath ----------
    const top = document.querySelector(".top");
    const THEMES = {
      // shade: a soft fall-off behind the bar, so it reads over any photograph
      onDark: { fg: "#f4ede3", shade: "rgba(20, 15, 13, 0)" },          // painted walls: raspberry, teal, chalkboard
      onLight: { fg: "#1f1b19", shade: "rgba(242, 236, 227, 0)" },      // blush, paper, latte
      street: { fg: "#1f1b19", shade: "rgba(247, 226, 229, 0.62)" },    // the shopfront photo
      photo: { fg: "#f4ede3", shade: "rgba(20, 15, 13, 0.72)" },        // photos taken inside
      // below the story the page scrolls freely, so the bar takes a backing for words to pass under
      sign: { fg: "#f4ede3", bg: "rgba(168, 60, 81, 0.96)", shade: "rgba(20, 15, 13, 0)" },
      night: { fg: "#f4ede3", bg: "rgba(27, 23, 21, 0.96)", shade: "rgba(20, 15, 13, 0)" },
    };
    let themeNow = "";
    const theme = (name) => {
      if (name === themeNow) return;
      themeNow = name;
      const t = THEMES[name];
      const light = name === "onLight" || name === "street";
      top.classList.toggle("light", light);
      root.dataset.ground = light ? "light" : "dark"; // the seeds take their colours from this
      gsap.to(root, { "--fg": t.fg, "--top-bg": t.bg || "rgba(27, 23, 21, 0)", "--top-shade": t.shade, duration: 0.45, overwrite: "auto" });
    };
    // Each scene says which theme applies from which point; the last one passed is the one showing.
    const themeMarks = []; // { el, at: 0 → 1 through the scene (or null: when its top arrives), by: px later, name }
    let marks = [];
    const measureThemes = () => {
      marks = themeMarks.map(({ el, at, by = 0, name }) => {
        const y = el.getBoundingClientRect().top + window.scrollY;
        return [at === null ? y - 40 + by : y + at * (el.offsetHeight - window.innerHeight), name];
      }).sort((m, n) => m[0] - n[0]);
      showTheme();
    };
    const showTheme = () => {
      const y = window.scrollY + 2;
      let name = "onDark";
      for (const [from, n] of marks) if (y >= from) name = n;
      theme(name);
    };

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
      const f = { node: layer.querySelector(":scope > picture"), ratio, W: 0, H: 0 };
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
    // beats: blocks of words, each shown over a window of the scene, switched with a short timed
    //        fade so nothing is left half-faded mid-scroll.
    const zones = [];
    const timelines = [];
    ScrollTrigger.addEventListener("refresh", () => {
      for (const tl of timelines) {
        const p = tl.scrollTrigger ? tl.scrollTrigger.progress : tl.progress();
        tl.progress(p < 0.5 ? p + 0.002 : p - 0.002, true).progress(p, true);
      }
    });
    const scene = (sel, { rests = [0], beats = [], themes = [[0, "photo"]] }, build) => {
      const el = document.querySelector(sel);
      if (!el) return;
      zones.push({ el, rests });
      for (const [at, name] of themes) themeMarks.push({ el, at, name });
      const beatEls = beats.map(([s, from, to]) => ({ node: el.querySelector(s), from, to, shown: null }));
      const showBeats = (p, instant) => {
        for (const b of beatEls) {
          const want = p >= b.from && p < b.to;
          if (want === b.shown || !b.node) continue;
          b.shown = want;
          gsap.killTweensOf(b.node);
          if (instant) gsap.set(b.node, { autoAlpha: want ? 1 : 0, y: 0 });
          else if (want) gsap.fromTo(b.node, { autoAlpha: 0, y: 28 }, { autoAlpha: 1, y: 0, duration: 0.8, delay: 0.1, ease: "power3.out" });
          else gsap.to(b.node, { autoAlpha: 0, y: -18, duration: 0.3, ease: "power2.in" });
        }
      };
      showBeats(0, true);
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: el, start: "top top", end: "bottom bottom", scrub: 0.6, invalidateOnRefresh: true,
          onUpdate: (st) => showBeats(st.progress, false),
        },
      });
      build(tl, (s) => el.querySelector(s), (s) => [...el.querySelectorAll(s)], el);
      tl.to({}, { duration: 0.0001 }, 1); // every timeline spans 0 → 1
      tl.progress(0.001).progress(0); // show the opening frame before the first scroll
      timelines.push(tl);
      return tl;
    };

    // 1. The sign. It fills the screen, then folds down onto the raspberry fascia in the photograph while
    //    the name shrinks onto the window, exactly over the shop's own lettering. The camera carries on
    //    through that lettering and comes out inside, where it reads backwards on the glass. The last
    //    third is lapped by the walk: its first wall slides in across the room.
    const IN = 2 / 3; // "Come in." at rest
    scene(".s-open", {
      rests: [0, IN],
      beats: [[".title", 0, 0.05], [".b1", 0.55, 1.01]],
      themes: [[0, "onDark"], [0.2, "street"], [0.46, "photo"]],
    }, (tl, q) => {
      const out = shot(q(".out"), 1200 / 799);
      const inside = shot(q(".in"), 765 / 1020);
      camera(tl, out, [
        { at: 0, fx: 0.57, fy: 0.3, s: 1.35, ms: 1.25, mx: 0.5, my: 0.4 },
        { at: 0.28, fx: 0.55, fy: 0.42, s: 1.0, mx: 0.5, my: 0.5, ease: "power2.out" },
        { at: 0.36, fx: 0.555, fy: 0.44, s: 1.1, mx: 0.5, my: 0.5 },
        { at: 0.52, fx: 0.562, fy: 0.465, s: 4.4, mx: 0.5, my: 0.5, ease: "power2.in" },
      ]);
      camera(tl, inside, [
        { at: 0.44, fx: 0.09, fy: 0.16, s: 2.6, mx: 0.5, my: 0.5 },
        { at: IN, fx: 0.51, fy: 0.43, s: 1.06, ax: 0.541, ay: 0.5, mfx: 0.46, mfy: 0.43, ms: 1.3, mx: 0.5, my: 0.34, ease: "power2.out" },
        { at: 1, fx: 0.56, fy: 0.44, s: 1.14, ax: 0.5, ay: 0.5, mfx: 0.54, mfy: 0.44, ms: 1.38, mx: 0.42, my: 0.34 },
      ]);
      tl.fromTo(q(".in"), { opacity: 0 }, { opacity: 1, duration: 0.07 }, 0.46)
        .fromTo(q(".shade"), { opacity: 0 }, { opacity: 1, duration: 0.1 }, 0.52);

      // Nati and his crates go down behind the counter.
      tl.fromTo(q(".hero-nati"), { yPercent: 0 }, { yPercent: 112, duration: 0.17, ease: "power2.in" }, 0)
        .fromTo(q(".hero-crates"), { yPercent: 0, xPercent: 0 }, { yPercent: 130, xPercent: -14, duration: 0.14, ease: "power2.in" }, 0);

      // The sign's corners travel from the corners of the screen to the corners of the fascia, and the
      // name to the lettering on the glass, both wherever the camera has put them.
      const sign = q(".sign"), word = q(".wordmark"), stage = q(".stage");
      const FASCIA = [[536, 92], [840, -27], [840, 63], [536, 193]].map(([x, y]) => [x / 1200, y / 799]);
      const GLASS = { x: 674 / 1200, y: 373 / 799, w: 116 / 1200 };
      const k = { sign: 0, word: 0 };
      const smooth = gsap.parseEase("power2.inOut");
      const fold = () => {
        const X = Number(gsap.getProperty(out.node, "x")), Y = Number(gsap.getProperty(out.node, "y")), S = Number(gsap.getProperty(out.node, "scaleX"));
        const at = (fx, fy) => [X + fx * out.W * S, Y + fy * out.H * S];
        const vw = stage.clientWidth, vh = stage.clientHeight;
        const from = [[-2, -2], [vw + 2, -2], [vw + 2, vh + 2], [-2, vh + 2]], t = smooth(k.sign);
        const pts = FASCIA.map(([fx, fy], i) => { const [x, y] = at(fx, fy); return `${(from[i][0] + (x - from[i][0]) * t).toFixed(1)}px ${(from[i][1] + (y - from[i][1]) * t).toFixed(1)}px`; });
        sign.style.clipPath = k.sign > 0 ? `polygon(${pts.join(",")})` : "none";
        const w = word.offsetWidth, cx = vw / 2, cy = word.offsetTop + word.offsetHeight / 2, u = smooth(k.word);
        const [gx, gy] = at(GLASS.x, GLASS.y), s = 1 + ((GLASS.w * out.W * S) / w - 1) * u;
        gsap.set(word, { xPercent: -50, x: (gx - cx) * u, y: (gy - cy) * u, scale: s });
      };
      tl.fromTo(k, { sign: 0 }, { sign: 1, duration: 0.24, onUpdate: fold }, 0.06)
        .fromTo(k, { word: 0 }, { word: 1, duration: 0.23, onUpdate: fold }, 0.07)
        .to({}, { duration: 0.2, onUpdate: fold }, 0.28)
        .fromTo(sign, { opacity: 1 }, { opacity: 0, duration: 0.05 }, 0.27)
        .fromTo(word, { opacity: 1 }, { opacity: 0, duration: 0.05 }, 0.3);
    });

    // 2. The walk: the wall slides past, a bay to each stop. Things nearer to you (data-depth) pass
    //    faster than the wall, things further away slower, and some turn a little as they go by.
    const walk = document.querySelector(".s-walk");
    if (walk) {
      const bays = [...walk.querySelectorAll(".bay")], N = bays.length, step = 1 / N;
      const grounds = bays.map((b) => (b.matches(".photo") ? "photo" : b.matches(".blush, .paper, .tan") ? "onLight" : "onDark"));
      scene(".s-walk", {
        rests: bays.map((_, i) => (i + 1) * step),
        themes: grounds.map((g, i) => [(i + 0.5) * step, g]),
      }, (tl, q) => {
        const vw = () => window.innerWidth;
        // at rest a bay sits exactly on the screen, never a sliver of the next one
        const square = (x) => { const n = parseFloat(x), near = Math.round(n / vw()) * vw(); return `${Math.abs(n - near) < 2 ? near : n}px`; };
        tl.fromTo(q(".track"), { x: () => vw() }, { x: () => -(N - 1) * vw(), duration: 1, modifiers: { x: square } }, 0);
        bays.forEach((bay, i) => {
          const from = i * step, here = from + step, last = i === N - 1;
          for (const o of bay.querySelectorAll("[data-depth]")) {
            const d = Number(o.dataset.depth), turn = Number(o.dataset.turn || 0);
            tl.fromTo(o, { x: () => d * vw(), rotation: turn * 2 }, { x: 0, rotation: turn, duration: step }, from);
            if (!last) tl.to(o, { x: () => -d * vw(), rotation: 0, duration: step }, here);
          }
          // the words trail the wall slightly, line after line, and settle as it stops
          const lines = bay.querySelectorAll(".words > *:not(.list), .list li");
          lines.forEach((l, n) => tl.fromTo(l, { x: () => vw() * (0.05 + Math.min(n, 9) * 0.022) }, { x: 0, duration: step * 0.86, ease: "power2.out" }, from + step * 0.14));
        });
        camera(tl, shot(q(".wall"), 2048 / 1536), [
          { at: 1 - step, fx: 0.24, fy: 0.3, s: 1.5, ax: 0.5, ay: 0.46, mfx: 0.2, mfy: 0.25, ms: 1.35, mx: 0.5, my: 0.28 },
          { at: 1, fx: 0.42, fy: 0.3, s: 1.42, ax: 0.62, ay: 0.46, mfx: 0.42, mfy: 0.25, ms: 1.35, mx: 0.5, my: 0.28, ease: "none" },
        ]);
      });
      // Tabbing to a link further along the wall walks there.
      walk.addEventListener("focusin", (e) => {
        const i = bays.findIndex((b) => b.contains(e.target));
        if (i < 0 || !lenis || !e.target.matches(":focus-visible")) return;
        const y = walk.getBoundingClientRect().top + window.scrollY + (i + 1) * step * (walk.offsetHeight - window.innerHeight);
        if (Math.abs(y - lenis.scroll) > 4) lenis.scrollTo(y, { duration: 1, force: true });
      });
    }

    // 3. The shelf by the window: each thing is set down on it as you arrive.
    const home = document.querySelector(".s-home");
    if (home) {
      zones.push({ el: home, rests: [0] });
      themeMarks.push({ el: home, at: null, name: "onLight" });
      const packs = [...home.querySelectorAll(".shelf img")].reverse();
      gsap.set(packs, { yPercent: -36, autoAlpha: 0 });
      ScrollTrigger.create({
        trigger: home, start: "top 45%",
        onEnter: () => gsap.to(packs, { yPercent: 0, autoAlpha: 1, duration: 0.75, stagger: 0.13, delay: 0.1, ease: "power3.in", overwrite: true }),
        onLeaveBack: () => gsap.to(packs, { yPercent: -36, autoAlpha: 0, duration: 0.3, overwrite: true }),
      });
      gsap.fromTo(home.querySelectorAll(".shelf-words > *"), { y: 70 }, { y: 0, stagger: 0.12, ease: "power2.out", scrollTrigger: { trigger: home, start: "top 90%", end: "top top", scrub: 0.6 } });
    }

    // 4. Visit: the sign again, and the pink chairs outside.
    const close = document.querySelector(".s-close");
    if (close) {
      themeMarks.push({ el: close, at: null, name: "onDark" }, { el: close, at: null, by: 80, name: "sign" }, { el: close.querySelector(".info"), at: null, name: "night" });
      const chairs = close.querySelector(".o-chairs");
      if (chairs) gsap.fromTo(chairs, { xPercent: 26 }, { xPercent: 0, ease: "power2.out", scrollTrigger: { trigger: close, start: "top bottom", end: "top top", scrub: 0.6 } });
      gsap.fromTo(close.querySelectorAll(".pavement .wrap > *"), { y: 60 }, { y: 0, stagger: 0.1, ease: "power2.out", scrollTrigger: { trigger: close, start: "top 90%", end: "top top", scrub: 0.6 } });
    }
    ScrollTrigger.addEventListener("refresh", measureThemes);
    window.addEventListener("scroll", showTheme, { passive: true });
    measureThemes();

    // ---------- Pacing ----------
    // The story is a row of rest points: the sign, "Come in.", each bay of the walk, the shelf, and
    // the start of the close. Inside the story, one gesture is one beat,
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
          const t = pageTop(z.el), h = z.el.offsetHeight;
          for (const p of z.rests) out.push(t + p * (h - vh));
        }
        if (close) out.push(pageTop(close));
        rests = [...new Set(out.map((v) => Math.max(0, Math.round(v))))].sort((a, b) => a - b);
        freeFrom = rests[rests.length - 1];
      };
      ScrollTrigger.addEventListener("refresh", measure);
      measure();

      const easeLong = (t) => 0.5 - Math.cos(Math.PI * t) / 2;
      const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
      const glideTo = (to) => {
        const dist = Math.abs(to - lenis.scroll);
        target = to;
        if (dist < 2) { target = null; return; }
        snapping = true;
        // A bay is a second or so of walking. Going in through the window is longer and more even, so
        // there's time to see the sign fold and the street go by.
        const far = dist > window.innerHeight * 1.5;
        const duration = far ? 3 : 0.35 + (dist / window.innerHeight) * 1.05;
        lenis.scrollTo(to, { duration, easing: far ? easeLong : ease, force: true, onComplete: () => { snapping = false; target = null; } });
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

      const g = { last: 0, started: 0, abs: 0, dir: 0, held: false, touchAcc: 0, touchFired: false, fromFree: false };
      guard = ({ deltaY, event }) => {
        if (!rests.length || !deltaY && !event.type.startsWith("touch")) return true;
        const type = event.type;
        if (type === "wheel") {
          const d = Math.sign(deltaY);
          // Time gestures by when the wheel moved, not when this ran: while the page is busy, one flick's
          // events arrive in clumps, and the gaps between clumps would pass for new gestures.
          const now = event.timeStamp || performance.now(), abs = Math.abs(deltaY);
          const fresh = now - g.last > QUIET || d !== g.dir || (abs > 24 && abs > g.abs * 2.2 && now - g.started > 380);
          g.last = now; g.abs = abs;
          // A gesture belongs to the story or to the free part below it from start to finish, so the
          // tail of the flick that arrives at the close can't carry on down into the footer.
          if (fresh) { g.started = now; g.dir = d; g.held = paced(d); }
          // Coming back up from the footer, it stops at the close; the next one carries on into the story.
          if (!g.held && d < 0 && lenis.targetScroll + deltaY <= freeFrom) {
            g.held = true;
            event.preventDefault();
            glideTo(freeFrom);
            return false;
          }
          if (!g.held) return true;
          event.preventDefault();
          if (fresh) {
            const to = step(d);
            if (to !== undefined) glideTo(to);
          }
          return false;
        }
        if (type === "touchstart") { g.touchAcc = 0; g.touchFired = false; g.fromFree = lenis.scroll > freeFrom + 2; return true; }
        if (type === "touchmove") {
          g.touchAcc += deltaY;
          const d = Math.sign(g.touchAcc);
          if (!g.touchFired && (g.fromFree || !paced(d || 1))) return true;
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
        // A swipe up from the footer stops at the close too, momentum and all.
        if (g.fromFree && lenis.scroll < freeFrom - 2) { g.fromFree = false; g.touchFired = true; glideTo(freeFrom); return; }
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
