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
    <path d="M30 149 H130 V330 H30 Z" fill="#eceae6"/>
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

  // Nati, kept as simple as Lily: his short dark crop going grey at the sides, the long face, strong
  // nose and big grin, smiling eyes, a shadow of stubble, and his black chef's jacket over a white
  // shirt collar. His arm is its own group so it can reach.
  const nati = `
    <path d="M286 299 H492 V560 H286 Z" fill="#26221f"/>
    <path d="M286 300 C 288 258 304 232 344 224 L 432 224 C 472 232 490 258 492 300 Z" fill="#26221f"/>
    <path d="M396 252 Q 400 276 396 300" stroke="#141110" stroke-width="2" fill="none"/>
    <g fill="#cfc9c0"><circle cx="410" cy="262" r="2.6"/><circle cx="410" cy="284" r="2.6"/><circle cx="440" cy="262" r="2.6"/><circle cx="440" cy="284" r="2.6"/></g>
    <path d="M372 194 L 372 230 Q 389 238 406 230 L 406 194 Z" fill="#b57b5b"/>
    <path d="M350 223 L 369 217 L 362 238 Z M428 223 L 409 217 L 416 238 Z" fill="#332e2b"/>
    <path d="M372 228 L 389 252 L 406 228 Q 389 238 372 228 Z" fill="#f4f0ea"/>
    <path d="M368 219 L 389 239 L 379 251 L 360 231 Z M410 219 L 389 239 L 399 251 L 418 231 Z" fill="#f8f5f0"/>
    <path d="M389 239 L 379 251 M389 239 L 399 251" stroke="#d8d2ca" stroke-width="1.2"/>
    <g class="nati__head">
      <ellipse cx="342" cy="146" rx="9.5" ry="15" fill="#c4866a"/><ellipse cx="436" cy="146" rx="9.5" ry="15" fill="#c4866a"/>
      <path d="M389 82 C 419 82 434 104 434 136 C 434 160 430 178 422 192 C 412 207 400 214 389 214 C 378 214 366 207 356 192 C 348 178 344 160 344 136 C 344 104 359 82 389 82 Z" fill="#cd916d"/>
      <path d="M346 158 C 349 182 362 205 389 214 C 416 205 429 182 432 158 C 427 176 419 187 411 192 C 405 199 397 202 389 202 C 381 202 373 199 367 192 C 359 187 351 176 346 158 Z" fill="#8f8882" opacity=".42"/>
      <path d="M343 134 C 339 100 358 76 389 76 C 420 76 439 100 435 134 L 431 134 C 430 120 427 110 422 104 C 416 98 408 96 400 97 C 394 98 391 99 389 99 C 387 99 384 98 378 97 C 370 96 362 98 356 104 C 351 110 348 120 347 134 Z" fill="#3f3a37"/>
      <path d="M343 134 C 342 124 344 114 348 107 L 351 109 C 348 117 347 126 347 134 Z M435 134 C 436 124 434 114 430 107 L 427 109 C 430 117 431 126 431 134 Z" fill="#8a847f"/>
      <g fill="#a7a19c" opacity=".75"><circle cx="391.7" cy="91.0" r="0.7"/><circle cx="424.5" cy="101.0" r="0.7"/><circle cx="410.2" cy="92.5" r="1.0"/><circle cx="416.6" cy="92.9" r="0.9"/><circle cx="361.2" cy="95.3" r="0.7"/><circle cx="429.2" cy="109.0" r="1.0"/><circle cx="421.5" cy="101.7" r="0.9"/><circle cx="379.7" cy="88.1" r="0.7"/><circle cx="348.3" cy="124.1" r="0.9"/><circle cx="365.7" cy="98.5" r="1.0"/><circle cx="423.5" cy="98.2" r="0.7"/><circle cx="414.9" cy="99.4" r="0.9"/><circle cx="355.9" cy="111.1" r="0.7"/><circle cx="370.0" cy="82.8" r="1.0"/><circle cx="377.6" cy="82.6" r="0.9"/><circle cx="371.5" cy="91.0" r="0.7"/><circle cx="384.1" cy="96.5" r="1.0"/><circle cx="352.4" cy="108.7" r="0.7"/><circle cx="355.1" cy="109.2" r="1.0"/><circle cx="346.0" cy="127.4" r="1.0"/><circle cx="427.8" cy="108.8" r="0.7"/><circle cx="391.8" cy="90.3" r="0.9"/><circle cx="360.4" cy="92.6" r="0.9"/><circle cx="361.8" cy="94.0" r="1.0"/><circle cx="408.6" cy="89.9" r="0.7"/><circle cx="392.6" cy="92.2" r="0.9"/><circle cx="373.7" cy="81.7" r="0.9"/><circle cx="424.2" cy="100.1" r="0.9"/><circle cx="410.1" cy="89.2" r="1.0"/><circle cx="348.9" cy="123.7" r="1.0"/><circle cx="376.4" cy="85.5" r="1.0"/><circle cx="384.8" cy="97.6" r="0.9"/><circle cx="426.4" cy="108.4" r="0.9"/><circle cx="357.6" cy="98.0" r="0.9"/></g>
      <path d="M356 123 Q 366 116 378 120" stroke="#2f2926" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M400 120 Q 412 116 422 123" stroke="#2f2926" stroke-width="5" fill="none" stroke-linecap="round"/>
      <g class="nati__eyes">
        <ellipse cx="367" cy="136" rx="4.6" ry="4.6" fill="#2a1d17"/><ellipse cx="411" cy="136" rx="4.6" ry="4.6" fill="#2a1d17"/>
        <circle cx="368.7" cy="134.2" r="1.4" fill="#fff"/><circle cx="412.7" cy="134.2" r="1.4" fill="#fff"/>
        <path d="M361 141.5 Q 367 135 373 141.5 L 373 143 L 361 143 Z M405 141.5 Q 411 135 417 141.5 L 417 143 L 405 143 Z" fill="#cd916d"/>
        <path d="M354 133 l-5 -2.5 M354.5 137.5 l-5 1.5 M424 133 l5 -2.5 M423.5 137.5 l5 1.5" stroke="#a5694c" stroke-width="1.5" stroke-linecap="round"/>
      </g>
      <path d="M390 127 C 392 140 397 152 398 160 C 399 166 394 169 389 169 C 383 169 379 166 380 161 C 381 155 387 147 390 127 Z" fill="#bf805f"/>
      <ellipse cx="357" cy="158" rx="9" ry="6" fill="#dd7f68" opacity=".3"/><ellipse cx="421" cy="158" rx="9" ry="6" fill="#dd7f68" opacity=".3"/>
      <path d="M369 175 Q 379 168 389 170 Q 399 168 409 175 Q 389 172 369 175 Z" fill="#8f8882" opacity=".55"/>
      <path d="M364 178 Q 389 207 414 178 Q 389 185 364 178 Z" fill="#5a2420"/>
      <path d="M368 180 Q 389 187 410 180 L 408.5 185.5 Q 389 192 369.5 185.5 Z" fill="#fbf6ee"/>
      <path d="M362 176 Q 360 181 364 183 M416 176 Q 418 181 414 183" stroke="#a5694c" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".7"/>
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
  // Out of sight is further down on a phone, where the scene runs on behind the toolbar (.held, story.js).
  const deep = document.documentElement.classList.contains("held") ? 210 : 0;
  const LOW = { lily: 175 + deep, nati: 240 + deep };
  const woof = q(".egg__woof");
  gsap.set(egg, { autoAlpha: 0 });
  gsap.set(q(".egg__lily"), { y: LOW.lily });
  gsap.set(q(".egg__nati"), { y: LOW.nati });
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
    .to(q(".egg__nati"), { y: LOW.nati, duration: 0.5, ease: "power2.in" }, 5.0)
    .to(q(".egg__lily"), { y: LOW.lily, duration: 0.42, ease: "power2.in" }, 5.15)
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
      gsap.set(q(".egg__lily"), { y: LOW.lily }); gsap.set(q(".egg__nati"), { y: LOW.nati }); gsap.set(q(".nati__arm"), { rotation: -48 });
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
