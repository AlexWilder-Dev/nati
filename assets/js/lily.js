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

  // Nati, from his photographs: the short dark crop going grey at the sides, receding at the temples;
  // the long face, strong nose and deep smile lines; narrowed brown eyes with crow's feet; the big grin;
  // salt-and-pepper stubble; and his black double-breasted chef's jacket over a white shirt collar.
  // His arm is its own group so it can reach.
  const nati = `
    <path d="M286 300 C 288 258 304 232 344 224 L 432 224 C 472 232 490 258 492 300 Z" fill="#26221f"/>
    <path d="M396 252 Q 400 276 396 300" stroke="#141110" stroke-width="2" fill="none"/>
    <g fill="#cfc9c0"><circle cx="410" cy="262" r="2.6"/><circle cx="410" cy="284" r="2.6"/><circle cx="440" cy="262" r="2.6"/><circle cx="440" cy="284" r="2.6"/></g>
    <path d="M372 194 L 372 230 Q 389 238 406 230 L 406 194 Z" fill="#b57b5b"/>
    <path d="M350 223 L 369 217 L 362 238 Z M428 223 L 409 217 L 416 238 Z" fill="#332e2b"/>
    <path d="M372 228 L 389 252 L 406 228 Q 389 238 372 228 Z" fill="#f4f0ea"/>
    <path d="M368 219 L 389 239 L 379 251 L 360 231 Z M410 219 L 389 239 L 399 251 L 418 231 Z" fill="#f8f5f0"/>
    <path d="M389 239 L 379 251 M389 239 L 399 251" stroke="#d8d2ca" stroke-width="1.2"/>
    <g class="nati__head">
      <ellipse cx="342" cy="146" rx="9.5" ry="16" fill="#c4866a"/><ellipse cx="436" cy="146" rx="9.5" ry="16" fill="#c4866a"/>
      <path d="M339 139 Q 344 146 341 155 M439 139 Q 434 146 437 155" stroke="#9e6a4e" stroke-width="1.6" fill="none" stroke-linecap="round"/>
      <path d="M389 82 C 419 82 434 104 434 136 C 434 160 430 178 422 192 C 412 207 400 214 389 214 C 378 214 366 207 356 192 C 348 178 344 160 344 136 C 344 104 359 82 389 82 Z" fill="#cb8e6b"/>
      <path d="M346 160 C 348 182 360 204 389 214 C 418 204 430 182 432 160 C 428 174 421 184 415 188 C 413 197 404 203 389 205 C 374 203 365 197 363 188 C 357 184 350 174 346 160 Z" fill="#8d8680" opacity=".45"/>
      <g fill="#efebe6" opacity=".75"><circle cx="361.9" cy="187.6" r="0.6"/><circle cx="400.2" cy="202.8" r="0.6"/><circle cx="354.1" cy="176.4" r="0.7"/><circle cx="383.9" cy="205.5" r="0.7"/><circle cx="353.5" cy="178.0" r="0.6"/><circle cx="356.0" cy="182.7" r="0.6"/><circle cx="395.4" cy="206.8" r="0.8"/><circle cx="351.9" cy="172.3" r="0.6"/><circle cx="394.1" cy="206.0" r="0.8"/><circle cx="377.1" cy="208.1" r="0.6"/><circle cx="420.3" cy="190.9" r="0.8"/><circle cx="383.9" cy="205.3" r="0.7"/><circle cx="384.0" cy="208.2" r="0.6"/><circle cx="421.7" cy="180.8" r="0.8"/><circle cx="357.7" cy="186.8" r="0.7"/><circle cx="373.1" cy="205.3" r="0.6"/><circle cx="372.6" cy="202.7" r="0.8"/><circle cx="357.2" cy="184.5" r="0.8"/><circle cx="399.8" cy="209.1" r="0.7"/><circle cx="408.1" cy="204.2" r="0.8"/><circle cx="374.8" cy="202.5" r="0.6"/><circle cx="371.0" cy="199.4" r="0.7"/><circle cx="418.6" cy="190.2" r="0.6"/><circle cx="356.9" cy="183.4" r="0.7"/><circle cx="362.5" cy="193.4" r="0.8"/><circle cx="356.6" cy="187.6" r="0.6"/><circle cx="363.6" cy="194.1" r="0.7"/><circle cx="419.2" cy="193.0" r="0.6"/><circle cx="423.6" cy="177.1" r="0.6"/><circle cx="366.6" cy="199.2" r="0.8"/><circle cx="429.3" cy="166.2" r="0.8"/><circle cx="406.3" cy="205.6" r="0.6"/><circle cx="410.0" cy="202.0" r="0.6"/><circle cx="405.8" cy="201.4" r="0.8"/><circle cx="406.3" cy="201.1" r="0.8"/><circle cx="350.3" cy="170.6" r="0.7"/><circle cx="359.8" cy="185.5" r="0.6"/><circle cx="360.5" cy="186.8" r="0.8"/><circle cx="379.5" cy="208.5" r="0.6"/><circle cx="391.0" cy="210.6" r="0.7"/><circle cx="415.6" cy="193.7" r="0.8"/><circle cx="353.0" cy="176.4" r="0.7"/><circle cx="424.6" cy="183.7" r="0.7"/><circle cx="362.8" cy="190.4" r="0.7"/><circle cx="414.5" cy="189.2" r="0.7"/><circle cx="417.9" cy="190.4" r="0.7"/></g>
      <path d="M343 134 C 339 100 358 76 389 76 C 420 76 439 100 435 134 L 431 134 C 430 120 427 110 422 104 C 416 98 408 96 400 97 C 394 98 391 99 389 99 C 387 99 384 98 378 97 C 370 96 362 98 356 104 C 351 110 348 120 347 134 Z" fill="#3f3a37"/>
      <path d="M343 134 C 342 124 344 114 348 107 L 351 109 C 348 117 347 126 347 134 Z M435 134 C 436 124 434 114 430 107 L 427 109 C 430 117 431 126 431 134 Z" fill="#8a847f"/>
      <g fill="#a7a19c" opacity=".75"><circle cx="391.7" cy="91.0" r="0.7"/><circle cx="424.5" cy="101.0" r="0.7"/><circle cx="410.2" cy="92.5" r="1.0"/><circle cx="416.6" cy="92.9" r="0.9"/><circle cx="361.2" cy="95.3" r="0.7"/><circle cx="429.2" cy="109.0" r="1.0"/><circle cx="421.5" cy="101.7" r="0.9"/><circle cx="379.7" cy="88.1" r="0.7"/><circle cx="348.3" cy="124.1" r="0.9"/><circle cx="365.7" cy="98.5" r="1.0"/><circle cx="423.5" cy="98.2" r="0.7"/><circle cx="414.9" cy="99.4" r="0.9"/><circle cx="355.9" cy="111.1" r="0.7"/><circle cx="370.0" cy="82.8" r="1.0"/><circle cx="377.6" cy="82.6" r="0.9"/><circle cx="371.5" cy="91.0" r="0.7"/><circle cx="384.1" cy="96.5" r="1.0"/><circle cx="352.4" cy="108.7" r="0.7"/><circle cx="355.1" cy="109.2" r="1.0"/><circle cx="346.0" cy="127.4" r="1.0"/><circle cx="427.8" cy="108.8" r="0.7"/><circle cx="391.8" cy="90.3" r="0.9"/><circle cx="360.4" cy="92.6" r="0.9"/><circle cx="361.8" cy="94.0" r="1.0"/><circle cx="408.6" cy="89.9" r="0.7"/><circle cx="392.6" cy="92.2" r="0.9"/><circle cx="373.7" cy="81.7" r="0.9"/><circle cx="424.2" cy="100.1" r="0.9"/><circle cx="410.1" cy="89.2" r="1.0"/><circle cx="348.9" cy="123.7" r="1.0"/><circle cx="376.4" cy="85.5" r="1.0"/><circle cx="384.8" cy="97.6" r="0.9"/><circle cx="426.4" cy="108.4" r="0.9"/><circle cx="357.6" cy="98.0" r="0.9"/></g>
      <path d="M371 107 Q 389 103 407 107 M375 113 Q 389 110 403 113" stroke="#a86f52" stroke-width="1.1" fill="none" opacity=".5" stroke-linecap="round"/>
      <path d="M354 122 C 360 117 370 116 379 120 L 378 124.5 C 370 121 361 122 355 126 Z" fill="#2b2523"/>
      <path d="M424 122 C 418 117 408 116 399 120 L 400 124.5 C 408 121 417 122 423 126 Z" fill="#2b2523"/>
      <g class="nati__eyes">
        <path d="M358 135 Q 367 130 376 134.5 Q 367 137 358 135 Z" fill="#f2ebe4"/>
        <path d="M402 134.5 Q 411 130 420 135 Q 411 137 402 134.5 Z" fill="#f2ebe4"/>
        <ellipse cx="366" cy="133.6" rx="3.2" ry="2.5" fill="#3a2418"/><ellipse cx="410" cy="133.6" rx="3.2" ry="2.5" fill="#3a2418"/>
        <circle cx="365" cy="132.8" r=".9" fill="#fff" opacity=".85"/><circle cx="409" cy="132.8" r=".9" fill="#fff" opacity=".85"/>
        <g fill="none" stroke-linecap="round">
          <path d="M357 135.5 Q 367 128 377 134" stroke="#241a17" stroke-width="2.8"/>
          <path d="M401 134 Q 411 128 421 135.5" stroke="#241a17" stroke-width="2.8"/>
          <path d="M358.5 135.6 Q 367 137.6 375.5 135 M402.5 135 Q 411 137.6 419.5 135.6" stroke="#8e5a40" stroke-width="1.3"/>
          <path d="M359 140 Q 367 144 375 140 M403 140 Q 411 144 419 140" stroke="#a46c50" stroke-width="1.3" opacity=".7"/>
          <path d="M355 133 l-6 -3 M355 136.5 l-6.5 .5 M355.5 140 l-5.5 3 M423 133 l6 -3 M423 136.5 l6.5 .5 M422.5 140 l5.5 3" stroke="#a06a4e" stroke-width="1.3"/>
        </g>
      </g>
      <path d="M392 124 Q 394 144 398 157 Q 393 155 390 153 Q 390 138 392 124 Z" fill="#b47859" opacity=".5"/>
      <g fill="none" stroke="#8a573e" stroke-width="2.2" stroke-linecap="round">
        <path d="M390 126 Q 389 145 383 157"/>
        <path d="M383 157 Q 376 161 379 167 Q 382 171 387 169 Q 389 171 392 169 Q 397 171 400 166 Q 402 160 396 157"/>
      </g>
      <ellipse cx="383.5" cy="166.5" rx="2.4" ry="1.3" fill="#6a3b2a"/><ellipse cx="395.5" cy="166.5" rx="2.4" ry="1.3" fill="#6a3b2a"/>
      <path d="M376 163 Q 362 171 364 189 M402 163 Q 416 171 414 189" stroke="#97604a" stroke-width="2.3" fill="none" stroke-linecap="round"/>
      <ellipse cx="357" cy="157" rx="8" ry="5" fill="#d47a62" opacity=".28"/><ellipse cx="421" cy="157" rx="8" ry="5" fill="#d47a62" opacity=".28"/>
      <path d="M370 175 Q 380 170 389 172 Q 398 170 408 175 Q 398 174.5 389 176.5 Q 380 174.5 370 175 Z" fill="#a39c96" opacity=".6"/>
      <g fill="#efebe6" opacity=".7"><circle cx="400.1" cy="173.3" r="0.7"/><circle cx="375.9" cy="174.0" r="0.6"/><circle cx="400.0" cy="172.3" r="0.6"/><circle cx="393.3" cy="172.2" r="0.6"/><circle cx="398.3" cy="175.9" r="0.7"/><circle cx="383.6" cy="172.0" r="0.6"/><circle cx="384.6" cy="172.4" r="0.7"/><circle cx="387.7" cy="174.2" r="0.6"/><circle cx="371.9" cy="173.4" r="0.7"/><circle cx="371.4" cy="172.4" r="0.7"/></g>
      <path d="M366 180 Q 389 204 412 180 Q 389 186 366 180 Z" fill="#5e2521"/>
      <path d="M369 181.5 Q 389 188 409 181.5 L 407.5 187 Q 389 193 370.5 187 Z" fill="#fbf8f2"/>
      <path d="M365 179.5 Q 389 185 413 179.5" stroke="#9b5a47" stroke-width="1.4" fill="none" stroke-linecap="round"/>
    </g>
    <g class="nati__arm">
      <path d="M326 246 Q 276 240 232 248" stroke="#26221f" stroke-width="30" stroke-linecap="round" fill="none"/>
      <path d="M240 234 L 243 261" stroke="#141110" stroke-width="2"/>
      <g class="nati__chicken">
        <path d="M222 246 L 196 248" stroke="#f1e6d0" stroke-width="7" stroke-linecap="round"/>
        <path class="nati__meat" d="M200 248 C 200 239 191 235 180 236 C 168 238 162 245 164 253 C 166 261 176 262 186 258 C 194 255 200 253 200 248 Z" fill="#c46f2c"/>
        <path class="nati__shine" d="M174 243 C 179 240 185 240 189 243" stroke="#e7a45c" stroke-width="3" fill="none" stroke-linecap="round"/>
      </g>
      <path d="M212 234 C 226 232 236 238 236 248 C 236 258 226 264 214 262 C 206 260 204 252 206 246 C 206 240 208 235 212 234 Z" fill="#cb8e6b"/>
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
