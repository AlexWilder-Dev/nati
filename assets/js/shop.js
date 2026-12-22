// Nati's shop: draws the products, keeps the basket, and takes it to payment.
// Order ahead (coffee, juices, shakes, lunch boxes) and shelf items are all paid for in advance
// and collected from the counter at a time chosen here.
(async () => {
  const { HOURS, DAYS, london, mins } = window.NATI;
  const commerce = window.NATI_COMMERCE;
  const ROOT = "../";
  const STORE = "natis-basket-v3";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  let currency = "GBP";
  const money = (p) => new Intl.NumberFormat("en-GB", { style: "currency", currency, minimumFractionDigits: 2 }).format(p / 100);
  const extra = (p) => (p < 100 && currency === "GBP" ? `+${p}p` : `+${money(p)}`);

  // ---------- Products ----------
  const { products, live } = await commerce.catalogue();
  if (products[0]) currency = products[0].currency || "GBP";
  const byId = Object.fromEntries(products.map((p) => [p.id, p]));
  const chosen = Object.fromEntries(products.map((p) => [p.id, Object.fromEntries((p.choices || []).map((c) => [c.name, c.values[0][0]]))]));

  // A product whose picture is a cut-out stands on one of the café's painted walls (image.wall).
  const wallOf = (p) => (p.image ? !p.image.remote && p.image.wall : p.panel && p.panel.wall);
  const wall = (p) => (wallOf(p) ? ` on-wall ${wallOf(p)}` : "");
  const media = (p, cls) => {
    if (p.image && wallOf(p)) {
      const i = p.image;
      return `<figure class="${cls} cutout"><img src="${ROOT + esc(i.src)}" alt="${esc(i.alt)}" width="${i.w}" height="${i.h}" loading="lazy" style="--w:${i.size || "60%"};--x:${i.x || "50%"};--y:${i.y || "50%"};--turn:${i.turn || "0deg"}">${p.tag ? `<span class="tag">${esc(p.tag)}</span>` : ""}</figure>`;
    }
    if (p.image) {
      const src = p.image.remote ? p.image.src : ROOT + p.image.src;
      const webp = p.image.webp && !p.image.remote ? `<source type="image/webp" srcset="${ROOT + p.image.webp}">` : "";
      return `<figure class="${cls}${p.image.fit === "contain" ? " pack" : ""}"><picture>${webp}<img src="${esc(src)}" alt="${esc(p.image.alt)}" width="${p.image.w || ""}" height="${p.image.h || ""}" loading="lazy" style="object-position:${p.image.focus || "50% 50%"}"></picture>${p.tag ? `<span class="tag">${esc(p.tag)}</span>` : ""}</figure>`;
    }
    const panel = p.panel || { word: p.title, sub: "Nati’s" };
    return `<figure class="${cls} panel" aria-hidden="true"><span class="panel-seal"><svg viewBox="0 0 32 36"><use href="${ROOT}assets/img/mark.svg#mark"/></svg></span><span class="panel-word">${esc(panel.word)}</span><span class="panel-sub">${esc(panel.sub)}</span>${p.tag ? `<span class="tag">${esc(p.tag)}</span>` : ""}</figure>`;
  };
  const choiceUI = (p) => (p.choices || []).map((c) => `
    <div class="choice" role="radiogroup" aria-label="${esc(c.name)}" data-choice="${esc(c.name)}">
      <span class="choice-name">${esc(c.name)}</span>
      ${c.values.map(([label, delta]) => `<button type="button" class="chip" role="radio" aria-checked="${chosen[p.id][c.name] === label}" data-value="${esc(label)}">${esc(label)}${delta ? ` <small>${extra(delta)}</small>` : ""}</button>`).join("")}
    </div>`).join("");
  const priceOf = (p, row) => (p.resolve(row, chosen[p.id]) || { price: row.price }).price;
  const rowsUI = (p) => `<ul class="rows">${p.rows.map((r, i) => `
    <li${r.soldOut ? ' class="sold"' : ""}>
      <div class="row-name"><b>${esc(r.title)}</b>${r.note ? `<small>${esc(r.note)}</small>` : ""}</div>
      <span class="row-price" data-price="${i}">${money(priceOf(p, r))}</span>
      <button type="button" class="plus" data-add="${i}" aria-label="Add ${esc(r.title)}"${r.soldOut ? " disabled" : ""}>${r.soldOut ? "Sold out" : "Add"}</button>
    </li>`).join("")}</ul>`;

  const card = (p) => {
    if (p.layout === "signature") {
      const single = p.rows.length === 1;
      return `<article class="sig${wall(p)}" data-product="${esc(p.id)}">
        ${media(p, "sig-media")}
        <div class="sig-body">
          <p class="kicker">${esc(p.kicker)}</p>
          <h3>${esc(p.title)}</h3>
          <p class="sig-text">${esc(p.text)}</p>
          ${choiceUI(p)}
          ${single ? `<div class="sig-buy"><span class="sig-price" data-price="0">${money(priceOf(p, p.rows[0]))}</span><button type="button" class="add" data-add="0"${p.rows[0].soldOut ? " disabled" : ""}>${p.rows[0].soldOut ? "Sold out" : "Add to order"}</button></div>` : rowsUI(p)}
        </div>
      </article>`;
    }
    if (p.layout === "list") {
      return `<article class="lcard${wall(p)}" data-product="${esc(p.id)}">
        ${media(p, "lcard-media")}
        <div class="lcard-body">
          <p class="kicker">${esc(p.kicker)}</p>
          <h3>${esc(p.title)}</h3>
          <p class="lcard-text">${esc(p.text)}</p>
          ${choiceUI(p)}
          ${rowsUI(p)}
        </div>
      </article>`;
    }
    return `<article class="pcard${wall(p)}" data-product="${esc(p.id)}">
      ${media(p, "pcard-media")}
      <div class="pcard-body">
        <p class="kicker">${esc(p.kicker)}</p>
        <h3>${esc(p.title)}</h3>
        <p class="pcard-text">${esc(p.text)}</p>
        ${choiceUI(p)}
        ${p.rows.length > 1 ? rowsUI(p) : `<div class="sig-buy"><span class="sig-price" data-price="0">${money(priceOf(p, p.rows[0]))}</span><button type="button" class="add" data-add="0"${p.rows[0].soldOut ? " disabled" : ""}>${p.rows[0].soldOut ? "Sold out" : "Add"}</button></div>`}
      </div>
    </article>`;
  };

  for (const section of ["counter", "shelf"]) {
    const items = products.filter((p) => p.section === section);
    const sig = $(`#${section} [data-sig]`), grid = $(`#${section} [data-grid]`);
    if (sig) sig.innerHTML = items.filter((p) => p.layout === "signature").map(card).join("");
    if (grid) grid.innerHTML = items.filter((p) => p.layout !== "signature").map(card).join("");
  }
  document.body.classList.toggle("shop-live", live);

  // ---------- Tabs: narrow the shop to one kind of thing ----------
  const LABELS = { coffee: "Coffee", juices: "Juices", shakes: "Shakes", lunch: "Lunch", pantry: "Pantry", christmas: "Christmas" };
  const ORDER = Object.keys(LABELS);
  const rank = (k) => (ORDER.includes(k) ? ORDER.indexOf(k) : 99);
  const tabsEl = $("[data-filters]");
  const keys = [...new Set(products.flatMap((p) => p.filters || []))].sort((a, b) => rank(a) - rank(b));
  const things = (k) => products.filter((p) => k === "all" || (p.filters || []).includes(k)).reduce((n, p) => n + p.rows.length, 0);
  const label = (k) => LABELS[k] || k.charAt(0).toUpperCase() + k.slice(1).replace(/[-_]/g, " ");
  let current = "all";
  if (tabsEl && keys.length > 1) {
    tabsEl.innerHTML = `<div class="filters-inner">${["all", ...keys].map((k) => `<button type="button" class="filter" data-filter="${esc(k)}" aria-pressed="${k === "all"}">${k === "all" ? "All" : esc(label(k))}<small>${things(k)}</small></button>`).join("")}</div>`;
  } else if (tabsEl) tabsEl.hidden = true;
  const applyFilter = (k, { scroll = true, push = true } = {}) => {
    if (k !== "all" && !keys.includes(k)) k = "all";
    current = k;
    for (const b of $$(".filter", tabsEl)) b.setAttribute("aria-pressed", String(b.dataset.filter === k));
    const active = $(`.filter[data-filter="${k}"]`, tabsEl);
    if (active) active.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
    for (const el of $$("[data-product]")) {
      const p = byId[el.dataset.product];
      const show = k === "all" || (p.filters || []).includes(k);
      el.classList.toggle("filtered-out", !show);
      if (show) { el.classList.remove("filter-in"); void el.offsetWidth; el.classList.add("filter-in"); }
    }
    for (const sec of $$(".shop-section")) sec.hidden = !$$("[data-product]:not(.filtered-out)", sec).length;
    for (const grid of $$("[data-grid]")) grid.classList.toggle("single", $$("[data-product]:not(.filtered-out)", grid).length === 1);
    if (push) history.replaceState(null, "", k === "all" ? location.pathname + location.search : `#${k}`);
    if (scroll && tabsEl) {
      const y = tabsEl.getBoundingClientRect().top + window.scrollY - ($(".top") ? $(".top").offsetHeight : 64);
      if (window.scrollY > y + 4 || k !== "all") window.scrollTo({ top: y, behavior: "smooth" });
    }
  };
  if (tabsEl) tabsEl.addEventListener("click", (e) => { const b = e.target.closest("[data-filter]"); if (b) applyFilter(b.dataset.filter); });
  const fromHash = location.hash.slice(1);
  if (keys.includes(fromHash)) applyFilter(fromHash, { scroll: false, push: false });
  window.addEventListener("hashchange", () => { const h = location.hash.slice(1); if (keys.includes(h)) applyFilter(h, { push: false }); });


  // Choices (milk) update the prices on their card.
  document.addEventListener("click", (e) => {
    const chip = e.target.closest(".choice .chip");
    if (!chip) return;
    const art = chip.closest("[data-product]"), p = byId[art.dataset.product], group = chip.closest("[data-choice]");
    chosen[p.id][group.dataset.choice] = chip.dataset.value;
    for (const c of $$(".chip", group)) c.setAttribute("aria-checked", String(c === chip));
    for (const el of $$("[data-price]", art)) el.textContent = money(priceOf(p, p.rows[Number(el.dataset.price)]));
  });

  // ---------- The basket ----------
  let lines = [];
  try { lines = JSON.parse(localStorage.getItem(STORE) || "[]").filter((l) => l && l.id && l.qty > 0); } catch { lines = []; }
  const save = () => { try { localStorage.setItem(STORE, JSON.stringify(lines)); } catch {} };
  const total = () => lines.reduce((n, l) => n + l.qty * l.unit, 0);
  const count = () => lines.reduce((n, l) => n + l.qty, 0);

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-add]");
    if (!btn) return;
    const art = btn.closest("[data-product]"), p = byId[art.dataset.product], row = p.rows[Number(btn.dataset.add)];
    const v = p.resolve(row, chosen[p.id]);
    if (!v || v.available === false) return;
    const detail = (p.choices || []).map((c) => chosen[p.id][c.name]).filter((x) => x && !/^cow/i.test(x)).join(", ");
    const name = p.rows.length > 1 ? `${row.title}` : p.title;
    const found = lines.find((l) => l.id === v.id);
    if (found) found.qty = Math.min(20, found.qty + 1);
    else lines.push({ id: v.id, product: p.id, name, kind: p.kicker, detail, unit: v.price, qty: 1 });
    save();
    renderBasket();
    const was = btn.textContent;
    btn.textContent = "Added";
    btn.classList.add("added");
    setTimeout(() => { btn.textContent = was; btn.classList.remove("added"); }, 1300);
  });

  const bar = $(".basket-bar"), panel = $("#basket"), linesEl = $("[data-lines]");
  const renderBasket = () => {
    const n = count();
    bar.hidden = n === 0;
    $("[data-basket-count]").textContent = `${n} item${n === 1 ? "" : "s"}`;
    $("[data-basket-total]").textContent = money(total());
    for (const a of $$(".links [data-open-basket]")) a.textContent = n ? `Basket · ${n}` : "Basket";
    for (const el of $$("[data-total]")) el.textContent = money(total());
    $("[data-empty]").hidden = n > 0;
    $("[data-order]").hidden = n === 0;
    linesEl.innerHTML = lines.map((l, i) => `
      <li>
        <div><b>${esc(l.name)}</b>${l.detail ? `<small>${esc(l.detail)}</small>` : ""}</div>
        <div class="qty" role="group" aria-label="Quantity of ${esc(l.name)}">
          <button type="button" data-dec="${i}" aria-label="One fewer">−</button><span>${l.qty}</span><button type="button" data-inc="${i}" aria-label="One more">+</button>
        </div>
        <span class="line-price">${money(l.unit * l.qty)}</span>
      </li>`).join("");
  };
  linesEl.addEventListener("click", (e) => {
    const inc = e.target.closest("[data-inc]"), dec = e.target.closest("[data-dec]");
    if (inc) lines[Number(inc.dataset.inc)].qty = Math.min(20, lines[Number(inc.dataset.inc)].qty + 1);
    if (dec) { const i = Number(dec.dataset.dec); lines[i].qty -= 1; if (lines[i].qty <= 0) lines.splice(i, 1); }
    if (inc || dec) { save(); renderBasket(); }
  });

  // ---------- Collection: every 15 minutes, from 20 minutes ahead to 15 before close ----------
  const clock = (m) => { const h = Math.floor(m / 60), mm = m % 60, h12 = h % 12 || 12; return `${h12}${mm ? `:${String(mm).padStart(2, "0")}` : ""}${h < 12 ? "am" : "pm"}`; };
  const days = () => {
    const now = london(), out = [];
    for (let i = 0; i < 8 && out.length < 4; i++) {
      const d = DAYS[(now.day + i) % 7];
      const [o, c] = HOURS[d].map(mins);
      const from = i === 0 ? Math.max(o, Math.ceil((now.minutes + 20) / 15) * 15) : o;
      const slots = [];
      for (let m = from; m <= c - 15; m += 15) slots.push(m);
      if (!slots.length) continue;
      const date = new Date(Date.now() + i * 864e5);
      const label = i === 0 ? "Today" : i === 1 ? "Tomorrow" : new Intl.DateTimeFormat("en-GB", { weekday: "long", timeZone: "Europe/London" }).format(date);
      const iso = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/London" }).format(date);
      out.push({ label, iso, slots });
    }
    return out;
  };
  let dayList = [], dayIdx = 0, slot = null;
  const renderTimes = () => {
    dayList = days();
    $("[data-days]").innerHTML = dayList.map((d, i) => `<button type="button" class="chip" aria-pressed="${i === dayIdx}" data-day="${i}">${d.label}</button>`).join("");
    const d = dayList[dayIdx];
    $("[data-slots]").innerHTML = d ? d.slots.map((m) => `<button type="button" class="chip" aria-pressed="${m === slot}" data-slot="${m}">${clock(m)}</button>`).join("") : "";
  };
  $("[data-days]").addEventListener("click", (e) => { const b = e.target.closest("[data-day]"); if (!b) return; dayIdx = Number(b.dataset.day); slot = null; renderTimes(); });
  $("[data-slots]").addEventListener("click", (e) => { const b = e.target.closest("[data-slot]"); if (!b) return; slot = Number(b.dataset.slot); renderTimes(); $("[data-error-slot]").hidden = true; });

  const earliest = $("[data-earliest]"), first = days()[0];
  if (earliest && first) {
    earliest.textContent = `Earliest collection: ${first.label.toLowerCase()}, ${clock(first.slots[0])}`;
    earliest.hidden = false;
  }

  // ---------- Opening and closing the basket ----------
  let lastFocus = null;
  const show = (step) => { for (const s of $$("[data-step]")) s.hidden = s.dataset.step !== step; };
  const open = () => {
    lastFocus = document.activeElement;
    show("basket");
    renderTimes();
    renderBasket();
    panel.hidden = false;
    requestAnimationFrame(() => panel.classList.add("open"));
    document.documentElement.classList.add("locked");
    $(".basket-panel").focus();
  };
  const shut = () => {
    panel.classList.remove("open");
    document.documentElement.classList.remove("locked");
    setTimeout(() => { panel.hidden = true; }, 350);
    if (lastFocus) lastFocus.focus();
  };
  for (const b of $$("[data-open-basket]")) b.addEventListener("click", (e) => { e.preventDefault(); open(); });
  for (const b of $$("[data-close-basket]")) b.addEventListener("click", shut);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !panel.hidden) shut(); });

  // ---------- Payment ----------
  const collectLabel = () => `${dayList[dayIdx].label} (${dayList[dayIdx].iso}), ${clock(slot)}`;
  const confirm = (ref) => {
    const d = dayList[dayIdx], when = `${d.label === "Today" ? "today" : d.label === "Tomorrow" ? "tomorrow" : `on ${d.label}`} at ${clock(slot)}`;
    $("[data-done]").innerHTML = `
      <p class="kicker it">Grazie</p>
      <h3>Paid. See you ${when}.</h3>
      <p>${$("[name=class]").checked ? "It’ll be ready when your class ends. Come straight through to the counter." : "It’ll be waiting at the counter. Just give your order number."}</p>
      <div class="ticket"><b>${ref}</b><span>Collect ${esc(collectLabel())}</span>${lines.map((l) => `<span>${l.qty} × ${esc(l.name)}${l.detail ? ` (${esc(l.detail)})` : ""}<em>${money(l.qty * l.unit)}</em></span>`).join("")}<span class="sum">Paid<em>${money(total())}</em></span></div>
      <p class="fine">A demonstration: Nati’s Shopify store isn’t connected yet, so nothing was charged or sent.</p>`;
    lines = [];
    save();
    renderBasket();
    show("done");
  };
  $("[data-pay]").addEventListener("click", async (e) => {
    if (slot === null) {
      $("[data-error-slot]").hidden = false;
      $("[data-slots]").scrollIntoView({ block: "center", behavior: "smooth" });
      return;
    }
    const btn = e.currentTarget, label = btn.textContent;
    btn.disabled = true;
    btn.textContent = "Opening secure checkout…";
    $("[data-error-pay]").hidden = true;
    try {
      const result = await commerce.checkout({
        lines: lines.map((l) => ({ id: l.id, qty: l.qty })),
        attributes: { "Collect": collectLabel(), "After class": $("[name=class]").checked ? "Yes" : "No" },
        note: `Collect ${collectLabel()}${$("[name=class]").checked ? ", after a class next door" : ""}. Ordered on the website.`,
      });
      if (result.url) { window.location.href = result.url; return; }
      show("pay");
    } catch (err) {
      console.error(err);
      $("[data-error-pay]").hidden = false;
    } finally {
      btn.disabled = false;
      btn.textContent = label;
    }
  });
  $("[data-demo-pay]").addEventListener("click", () => confirm(`N${Math.floor(1000 + Math.random() * 9000)}`));
  $("[data-back]").addEventListener("click", () => show("basket"));

  renderBasket();
  if (location.hash === "#basket") open();
})();
