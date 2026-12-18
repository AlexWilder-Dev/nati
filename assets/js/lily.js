/*
 * Easter egg: tap the big NATI’S on the opening five times inside a second. Lily the pomsky pops up
 * from the bottom of the screen and says woof, then Nati, dressed as Karl Lagerfeld, rises beside her
 * and hands her a piece of chicken. Two bites, a happy face and a heart, and after about five seconds they both go back down.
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

  // Nati, from his photographs (the grey crop and receding temples, the long face and strong nose, deep
  // smile lines, salt-and-pepper stubble, the big crinkly grin), dressed as Karl Lagerfeld: black jacket,
  // the tall white collar, skinny black tie and pin, a brooch, white cuffs, fingerless gloves, and the
  // dark glasses, slid down his nose so his eyes still smile over them. His arm is its own group so it
  // can reach.
  const nati = `
    <path d="M284 300 C 286 256 304 231 346 223 L 432 223 C 474 231 492 256 494 300 Z" fill="#1b1918"/>
    <path d="M368 224 L 389 294 L 410 224 Z" fill="#f6f4f0"/>
    <path d="M384 236 L 394 236 L 397 300 L 381 300 Z" fill="#0d0c0c"/>
    <path d="M383 226 L 395 226 L 393 238 L 385 238 Z" fill="#0d0c0c"/>
    <rect x="379" y="262" width="20" height="3" rx="1.5" fill="#d9d6d0"/>
    <path d="M344 224 L 370 224 L 389 294 L 377 294 L 356 254 L 340 250 L 350 240 Z" fill="#262322"/>
    <path d="M434 224 L 408 224 L 389 294 L 401 294 L 422 254 L 438 250 L 428 240 Z" fill="#262322"/>
    <path d="M350 240 L 340 250 M428 240 L 438 250" stroke="#0f0e0e" stroke-width="1.6"/>
    <g class="nati__brooch"><g fill="#f7f5f1" stroke="#cfc9c0" stroke-width=".8"><circle cx="359" cy="256.5" r="3.6"/><circle cx="364.2" cy="260.3" r="3.6"/><circle cx="362.2" cy="266.4" r="3.6"/><circle cx="355.8" cy="266.4" r="3.6"/><circle cx="353.8" cy="260.3" r="3.6"/></g><circle cx="359" cy="262" r="3.4" fill="#ffffff" stroke="#d6d0c8" stroke-width=".8"/><path d="M357.6 261.2 q1.4 -1.6 2.8 0 q-1.4 1.6 -2.8 0" fill="none" stroke="#cfc9c0" stroke-width=".7"/></g>
    <path d="M432 268 L 452 266" stroke="#0f0e0e" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M362 232 L 361 194 Q 375 203 384 202 L 389 222 L 394 202 Q 403 203 417 194 L 416 232 Q 389 240 362 232 Z" fill="#f6f4f0"/>
    <path d="M362 232 Q 389 240 416 232" stroke="#d9d4cc" stroke-width="1.6" fill="none"/>
    <path d="M384 202 L 389 222 L 394 202" stroke="#cfc9c0" stroke-width="1.4" fill="none" stroke-linejoin="round"/>
    <g class="nati__head">
      <ellipse cx="341" cy="148" rx="9.5" ry="15.5" fill="#c4886a"/><ellipse cx="437" cy="148" rx="9.5" ry="15.5" fill="#c4886a"/>
      <path d="M339 142 Q 343 148 341 156 M439 142 Q 435 148 437 156" stroke="#9e6a4e" stroke-width="1.6" fill="none" stroke-linecap="round"/>
      <path d="M389 84 C 420 84 435 108 435 140 C 435 168 428 190 414 202 C 405 209 397 212 389 212 C 381 212 373 209 364 202 C 350 190 343 168 343 140 C 343 108 358 84 389 84 Z" fill="#cf9875"/>
      <path d="M347 156 C 349 182 364 206 389 212 C 414 206 429 182 431 156 C 428 170 421 180 415 184 C 413 194 404 200 389 202 C 374 200 365 194 363 184 C 357 180 350 170 347 156 Z" fill="#8c857f" opacity=".5"/>
      <g fill="#efebe6" opacity=".8"><circle cx="372.9" cy="200.9" r="0.7"/><circle cx="362.2" cy="188.0" r="0.8"/><circle cx="352.0" cy="167.3" r="0.6"/><circle cx="391.1" cy="204.1" r="0.6"/><circle cx="429.3" cy="162.5" r="0.7"/><circle cx="359.8" cy="182.9" r="0.7"/><circle cx="379.8" cy="203.9" r="0.8"/><circle cx="353.8" cy="180.7" r="0.7"/><circle cx="393.2" cy="204.6" r="0.6"/><circle cx="377.1" cy="204.6" r="0.7"/><circle cx="427.4" cy="164.3" r="0.7"/><circle cx="355.5" cy="176.0" r="0.6"/><circle cx="399.4" cy="205.5" r="0.8"/><circle cx="417.6" cy="182.4" r="0.7"/><circle cx="401.9" cy="200.0" r="0.8"/><circle cx="374.9" cy="200.0" r="0.8"/><circle cx="380.7" cy="208.1" r="0.6"/><circle cx="391.2" cy="207.3" r="0.8"/><circle cx="383.4" cy="203.9" r="0.6"/><circle cx="396.0" cy="205.7" r="0.6"/><circle cx="382.3" cy="206.5" r="0.8"/><circle cx="355.9" cy="186.8" r="0.7"/><circle cx="423.6" cy="180.4" r="0.7"/><circle cx="387.2" cy="207.8" r="0.8"/><circle cx="405.7" cy="204.2" r="0.6"/><circle cx="426.1" cy="170.3" r="0.8"/><circle cx="394.0" cy="207.9" r="0.7"/><circle cx="357.2" cy="180.3" r="0.7"/><circle cx="353.1" cy="169.2" r="0.6"/><circle cx="382.5" cy="206.1" r="0.8"/><circle cx="393.5" cy="207.0" r="0.6"/><circle cx="351.2" cy="167.1" r="0.6"/><circle cx="375.8" cy="201.8" r="0.7"/><circle cx="354.5" cy="178.0" r="0.7"/><circle cx="429.7" cy="164.2" r="0.7"/><circle cx="408.6" cy="200.7" r="0.7"/><circle cx="358.7" cy="184.8" r="0.7"/><circle cx="396.1" cy="205.1" r="0.7"/><circle cx="414.0" cy="197.2" r="0.8"/><circle cx="353.3" cy="170.6" r="0.8"/><circle cx="352.1" cy="170.8" r="0.8"/><circle cx="358.9" cy="184.8" r="0.7"/><circle cx="415.9" cy="184.0" r="0.7"/><circle cx="373.6" cy="202.2" r="0.8"/><circle cx="371.1" cy="171.5" r="0.6"/><circle cx="401.2" cy="169.0" r="0.7"/><circle cx="404.4" cy="171.4" r="0.7"/><circle cx="403.5" cy="169.7" r="0.8"/><circle cx="384.4" cy="170.1" r="0.8"/><circle cx="407.0" cy="170.9" r="0.7"/><circle cx="384.0" cy="170.2" r="0.6"/><circle cx="380.9" cy="168.7" r="0.6"/><circle cx="374.7" cy="171.8" r="0.8"/></g>
      <path d="M342 140 C 337 104 356 78 389 78 C 422 78 441 104 436 140 L 432 140 C 431 126 428 116 423 109 C 419 103 410 100 401 102 C 395 103 391 105 389 107 C 387 105 383 103 377 102 C 368 100 359 103 355 109 C 350 116 347 126 346 140 Z" fill="#6c6662"/>
      <path d="M342 140 C 341 128 343 118 347 110 L 350 112 C 347 120 346 130 346 140 Z M436 140 C 437 128 435 118 431 110 L 428 112 C 431 120 432 130 432 140 Z" fill="#9c9691"/>
      <g fill="#b8b2ad" opacity=".7"><circle cx="367.3" cy="98.2" r="1"/><circle cx="423.9" cy="104.0" r="1"/><circle cx="381.2" cy="93.2" r="0.8"/><circle cx="391.2" cy="92.1" r="1.1"/><circle cx="366.4" cy="92.8" r="1.1"/><circle cx="420.4" cy="107.9" r="1.1"/><circle cx="386.6" cy="98.8" r="0.8"/><circle cx="421.0" cy="111.1" r="0.8"/><circle cx="409.0" cy="100.7" r="0.8"/><circle cx="412.8" cy="94.6" r="0.8"/><circle cx="366.7" cy="100.4" r="1"/><circle cx="396.5" cy="92.4" r="1.1"/><circle cx="364.1" cy="99.2" r="1"/><circle cx="386.8" cy="87.5" r="1"/><circle cx="407.4" cy="89.8" r="1"/><circle cx="404.7" cy="93.4" r="1"/><circle cx="410.5" cy="96.2" r="1"/><circle cx="379.4" cy="86.8" r="0.8"/><circle cx="423.5" cy="103.4" r="1"/><circle cx="373.6" cy="85.9" r="0.8"/><circle cx="378.1" cy="92.0" r="0.8"/><circle cx="373.9" cy="85.4" r="1.1"/><circle cx="355.1" cy="110.9" r="1"/><circle cx="386.6" cy="91.9" r="1.1"/><circle cx="399.5" cy="88.4" r="0.8"/><circle cx="408.5" cy="90.1" r="1.1"/></g>
      <path d="M372 113 Q 389 109 406 113" stroke="#b07a5c" stroke-width="1.3" fill="none" opacity=".55" stroke-linecap="round"/>
      <path d="M353 125 Q 365 117 379 122 L 378 127 Q 366 123 355 129 Z" fill="#2c2826"/>
      <path d="M425 125 Q 413 117 399 122 L 400 127 Q 412 123 423 129 Z" fill="#2c2826"/>
      <g fill="none" stroke-linecap="round">
        <path d="M357 139 Q 366 131 376 139" stroke="#241c1a" stroke-width="3.2"/>
        <path d="M402 139 Q 411 131 421 139" stroke="#241c1a" stroke-width="3.2"/>
        <path d="M352 137 l-6 -3 M352 141 l-6 1 M426 137 l6 -3 M426 141 l6 1" stroke="#a06a4e" stroke-width="1.5"/>
        <path d="M371 167 Q 360 176 364 189 M407 167 Q 418 176 414 189" stroke="#9a6447" stroke-width="2.2"/>
        <path d="M391 127 Q 390 146 384 160 Q 381 166 386 168 Q 390 171 395 168 Q 400 166 398 161" stroke="#8b593f" stroke-width="2.3"/>
      </g>
      <path d="M392 128 Q 392 146 388 158 Q 393 158 397 161 Q 394 146 392 128 Z" fill="#b97f5e" opacity=".55"/>
      <g class="nati__shades">
        <path d="M352 146 L 381 146 Q 382 160 368 160 Q 354 160 352 146 Z M397 146 L 426 146 Q 424 160 410 160 Q 396 160 397 146 Z" fill="#111010"/>
        <path d="M381 148 Q 389 144 397 148" stroke="#111010" stroke-width="2.2" fill="none"/>
        <path d="M352 147 L 343 144 M426 147 L 435 144" stroke="#111010" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M357 149 L 364 149 M402 149 L 409 149" stroke="#5b5857" stroke-width="1.6" stroke-linecap="round"/>
      </g>
      <path d="M368 172 Q 378 166 389 169 Q 400 166 410 172 Q 400 172 389 174 Q 378 172 368 172 Z" fill="#8c857f" opacity=".6"/>
      <ellipse cx="358" cy="167" rx="8" ry="5" fill="#d9846c" opacity=".3"/><ellipse cx="420" cy="167" rx="8" ry="5" fill="#d9846c" opacity=".3"/>
      <path d="M366 175 Q 389 203 412 175 Q 389 183 366 175 Z" fill="#5e2521"/>
      <path d="M369 177 Q 389 184 409 177 L 407 183 Q 389 190 371 183 Z" fill="#fff"/>
    </g>
    <g class="nati__arm">
      <path d="M326 246 Q 276 240 240 248" stroke="#1b1918" stroke-width="30" stroke-linecap="round" fill="none"/>
      <path d="M246 236 L 248 260" stroke="#0f0e0e" stroke-width="1.8"/>
      <path d="M236 235 L 245 234 L 247 261 L 238 262 Z" fill="#f6f4f0"/>
      <circle cx="241" cy="248" r="1.8" fill="#bdb8b0"/>
      <g class="nati__chicken">
        <path d="M222 246 L 196 248" stroke="#f1e6d0" stroke-width="7" stroke-linecap="round"/>
        <path class="nati__meat" d="M200 248 C 200 239 191 235 180 236 C 168 238 162 245 164 253 C 166 261 176 262 186 258 C 194 255 200 253 200 248 Z" fill="#c46f2c"/>
        <path class="nati__shine" d="M174 243 C 179 240 185 240 189 243" stroke="#e7a45c" stroke-width="3" fill="none" stroke-linecap="round"/>
      </g>
      <path d="M213 235 C 226 233 237 238 237 248 C 237 258 227 263 215 262 C 208 260 206 253 207 247 C 207 241 209 236 213 235 Z" fill="#141212"/>
      <g fill="#cf9875"><ellipse cx="207" cy="241" rx="3.4" ry="2.7"/><ellipse cx="206" cy="247.4" rx="3.4" ry="2.7"/><ellipse cx="207" cy="253.8" rx="3.4" ry="2.7"/></g>
      <g fill="#3b3735"><circle cx="222" cy="242" r="1.2"/><circle cx="227" cy="242" r="1.2"/><circle cx="222" cy="247" r="1.2"/><circle cx="227" cy="247" r="1.2"/></g>
      <path d="M209.6 244.6 v5.6" stroke="#e2dfda" stroke-width="2.2" stroke-linecap="round"/>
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
