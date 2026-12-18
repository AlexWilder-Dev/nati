/*
 * Easter egg: tap the big NATI’S on the opening five times inside a second. Lily the pomsky pops up
 * from the bottom of the screen and says woof, then Nati rises beside her and hands her a piece of
 * chicken. Two bites, a happy face and a heart, and after about five seconds they both go back down.
 * Same Lily, the same five taps and the same five seconds as on the other sites.
 */
(() => {
  const mark = document.querySelector(".s-open .wordmark");
  const stage = document.querySelector(".s-open .stage");
  if (!mark || !stage || !window.gsap) return;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Lily, as drawn on Archie's and Baring, with a few extras: eyes that can look at the chicken,
  // a mouth that opens to bite, and happy eyes for afterwards.
  const lily = `
    <path d="M30 150 Q26 118 44 104 L116 104 Q134 118 130 150 Z" fill="#eceae6"/>
    <g class="lily__ear lily__ear--l"><path d="M38 70 Q34 34 48 14 Q62 26 72 50 Z" fill="#596070"/><path d="M45 60 Q44 38 50 26 Q58 36 64 52 Z" fill="#f2c9c0"/></g>
    <g class="lily__ear lily__ear--r"><path d="M122 70 Q126 34 112 14 Q98 26 88 50 Z" fill="#596070"/><path d="M115 60 Q116 38 110 26 Q102 36 96 52 Z" fill="#f2c9c0"/></g>
    <path d="M80 36 C 112 36 130 56 132 82 C 134 104 120 122 80 124 C 40 122 26 104 28 82 C 30 56 48 36 80 36 Z" fill="#5f6675"/>
    <path d="M30 86 C 32 70 44 64 58 68 C 68 71 74 76 80 84 C 86 76 92 71 102 68 C 116 64 128 70 130 86 C 132 108 116 124 80 125 C 44 124 28 108 30 86 Z" fill="#f7f6f3"/>
    <ellipse cx="60" cy="62" rx="6" ry="4" fill="#f7f6f3"/><ellipse cx="100" cy="62" rx="6" ry="4" fill="#f7f6f3"/>
    <path d="M30 92 l-6 4 l6 3 l-5 5 l7 1 l-3 6 l8 -2" fill="#f7f6f3"/><path d="M130 92 l6 4 l-6 3 l5 5 l-7 1 l3 6 l-8 -2" fill="#f7f6f3"/>
    <g class="lily__eyes">
      <g class="lily__eye"><ellipse cx="62" cy="82" rx="7.5" ry="8" fill="#1d2433"/><g class="lily__look"><circle cx="62" cy="82" r="5.6" fill="#5aaee8"/><circle cx="62" cy="82.5" r="3" fill="#141a26"/><circle cx="64.2" cy="79.6" r="1.7" fill="#fff"/></g></g>
      <g class="lily__eye"><ellipse cx="98" cy="82" rx="7.5" ry="8" fill="#1d2433"/><g class="lily__look"><circle cx="98" cy="82" r="5.6" fill="#8a5a2b"/><circle cx="98" cy="82.5" r="3" fill="#141a26"/><circle cx="100.2" cy="79.6" r="1.7" fill="#fff"/></g></g>
    </g>
    <g class="lily__happy" opacity="0" fill="none" stroke="#1d2433" stroke-width="3.4" stroke-linecap="round"><path d="M55 85 Q62 76 69 85"/><path d="M91 85 Q98 76 105 85"/></g>
    <path d="M71 98 Q80 93 89 98 Q87 105 80 106 Q73 105 71 98 Z" fill="#1b1b1d"/>
    <ellipse cx="77" cy="97.6" rx="2.6" ry="1.3" fill="#fff" opacity=".5"/>
    <g class="lily__smile"><path d="M80 106 V110 M80 110 Q75 115 69 111 M80 110 Q85 115 91 111" stroke="#1b1b1d" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M76 112.5 Q80 121 84 112.5 Z" fill="#f08aa0"/></g>
    <g class="lily__chomp" opacity="0"><path d="M68 108 Q80 104 92 108 Q90 122 80 123 Q70 122 68 108 Z" fill="#3a1d24"/><path d="M73 117 Q80 113 87 117 Q84 121 80 121 Q76 121 73 117 Z" fill="#f08aa0"/></g>
    <g fill="#f7f6f3" stroke="#d8d5ce" stroke-width="1"><ellipse cx="46" cy="140" rx="16" ry="10"/><ellipse cx="114" cy="140" rx="16" ry="10"/></g>
    <path d="M40 136 v6 M46 135 v7 M52 136 v6 M108 136 v6 M114 135 v7 M120 136 v6" stroke="#cfcac0" stroke-width="1.4" stroke-linecap="round"/>`;

  // Nati, from his photographs: short grey crop, grey stubble, a big crinkly smile, and the black
  // double-breasted chef’s jacket over a white collar. His arm is its own group so it can reach.
  const nati = `
    <path d="M286 300 C 288 258 304 232 344 224 L 432 224 C 472 232 490 258 492 300 Z" fill="#26221f"/>
    <path d="M396 250 Q 400 276 396 300" stroke="#141110" stroke-width="2" fill="none"/>
    <g fill="#cfc9c0"><circle cx="410" cy="258" r="2.6"/><circle cx="410" cy="282" r="2.6"/><circle cx="440" cy="258" r="2.6"/><circle cx="440" cy="282" r="2.6"/></g>
    <path d="M372 192 L 372 226 Q 389 234 406 226 L 406 192 Z" fill="#b57f5f"/>
    <path d="M370 222 L 389 250 L 408 222 Z" fill="#f4f0ea"/>
    <path d="M356 218 Q 389 236 422 218 L 426 230 Q 389 250 352 230 Z" fill="#302b28"/>
    <g class="nati__head">
      <ellipse cx="342" cy="150" rx="8" ry="13" fill="#c68b68"/><ellipse cx="436" cy="150" rx="8" ry="13" fill="#c68b68"/>
      <path d="M389 86 C 422 86 436 112 436 146 C 436 182 416 206 389 206 C 362 206 342 182 342 146 C 342 112 356 86 389 86 Z" fill="#d09b77"/>
      <path d="M346 160 C 350 190 366 206 389 206 C 412 206 428 190 432 160 C 426 178 412 190 389 190 C 366 190 352 178 346 160 Z" fill="#7d7670" opacity=".42"/>
      <path d="M366 170 Q 384 162 406 170 Q 386 166 366 170 Z" fill="#7d7670" opacity=".45"/>
      <path d="M341 142 C 336 106 356 79 389 79 C 422 79 442 106 437 142 L 433 142 C 432 128 429 118 424 111 C 420 104 410 100 400 102 C 394 103 391 106 389 108 C 387 106 384 103 378 102 C 368 100 358 104 354 111 C 349 118 346 128 345 142 Z" fill="#7a7470"/>
      <path d="M350 104 C 364 86 414 86 428 104 M346 120 C 350 106 360 96 372 92 M432 120 C 428 106 418 96 406 92" stroke="#57524f" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".55"/>
      <g fill="#a9a39e" opacity=".7"><circle cx="366" cy="90" r="1.3"/><circle cx="381" cy="86" r="1.2"/><circle cx="397" cy="86" r="1.3"/><circle cx="412" cy="90" r="1.2"/><circle cx="354" cy="100" r="1.1"/><circle cx="424" cy="100" r="1.1"/><circle cx="389" cy="92" r="1.1"/></g>
      <g fill="none" stroke-linecap="round">
        <path d="M356 127 Q 366 121 377 126" stroke="#3a3533" stroke-width="3.4"/>
        <path d="M397 126 Q 408 121 418 127" stroke="#3a3533" stroke-width="3.4"/>
        <path d="M358 143 Q 367 135 376 143" stroke="#2a2220" stroke-width="3.2"/>
        <path d="M398 143 Q 407 135 416 143" stroke="#2a2220" stroke-width="3.2"/>
        <path d="M352 143 l-5 -3 M352 147 l-5 1" stroke="#a56f52" stroke-width="1.6"/>
        <path d="M387 140 Q 383 158 379 163 Q 387 168 395 163" stroke="#9b6a4f" stroke-width="2.4"/>
      </g>
      <ellipse cx="361" cy="160" rx="9" ry="6" fill="#d9846c" opacity=".3"/><ellipse cx="414" cy="160" rx="9" ry="6" fill="#d9846c" opacity=".3"/>
      <path d="M364 174 Q 387 200 411 174 Q 388 182 364 174 Z" fill="#6b2b25"/>
      <path d="M368 176 Q 388 183 407 176 L 405 181 Q 388 188 370 181 Z" fill="#fff"/>
    </g>
    <g class="nati__arm">
      <path d="M326 246 Q 276 240 232 248" stroke="#26221f" stroke-width="30" stroke-linecap="round" fill="none"/>
      <path d="M240 234 L 243 261" stroke="#141110" stroke-width="2"/>
      <g class="nati__chicken">
        <path d="M222 246 L 196 248" stroke="#f1e6d0" stroke-width="7" stroke-linecap="round"/>
        <path class="nati__meat" d="M200 248 C 200 239 191 235 180 236 C 168 238 162 245 164 253 C 166 261 176 262 186 258 C 194 255 200 253 200 248 Z" fill="#c46f2c"/>
        <path class="nati__shine" d="M174 243 C 179 240 185 240 189 243" stroke="#e7a45c" stroke-width="3" fill="none" stroke-linecap="round"/>
      </g>
      <path d="M212 234 C 226 232 236 238 236 248 C 236 258 226 264 214 262 C 206 260 204 252 206 246 C 206 240 208 235 212 234 Z" fill="#d09b77"/>
      <path d="M210 244 h 11 M209 251 h 12" stroke="#a8724f" stroke-width="1.6" stroke-linecap="round"/>
    </g>`;

  const egg = document.createElement("div");
  egg.className = "egg";
  egg.setAttribute("aria-hidden", "true");
  egg.innerHTML = `
    <svg viewBox="0 0 520 300" class="egg__scene">
      <g class="egg__lily"><svg x="20" y="135" width="176" height="165" viewBox="0 0 160 150">${lily}</svg></g>
      <g class="egg__nati">${nati}</g>
      <path class="egg__heart" d="M150 150 C 150 142 160 140 163 147 C 166 140 176 142 176 150 C 176 158 166 162 163 167 C 160 162 150 158 150 150 Z" fill="#d77486" opacity="0"/>
    </svg>
    <span class="egg__woof">woof!</span>`;
  stage.appendChild(egg);

  const q = (s) => egg.querySelector(s);
  const qa = (s) => egg.querySelectorAll(s);
  const woof = q(".egg__woof");
  gsap.set(egg, { autoAlpha: 0 });
  gsap.set(q(".egg__lily"), { y: 175 });
  gsap.set(q(".egg__nati"), { y: 240 });
  gsap.set(q(".nati__arm"), { rotation: -48, svgOrigin: "326 246" });

  const tl = gsap.timeline({ paused: true, onComplete: () => { gsap.set(egg, { autoAlpha: 0 }); egg.classList.remove("is-up"); } });
  tl.set(egg, { autoAlpha: 1 })
    .call(() => egg.classList.add("is-up"))
    .to(q(".egg__lily"), { y: 0, duration: 0.5, ease: "back.out(1.5)" }, 0)
    .call(() => woof.classList.add("is-up"), null, 0.35)
    .to(q(".egg__nati"), { y: 0, duration: 0.7, ease: "power3.out" }, 0.7)
    .to(q(".nati__head"), { rotation: -7, svgOrigin: "389 200", duration: 0.5, ease: "power2.out" }, 1.1)
    // he holds it out; she looks at it
    .to(q(".nati__arm"), { rotation: 0, duration: 0.65, ease: "back.out(1.2)" }, 1.3)
    .to(qa(".lily__look"), { x: 2.6, duration: 0.3 }, 1.5)
    .to(q(".lily__ear--l"), { rotation: -8, transformOrigin: "60% 100%", duration: 0.2, yoyo: true, repeat: 1 }, 1.6)
    // she leans in, he reaches over: two bites
    .call(() => woof.classList.remove("is-up"), null, 2.0)
    .to(q(".egg__lily"), { x: 16, y: -2, duration: 0.3, ease: "power2.out" }, 2.0)
    .to(q(".nati__arm"), { x: -26, y: 4, duration: 0.3, ease: "power2.out" }, 2.0)
    .set(q(".lily__smile"), { opacity: 0 }, 2.3).set(q(".lily__chomp"), { opacity: 1 }, 2.3)
    .set(q(".lily__smile"), { opacity: 1 }, 2.45).set(q(".lily__chomp"), { opacity: 0 }, 2.45)
    .to(q(".nati__meat"), { scale: 0.62, transformOrigin: "100% 50%", duration: 0.1 }, 2.45)
    .set(q(".nati__shine"), { opacity: 0 }, 2.45)
    .set(q(".lily__smile"), { opacity: 0 }, 2.65).set(q(".lily__chomp"), { opacity: 1 }, 2.65)
    .set(q(".lily__smile"), { opacity: 1 }, 2.8).set(q(".lily__chomp"), { opacity: 0 }, 2.8)
    .to(q(".nati__meat"), { scale: 0, duration: 0.1 }, 2.8)
    // happy dog, happy Nati
    .set(qa(".lily__eye"), { opacity: 0 }, 2.95).set(q(".lily__happy"), { opacity: 1 }, 2.95)
    .fromTo(q(".egg__heart"), { opacity: 0, scale: 0.3, x: 0, y: 0, svgOrigin: "163 156" }, { opacity: 1, scale: 1, duration: 0.35, ease: "back.out(2)" }, 3.0)
    .to(q(".egg__heart"), { y: -40, opacity: 0, duration: 1.3, ease: "power1.in" }, 3.4)
    .to(q(".egg__lily"), { x: 0, y: 0, duration: 0.4, ease: "power2.inOut" }, 3.1)
    .to(q(".nati__arm"), { x: 0, y: 0, rotation: -48, duration: 0.6, ease: "power2.in" }, 3.2)
    // and back down, five seconds after she came up
    .to(q(".egg__nati"), { y: 240, duration: 0.5, ease: "power2.in" }, 5.0)
    .to(q(".egg__lily"), { y: 175, duration: 0.42, ease: "power2.in" }, 5.15)
    .set(qa(".lily__eye"), { opacity: 1 }).set(q(".lily__happy"), { opacity: 0 })
    .set(qa(".lily__look"), { x: 0 }).set(q(".nati__head"), { rotation: 0 })
    .set(q(".nati__meat"), { scale: 1 }).set(q(".nati__shine"), { opacity: 1 });

  // With reduced motion: the moment itself, held still for five seconds, then gone.
  const still = () => {
    gsap.set(egg, { autoAlpha: 1 });
    gsap.set([q(".egg__lily"), q(".egg__nati"), q(".nati__arm")], { x: 0, y: 0, rotation: 0 });
    gsap.set(qa(".lily__look"), { x: 2.6 });
    woof.classList.add("is-up");
    setTimeout(() => {
      gsap.set(egg, { autoAlpha: 0 });
      woof.classList.remove("is-up");
      gsap.set(q(".egg__lily"), { y: 175 }); gsap.set(q(".egg__nati"), { y: 240 }); gsap.set(q(".nati__arm"), { rotation: -48 });
    }, 5000);
  };

  // Five taps inside a second.
  let taps = [];
  mark.addEventListener("pointerdown", () => {
    const now = performance.now();
    taps = [...taps.filter((t) => now - t < 1000), now];
    if (taps.length < 5 || tl.isActive()) return;
    taps = [];
    if (reduce) still(); else tl.restart();
  });
  window.__lily = () => (reduce ? still() : tl.restart());
})();
