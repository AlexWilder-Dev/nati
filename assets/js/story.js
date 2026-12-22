// Nati's Whole Foods: the home page. One long painted wall, a bay to a screen, from Nati's sign to the
// pavement outside; then the page carries on into the opening hours.
//
// With a mouse you walk along it sideways. The section is as tall as the walk is long and its stage is
// sticky, so the page's own scroll position is where you are on the wall. All movement goes through one
// spring (goal, pos, vel), so a new gesture bends the walk towards the next stop instead of restarting it.
//
// On a touch screen the wall runs down the page instead and the browser does all the scrolling (see
// column() below). Safari won't draw anything pinned underneath its toolbars: it fills that part of the
// screen with a flat colour. So on a phone nothing is pinned but the bar along the top.
//
// Without JavaScript, or on a screen too short for a bay to fit, the bays simply stack down the page and
// scroll as normal. With a mouse, reduced motion stacks them too.
(() => {
  const root = document.documentElement;
  const walk = document.querySelector(".s-walk");
  if (!walk) return;
  const stage = walk.querySelector(".stage"), track = walk.querySelector(".track");
  const bays = [...track.querySelectorAll(".bay")], LAST = bays.length - 1;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  // The seeds take their colours from the wall they're passing.
  const LIGHT = ".blush, .paper, .tan";
  const ground = (i) => { root.dataset.ground = bays[i].matches(LIGHT) ? "light" : "dark"; };

  // The compact rules for short upright screens, by the smallest height the screen gets (toolbars showing).
  const steps = (tall) => { for (const h of [800, 700, 610]) root.classList.toggle(`h${h}`, tall <= h); };

  // ---------- Touch screens ----------
  // The bays are ordinary page content, each as tall as the screen ever gets, and CSS scroll snapping
  // catches one to a swipe. Nothing here runs while you scroll, and nothing is measured, resized or
  // repainted when the toolbars come and go. Keep it that way.
  const column = () => {
    let at = 0, wide = 0;
    // Since iOS 26 the page shows behind Safari's toolbars, all the way to the edge of the glass, which can
    // be further than 100lvh. A bay has to be that tall or the next one shows underneath it.
    const seeThrough = CSS.supports("-webkit-touch-callout", "none") && CSS.supports("animation-timeline", "scroll()");
    const glass = () => {
      const long = Math.max(screen.width, screen.height), short = Math.min(screen.width, screen.height), up = root.clientWidth < window.innerHeight;
      const whole = seeThrough && Math.abs(root.clientWidth - (up ? short : long)) < 2; // not a split screen
      if (whole) walk.style.setProperty("--bay", `${(up ? long : short) - (up ? 40 : 0)}px`); else walk.style.removeProperty("--bay");
    };
    for (const b of bays) {
      const el = document.createElement("i");
      el.className = "catch"; el.setAttribute("aria-hidden", "true");
      b.append(el);
      for (const c of b.querySelectorAll(".cut")) { c.style.setProperty("--depth", c.dataset.depth || 0); c.style.setProperty("--turn", `${c.dataset.turn || 0}deg`); }
    }
    const top = (i) => bays[i].getBoundingClientRect().top + window.scrollY;
    const fit = () => {
      wide = root.clientWidth;
      glass();
      root.classList.add("paged");
      const probe = walk.appendChild(document.createElement("i"));
      probe.className = "probe"; // 100svh tall
      const tall = probe.offsetHeight, bar = document.querySelector(".top").offsetHeight;
      probe.remove();
      steps(tall);
      const fits = bays.every((b) => {
        const words = b.querySelector(".words");
        if (!words) return true;
        const y = words.getBoundingClientRect().top - b.getBoundingClientRect().top;
        return y >= bar - 1 && y + words.offsetHeight <= tall + 1 && words.scrollWidth <= words.clientWidth + 1;
      });
      if (!fits) { root.classList.remove("paged"); steps(Infinity); }
    };

    // The seeds fall inside each bay, as small layers the compositor moves by itself.
    const TONES = { light: ["#b5455a", "#c2364f", "#9e2b40", "#d77486"], dark: ["#7c1730", "#f0b9c4", "#6b1128", "#e59aa8"] };
    const drop = (c) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-6 -7.5 12 14.5"><path d="M0-6.75C5-3 4.75 4.5 0 5.5C-4.75 4.5-5-3 0-6.75Z" fill="${c}"/><ellipse cx="-1.5" cy="-1.2" rx="1.1" ry="2.1" transform="rotate(-23)" fill="#fff" fill-opacity=".5"/></svg>`)}")`;
    const falling = new Map();
    const scatter = (bay, H) => {
      const box = document.createElement("div"), runs = [], tones = TONES[bay.matches(LIGHT) ? "light" : "dark"];
      box.className = "fall"; box.setAttribute("aria-hidden", "true");
      for (let n = 0; n < 11; n++) {
        const el = document.createElement("i"), w = 6 + Math.random() * 6, x = Math.random() * wide;
        const turn = (Math.random() - 0.5) * 900, first = Math.random() * 360, drift = (Math.random() - 0.6) * 90, sway = 6 + Math.random() * 12, beat = Math.random() * 6;
        el.style.cssText = `width:${w}px;height:${w * 1.2}px;opacity:${0.5 + Math.random() * 0.4};background-image:${drop(tones[n % 4])}`;
        box.append(el);
        const path = Array.from({ length: 13 }, (_, k) => { const q = k / 12; return { transform: `translate3d(${(x + drift * q + Math.sin(beat + q * 12) * sway).toFixed(1)}px, ${(-20 + (H + 40) * q).toFixed(1)}px, 0) rotate(${(first + turn * q).toFixed(1)}deg)` }; });
        const long = H * (26 + Math.random() * 30);
        const run = el.animate(path, { duration: long, delay: -Math.random() * long, iterations: Infinity });
        run.pause();
        runs.push(run);
      }
      bay.append(box);
      return { box, runs };
    };

    fit();
    // Every bay's seeds are made early on (sow), put away until the bay is a swipe off, and only fall
    // while it's on screen.
    const sow = (bay, away) => {
      if (reduce.matches || falling.has(bay)) return;
      falling.set(bay, scatter(bay, bay.offsetHeight));
      falling.get(bay).box.classList.toggle("away", away);
    };
    const near = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) sow(e.target, false);
        const f = falling.get(e.target);
        if (f) f.box.classList.toggle("away", !e.isIntersecting);
      }
    }, { rootMargin: "60% 0px" });
    const watch = new IntersectionObserver((entries) => {
      for (const e of entries) {
        const f = falling.get(e.target);
        if (f) for (const run of f.runs) e.isIntersecting ? run.play() : run.pause();
        if (e.intersectionRatio > 0.2) e.target.classList.add("seen"); // its pictures slide in, once
        if (e.intersectionRatio >= 0.5) at = bays.indexOf(e.target);
      }
    }, { threshold: [0, 0.21, 0.5] });
    const look = () => { for (const b of bays) for (const o of reduce.matches ? [watch] : [near, watch]) { o.unobserve(b); o.observe(b); } };
    look();

    // Only a new width (a phone turned round) lays the page out again, and it comes back to the same bay.
    window.addEventListener("resize", () => {
      if (root.clientWidth === wide) return;
      const i = at, below = window.scrollY > top(LAST) + 40;
      for (const f of falling.values()) f.box.remove();
      falling.clear();
      fit();
      if (!below) window.scrollTo({ top: i ? top(i) : 0, behavior: "instant" });
      look();
    });
    if (document.fonts) document.fonts.ready.then(fit); // the words again, in their own lettering

    // Everything a swipe will need is got ready while the first bay is being looked at, a piece at a time.
    window.addEventListener("load", async () => {
      for (const b of bays) { await new Promise((done) => setTimeout(done, 60)); sow(b, true); }
      for (const img of track.querySelectorAll('img[loading="lazy"]')) { img.loading = "eager"; await img.decode().catch(() => {}); }
    });

    const glide = (el) => el.scrollIntoView({ behavior: reduce.matches ? "instant" : "smooth", block: "start" });
    for (const a of document.querySelectorAll('a[href^="#"]:not(.skip)')) a.addEventListener("click", (e) => {
      const el = a.hasAttribute("data-top") ? bays[0] : document.querySelector(a.getAttribute("href"));
      if (el) { e.preventDefault(); glide(el); }
    });
    // a keyboard on a tablet
    let aim = 0, pressed = 0;
    window.addEventListener("keydown", (e) => {
      const d = ["ArrowRight", "ArrowDown", "PageDown"].includes(e.key) ? 1 : ["ArrowLeft", "ArrowUp", "PageUp"].includes(e.key) ? -1 : 0;
      if (!d || e.altKey || e.ctrlKey || e.metaKey || !root.classList.contains("paged") || root.classList.contains("locked")) return;
      const here = bays.findIndex((b) => b.getBoundingClientRect().bottom > window.innerHeight / 2);
      const now = performance.now(), to = (now - pressed < 700 ? aim : here < 0 ? LAST : here) + d;
      if (window.scrollY > top(LAST) + 10 || to < 0 || to > LAST) return;
      e.preventDefault();
      if (e.repeat && now - pressed < 500) return;
      pressed = now; aim = to; glide(bays[to]);
    });

    window.__walk = { on: () => root.classList.contains("paged"), stops: () => bays.map((_, i) => top(i)), at: () => at, pos: () => window.scrollY, moving: () => false, stand: (i) => window.scrollTo({ top: top(i), behavior: "instant" }) };
  };
  if (matchMedia("(hover: none) and (pointer: coarse)").matches) { column(); return; }

  // ---------- With a mouse: the walk ----------
  let on = false;               // walking, or stacked?
  let W = 1, gap = 1, start = 0; // a bay's width; the scroll distance between stops; where the walk begins
  let pos = 0, vel = 0;         // where we are, in page pixels, and how fast we're going
  let goal = 0, lead = 0;       // where we're heading; the goal eased, so a walk starts gently
  let to = 0;                   // the stop we're at or heading for
  let moving = false, hold = false, drag = null, timer = 0, wrote = -1;

  const stop = (i) => start + i * gap;
  const end = () => stop(LAST);
  const bottom = () => root.scrollHeight - window.innerHeight;

  // ---------- Drawing ----------
  // Things nearer to you (data-depth) pass faster than the wall, some turn a little as they go by,
  // photographs drift inside their frames, and each bay's words trail in line by line.
  const parts = bays.map((bay) => ({
    things: [...bay.querySelectorAll("[data-depth]")].map((el) => ({ el, d: Number(el.dataset.depth), turn: Number(el.dataset.turn || 0) })),
    pans: [...bay.querySelectorAll(".pic img")],
    lines: [...bay.querySelectorAll(".words > *:not(.list):not(.shakes), .words .list li, .words .after")],
  }));
  const easeOut = (t) => 1 - (1 - t) * (1 - t);
  let drawn = new Set();
  const draw = () => {
    const p = clamp((pos - start) / gap, 0, LAST), near = Math.round(p);
    const x = Math.abs(p - near) < 0.0015 ? near * W : p * W; // at a stop a bay sits exactly on the screen
    track.style.transform = `translate3d(${-x}px, 0, 0)`;
    const now = new Set();
    for (let i = Math.max(0, Math.floor(p) - 0); i <= Math.min(LAST, Math.ceil(p)); i++) now.add(i);
    for (const i of new Set([...drawn, ...now])) {
      const q = clamp(p - i, -1, 1); // -1 about to arrive, 0 here, 1 just gone
      for (const { el, d, turn } of parts[i].things) el.style.transform = `translate3d(${-q * d * W}px, 0, 0) rotate(${turn * (1 - q)}deg)`;
      for (const el of parts[i].pans) el.style.transform = `translate3d(${q * 6}%, 0, 0)`;
      parts[i].lines.forEach((el, n) => { el.style.transform = q < 0 ? `translate3d(${(1 - easeOut(1 + q)) * (0.04 + Math.min(n, 9) * 0.02) * W}px, 0, 0)` : ""; });
    }
    drawn = now;
    ground(near);
  };
  const write = () => { wrote = pos; window.scrollTo(0, pos); if (!hold) draw(); };

  // ---------- Moving ----------
  let last = 0;
  const frame = (t) => {
    if (!moving) return;
    const dt = clamp((t - last) / 1000, 0.001, 0.05); last = t;
    lead += (goal - lead) * (1 - Math.exp(-dt / 0.07));
    // a critically damped spring; the reach is capped so a long trip (Home, End) cruises instead of leaping
    const aim = pos + clamp(lead - pos, -2.4 * gap, 2.4 * gap), w = 2 / 0.33, k = w * dt, decay = 1 / (1 + k + 0.48 * k * k + 0.235 * k * k * k);
    const off = pos - aim, temp = (vel + w * off) * dt;
    vel = (vel - w * temp) * decay;
    pos = aim + (off + temp) * decay;
    if (Math.abs(goal - pos) < 0.5 && Math.abs(vel) < 12) { pos = goal; vel = 0; moving = false; }
    write();
    if (moving) requestAnimationFrame(frame);
  };
  const run = (y) => {
    clearTimeout(timer);
    hold = false;
    goal = clamp(y, 0, bottom());
    if (moving) return;
    if (Math.abs(goal - pos) < 0.5) { pos = goal; write(); return; }
    moving = true; lead = pos; last = performance.now();
    requestAnimationFrame(frame);
  };
  const go = (i) => { to = clamp(i, 0, LAST); run(stop(to)); };
  const jump = (y) => { moving = false; vel = 0; hold = false; pos = goal = lead = y; to = clamp(Math.round((y - start) / gap), 0, LAST); write(); };

  const inWalk = () => pos <= end() + 2;

  // ---------- Wheel and trackpad ----------
  // One gesture, one bay, however hard it is; the rest of its momentum is absorbed. A gesture belongs
  // to the walk or to the page below it from start to finish.
  const QUIET = 240; // ms without wheel input that ends a gesture
  const w = { last: 0, since: 0, abs: 0, dir: 0, ours: false, sum: 0, from: 0 };
  window.addEventListener("wheel", (e) => {
    if (!on || e.ctrlKey || root.classList.contains("locked")) return;
    const sideways = Math.abs(e.deltaX) > Math.abs(e.deltaY);
    const delta = (sideways ? e.deltaX : e.deltaY) * (e.deltaMode === 1 ? 36 : e.deltaMode === 2 ? window.innerHeight : 1);
    if (!delta) return;
    // Timed by when the wheel moved, not when this ran: while a page is busy, one flick arrives in clumps.
    const now = e.timeStamp || performance.now(), abs = Math.abs(delta), d = Math.sign(delta);
    const fresh = now - w.last > QUIET || d !== w.dir || (abs > 24 && abs > w.abs * 2.2 && now - w.since > 380);
    w.last = now; w.abs = abs;
    if (fresh) {
      w.since = now; w.dir = d; w.sum = 0; w.from = pos;
      w.ours = sideways ? inWalk() : d > 0 ? goal < end() - 2 && inWalk() : inWalk();
    }
    w.sum += delta;
    if (!w.ours && d < 0 && !sideways && w.from + w.sum <= end()) {
      // coming back up from the hours: stop at the last bay, and let the next gesture walk on
      w.ours = true; e.preventDefault(); go(LAST);
      return;
    }
    if (!w.ours) { if (moving) { moving = false; vel = 0; } hold = !inWalk(); return; }
    e.preventDefault();
    if (fresh) go(to + d);
  }, { passive: false });

  // ---------- Fingers ----------
  // The wall follows your finger, up-and-down or side to side, then settles on this bay or the next.
  window.addEventListener("touchstart", (e) => {
    if (!on) return;
    if (e.touches.length > 1) { if (drag && drag.ours) go(to); drag = null; return; }
    if (hold && window.scrollY < end()) jump(end());
    const t = e.touches[0];
    drag = { x: t.clientX, y: t.clientY, from: pos, base: to, axis: "", ours: null, by: 0, trail: [[e.timeStamp, 0]] };
    hold = !inWalk();
    clearTimeout(timer);
  }, { passive: true });
  window.addEventListener("touchmove", (e) => {
    if (!on || !drag || e.touches.length > 1) return;
    const t = e.touches[0], dx = drag.x - t.clientX, dy = drag.y - t.clientY;
    if (drag.ours === null) {
      if (!dx && !dy) return;
      drag.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
      const fwd = (drag.axis === "x" ? dx : dy) > 0, up = drag.axis === "y";
      // the page's own business: below the walk, on from the last bay, or pulling down on the first
      drag.ours = !(!inWalk() || (up && fwd && drag.base === LAST && pos > end() - 2) || (up && !fwd && pos < start + 1));
      if (drag.ours) { moving = false; vel = 0; }
    }
    if (!drag.ours) return;
    if (e.cancelable) e.preventDefault();
    drag.by = drag.axis === "x" ? dx / W : dy / (window.innerHeight * 0.7);
    drag.trail.push([e.timeStamp, drag.axis === "x" ? dx : dy]);
    if (drag.trail.length > 6) drag.trail.shift();
    pos = clamp(drag.from + drag.by * gap, Math.max(stop(0), stop(drag.base - 1)), Math.min(end(), stop(drag.base + 1)));
    write();
  }, { passive: false });
  const release = (e) => {
    if (!on || !drag) return;
    const d = drag; drag = null;
    if (!d.ours) { if (!d.axis && moving === false && inWalk() && Math.abs(pos - stop(to)) > 1) go(to); return; }
    const [t0, m0] = d.trail[0], [t1, m1] = d.trail[d.trail.length - 1];
    const travelled = m1, speed = t1 > t0 && e.timeStamp - t1 < 90 ? (m1 - m0) / (t1 - t0) : 0; // px, px per ms
    const flick = Math.abs(speed) > 0.25 ? Math.sign(speed) : 0;
    const way = flick ? (flick === Math.sign(travelled) ? flick : 0) : Math.abs(travelled) > 60 ? Math.sign(travelled) : 0;
    vel = clamp(speed * 1000, -2600, 2600);
    go(d.base + way);
  };
  window.addEventListener("touchend", release, { passive: true });
  window.addEventListener("touchcancel", release, { passive: true });

  // ---------- Keys ----------
  // Every arrow works, since the wall runs sideways. One press, one bay; held down, it keeps walking,
  // starting each bay only as it reaches the last. Below the walk a press moves most of a screen.
  const FWD = ["ArrowRight", "ArrowDown", "PageDown"], BACK = ["ArrowLeft", "ArrowUp", "PageUp"];
  window.addEventListener("keydown", (e) => {
    if (!on || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || root.classList.contains("locked")) return;
    const t = e.target;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    const space = e.key === " " && !(t && t.tagName === "BUTTON");
    const d = FWD.includes(e.key) || (space && !e.shiftKey) ? 1 : BACK.includes(e.key) || (space && e.shiftKey) ? -1 : 0;
    if (e.key === "Home") { e.preventDefault(); go(0); return; }
    if (e.key === "End") { e.preventDefault(); to = LAST; run(bottom()); return; }
    if (!d) return;
    e.preventDefault();
    if (e.repeat && Math.abs(goal - pos) > gap * 0.12) return;
    const here = moving ? goal : pos, page = window.innerHeight * 0.8;
    if (here > end() + 2) { if (d < 0 && here - page <= end() + 40) go(LAST); else run(here + d * page); return; }
    if (d > 0 && to === LAST) { run(here + page); return; }
    go(to + d);
  });

  // ---------- Everything else that moves the page ----------
  // The scrollbar, find-in-page, momentum below the walk: follow it, then settle on the nearest bay.
  const settle = () => {
    if (!on || moving || drag) return;
    if (hold && window.scrollY < end()) { jump(end()); return; }
    hold = false;
    if (pos < end() - 1) go(Math.round((pos - start) / gap));
  };
  window.addEventListener("scroll", () => {
    if (!on || moving || (drag && drag.ours) || Math.abs(window.scrollY - wrote) < 1.5) return;
    if (size !== shape()) return; // mid-resize: the browser is shuffling the page, layout() puts it right
    wrote = -1;
    pos = goal = window.scrollY;
    to = clamp(Math.round((pos - start) / gap), 0, LAST);
    // momentum carrying up out of the hours leaves the last bay standing where it is
    if (hold && pos < end()) { const y = pos; pos = end(); draw(); pos = y; to = LAST; } else draw();
    clearTimeout(timer);
    timer = setTimeout(settle, 160);
  }, { passive: true });
  window.addEventListener("pointerdown", (e) => { if (e.pointerType === "mouse") hold = false; }, { passive: true });

  // ---------- Links ----------
  const bayOf = (el) => bays.findIndex((b) => b.contains(el));
  const visit = (el) => {
    const i = bayOf(el);
    if (i >= 0) go(i); else { to = LAST; run(el.getBoundingClientRect().top + window.scrollY - 90); }
  };
  for (const a of document.querySelectorAll('a[href^="#"]')) {
    a.addEventListener("click", (e) => {
      const el = a.hasAttribute("data-top") ? bays[0] : document.querySelector(a.getAttribute("href"));
      if (!on || !el) return;
      e.preventDefault();
      visit(el);
      if (a.classList.contains("skip")) { el.setAttribute("tabindex", "-1"); el.focus({ preventScroll: true }); }
    });
  }
  // Tabbing to a link further along the wall walks there.
  track.addEventListener("focusin", (e) => {
    const i = bayOf(e.target);
    if (on && i >= 0 && i !== to && e.target.matches(":focus-visible")) go(i);
  });

  // ---------- Fitting the screen ----------
  const clear = () => {
    track.style.transform = "";
    for (const p of parts) for (const el of [...p.things.map((o) => o.el), ...p.pans, ...p.lines]) el.style.transform = "";
  };
  // Every bay's words must sit between the bar and the bottom of the screen; if one can't, nobody
  // should have to miss them, so the bays stack instead.
  const fits = () => {
    const bar = document.querySelector(".top").offsetHeight, tall = gap;
    return bays.every((b) => {
      const words = b.querySelector(".words");
      if (!words) return true;
      const top = words.getBoundingClientRect().top - b.getBoundingClientRect().top;
      return top >= bar - 1 && top + words.offsetHeight <= tall + 1 && words.scrollWidth <= words.clientWidth + 1;
    });
  };
  const measure = () => {
    W = stage.clientWidth;
    gap = (walk.offsetHeight - stage.offsetHeight) / LAST;
    start = walk.getBoundingClientRect().top + window.scrollY;
  };
  let size = "", laid = false;
  // Stacked, keep note of the bay being read, so turning a phone back upright returns to it.
  window.addEventListener("scroll", () => {
    if (on || !laid || size !== shape()) return;
    const i = bays.findIndex((b) => b.getBoundingClientRect().bottom > window.innerHeight * 0.5);
    to = i < 0 ? LAST : i;
  }, { passive: true });
  const shape = () => `${window.innerWidth}x${reduce.matches}x${window.matchMedia("(orientation: portrait)").matches}x${walk.offsetHeight}`;
  const layout = (force) => {
    if (!force && shape() === size) return; // a phone's address bar coming and going changes nothing here
    const was = on, at = laid ? to : null, below = on ? Math.max(0, pos - end()) : 0;
    laid = true;
    clear();
    root.classList.toggle("walk", !reduce.matches);
    measure();
    steps(reduce.matches ? Infinity : gap);
    on = !reduce.matches && gap > 1 && fits();
    root.classList.toggle("walk", on);
    size = shape();
    if (!on) {
      moving = false; root.dataset.ground = "dark"; steps(Infinity);
      // turned sideways part-way along: stay at the same bay, now further down a page
      if (was) { const b = bays[at], y = b.getBoundingClientRect().top + window.scrollY; window.scrollTo(0, below ? y + b.offsetHeight + below - window.innerHeight : at ? y - document.querySelector(".top").offsetHeight : 0); }
      return;
    }
    measure();
    drawn = new Set(bays.keys());
    pos = at === null ? window.scrollY : stop(at) + below;
    if (pos <= end()) jump(stop(clamp(Math.round((pos - start) / gap), 0, LAST))); else { goal = lead = pos; to = LAST; write(); }
  };
  let wait = 0;
  window.addEventListener("resize", () => { clearTimeout(wait); wait = setTimeout(() => layout(false), 120); });
  reduce.addEventListener("change", () => layout(true));
  layout(true);
  // A link to a bay (#juices) opens there. Coming back to the page, or reloading it, keeps your place.
  const visitKind = (performance.getEntriesByType("navigation")[0] || {}).type;
  const arriveAt = () => {
    layout(true);
    if (visitKind === "reload" || visitKind === "back_forward") return;
    const el = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
    if (on && el) { const i = bayOf(el); jump(i >= 0 ? stop(i) : Math.min(bottom(), el.getBoundingClientRect().top + window.scrollY - 90)); }
  };
  if (document.fonts) document.fonts.ready.then(arriveAt);
  window.addEventListener("load", () => layout(true));

  // For the checks in scripts/: the stops, and a way to stand at one.
  window.__walk = { on: () => on, stops: () => bays.map((_, i) => stop(i)), at: () => to, pos: () => pos, moving: () => moving, stand: (i) => jump(stop(i)) };
})();
