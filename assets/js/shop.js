// Nati's shop: order ahead, collect at the counter, pay there. The basket lives in this
// browser only; placing an order shows a confirmation and sends nothing.
(() => {
  const { HOURS, DAYS, london, mins } = window.NATI;
  const STORE = "natis-basket-v2";
  const money = (p) => `£${(p / 100).toFixed(2).replace(/\.00$/, "")}`;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  let lines = [];
  try { lines = JSON.parse(localStorage.getItem(STORE) || "[]").filter((l) => l && l.key && l.qty > 0); } catch { lines = []; }
  const save = () => { try { localStorage.setItem(STORE, JSON.stringify(lines)); } catch {} };

  const bar = $(".basket-bar");
  const panel = $("#basket");
  const linesEl = $("[data-lines]");
  const form = $("[data-collect]");
  const done = $("[data-done]");

  // ---------- Adding ----------
  for (const li of $$(".item")) {
    const btn = $(".add", li);
    btn.addEventListener("click", () => {
      const options = $$("select", li).map((s) => s.value);
      const extra = options.reduce((n, o) => n + (/\+50p/.test(o) ? 50 : 0), 0);
      const detail = options.map((o) => o.replace(/ \+50p$/, "")).filter((o) => o !== "Cow’s milk").join(", ");
      const key = [li.dataset.id, ...options].join("|");
      const found = lines.find((l) => l.key === key);
      if (found) found.qty = Math.min(20, found.qty + 1);
      else lines.push({ key, name: li.dataset.name, detail, unit: Number(li.dataset.price) + extra, qty: 1 });
      save();
      render();
      btn.textContent = "Added";
      btn.classList.add("added");
      setTimeout(() => { btn.textContent = "Add"; btn.classList.remove("added"); }, 1400);
    });
  }

  // ---------- Collection times: every 15 minutes, from 20 minutes ahead to 15 before close ----------
  const days = () => {
    const now = london(), out = [];
    for (let i = 0; i < 8 && out.length < 4; i++) {
      const d = DAYS[(now.day + i) % 7];
      const [o, c] = HOURS[d].map(mins);
      const from = i === 0 ? Math.max(o, Math.ceil((now.minutes + 20) / 15) * 15) : o;
      const slots = [];
      for (let m = from; m <= c - 15; m += 15) slots.push(m);
      if (!slots.length) continue;
      const label = i === 0 ? "Today" : i === 1 ? "Tomorrow" : new Intl.DateTimeFormat("en-GB", { weekday: "long" }).format(new Date(Date.now() + i * 864e5));
      out.push({ label, slots });
    }
    return out;
  };
  const clock = (m) => { const h = Math.floor(m / 60), mm = m % 60, h12 = h % 12 || 12; return `${h12}${mm ? `:${String(mm).padStart(2, "0")}` : ""}${h < 12 ? "am" : "pm"}`; };
  let dayIdx = 0, slot = null, dayList = [];
  const renderTimes = () => {
    dayList = days();
    const dEl = $("[data-days]"), sEl = $("[data-slots]");
    dEl.innerHTML = dayList.map((d, i) => `<button type="button" class="chip" aria-pressed="${i === dayIdx}" data-day="${i}">${d.label}</button>`).join("");
    const d = dayList[dayIdx];
    sEl.innerHTML = d ? d.slots.map((m) => `<button type="button" class="chip" aria-pressed="${m === slot}" data-slot="${m}">${clock(m)}</button>`).join("") : "";
  };
  $("[data-days]").addEventListener("click", (e) => { const b = e.target.closest("[data-day]"); if (!b) return; dayIdx = Number(b.dataset.day); slot = null; renderTimes(); });
  $("[data-slots]").addEventListener("click", (e) => { const b = e.target.closest("[data-slot]"); if (!b) return; slot = Number(b.dataset.slot); renderTimes(); $("[data-error-slot]").hidden = true; });

  // ---------- The basket ----------
  const render = () => {
    const count = lines.reduce((n, l) => n + l.qty, 0);
    const total = lines.reduce((n, l) => n + l.qty * l.unit, 0);
    bar.hidden = count === 0;
    $("[data-basket-count]").textContent = `${count} item${count === 1 ? "" : "s"}`;
    $("[data-basket-total]").textContent = money(total);
    for (const a of $$(".links [data-open-basket]")) a.textContent = count ? `Basket · ${count}` : "Basket";
    $("[data-total]").textContent = money(total);
    $("[data-empty]").hidden = count > 0;
    form.hidden = count === 0 || !done.hidden;
    linesEl.innerHTML = lines.map((l, i) => `
      <li>
        <div><b>${l.name}</b>${l.detail ? `<small>${l.detail}</small>` : ""}</div>
        <div class="qty" role="group" aria-label="Quantity of ${l.name}">
          <button type="button" data-dec="${i}" aria-label="One fewer">−</button><span>${l.qty}</span><button type="button" data-inc="${i}" aria-label="One more">+</button>
        </div>
        <span class="line-price">${money(l.unit * l.qty)}</span>
      </li>`).join("");
  };
  linesEl.addEventListener("click", (e) => {
    const inc = e.target.closest("[data-inc]"), dec = e.target.closest("[data-dec]");
    if (inc) lines[Number(inc.dataset.inc)].qty = Math.min(20, lines[Number(inc.dataset.inc)].qty + 1);
    if (dec) { const i = Number(dec.dataset.dec); lines[i].qty -= 1; if (lines[i].qty <= 0) lines.splice(i, 1); }
    if (inc || dec) { save(); render(); }
  });

  let lastFocus = null;
  const open = () => {
    lastFocus = document.activeElement;
    done.hidden = true;
    renderTimes();
    render();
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

  // ---------- Placing an order ----------
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = form.name.value.trim(), phone = form.phone.value.replace(/[^\d+]/g, "").replace(/^\+44/, "0");
    const bad = { slot: slot === null, name: name.length < 2, phone: phone.length < 10 };
    $("[data-error-slot]").hidden = !bad.slot;
    $("[data-error-name]").hidden = !bad.name;
    $("[data-error-phone]").hidden = !bad.phone;
    if (bad.slot) return $("[data-slots]").scrollIntoView({ block: "center", behavior: "smooth" });
    if (bad.name) return form.name.focus();
    if (bad.phone) return form.phone.focus();
    const total = lines.reduce((n, l) => n + l.qty * l.unit, 0);
    const ref = `N${Math.floor(1000 + Math.random() * 9000)}`;
    const when = `${dayList[dayIdx].label}, ${clock(slot)}`;
    done.innerHTML = `
      <p class="kicker it">Grazie</p>
      <h3>See you ${dayList[dayIdx].label === "Today" ? "at" : dayList[dayIdx].label.toLowerCase() === "tomorrow" ? "tomorrow at" : `on ${dayList[dayIdx].label} at`} ${clock(slot)}, ${name.split(" ")[0]}.</h3>
      <p>${form.class.checked ? "It’ll be ready when your class ends. Come straight through." : "It’ll be waiting at the counter. Give your name and pay when you collect."}</p>
      <div class="ticket"><b>${ref}</b><span>${when}</span>${lines.map((l) => `<span>${l.qty} × ${l.name}${l.detail ? ` (${l.detail})` : ""}<em>${money(l.qty * l.unit)}</em></span>`).join("")}<span class="sum">To pay at the counter<em>${money(total)}</em></span></div>
      <p class="fine">A demonstration: no order has been sent to Nati’s and nothing has been charged.</p>`;
    lines = []; save();
    done.hidden = false;
    form.reset(); slot = null;
    render();
    form.hidden = true;
    $("[data-empty]").hidden = true;
  });

  render();
})();
