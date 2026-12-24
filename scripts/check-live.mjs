// After each deploy: walk the story on a phone and a desktop, stop by stop, try the arrow keys,
// check nothing on the phone is pinned where Safari's toolbar floats, then the menu and the shop (add, choose a time, pay, finish a demo order). Fails if a stop
// shows no words, a script errors, or a file on the site 404s.
// Usage: node scripts/check-live.mjs https://alexwilder-dev.github.io/nati/
// Locally, point it at any Chromium: CHROMIUM_PATH=/path/to/chrome node scripts/check-live.mjs URL
import { chromium } from 'playwright'

const site = (process.argv[2] || 'https://alexwilder-dev.github.io/nati/').replace(/\/*$/, '/')
const origin = new URL(site).origin
const failures = []
// GitHub Pages sometimes answers 502/503/504 for a moment just after a deploy. Those files are asked for
// again at the end, and only fail the check if they still don't load. A 404 fails straight away.
const flaky = new Map()
// where the page comes to rest
const rest = async (page) => {
  let y = -1
  for (let i = 0, was = -2; i < 30 && y !== was; i++) { was = y; await page.waitForTimeout(300); y = await page.evaluate(() => window.scrollY) }
  return y
}
const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {})

for (const phone of [true, false]) {
  const label = phone ? 'phone' : 'desktop'
  const context = await browser.newContext(
    phone ? { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } : { viewport: { width: 1440, height: 900 } },
  )
  const page = await context.newPage()
  await page.addInitScript(() => { localStorage.setItem('me', '1'); localStorage.removeItem('natis-basket-v3') })
  page.on('pageerror', (e) => failures.push(`${label}: script error: ${e.message}`))
  page.on('response', (r) => {
    if (!r.url().startsWith(origin) || r.status() < 400) return
    if ([502, 503, 504].includes(r.status())) flaky.set(r.url(), `${label}: ${r.status()} ${r.url()}`)
    else failures.push(`${label}: ${r.status()} ${r.url()}`)
  })

  // The story: every stop should show words on screen, and the arrow keys should move exactly one stop.
  await page.goto(site, { waitUntil: 'networkidle' })
  await page.waitForTimeout(1200)
  const stops = await page.evaluate(() => (window.__rests ? window.__rests().flatMap((z) => z.rests) : []))
  if (stops.length < 2) failures.push(`${label}: the story's pacing didn't start`)
  const stand = (y) => page.evaluate((y) => window.__lenis.scrollTo(y, { immediate: true, force: true }), y)
  for (const [i, y] of stops.entries()) {
    await stand(y)
    await page.waitForTimeout(1300)
    const words = await page.evaluate(() => {
      const seen = (el) => { const s = getComputedStyle(el), r = el.getBoundingClientRect(); return s.visibility !== 'hidden' && Number(s.opacity) > 0.5 && r.width > 0 && r.bottom > 0 && r.top < innerHeight }
      return [...document.querySelectorAll('main h1, main h2, main h3')].filter(seen).map((el) => el.textContent.trim()).filter(Boolean)
    })
    console.log(`${words.length ? 'ok  ' : 'FAIL'} ${label} stop ${i}: ${words.slice(0, 2).join(' | ') || '(nothing)'}`)
    if (!words.length) failures.push(`${label}: stop ${i} shows no words`)
    if (!phone) continue
    // Safari leaves a flat strip under anything pinned across the foot of the screen (README, "On iPhones").
    const wrong = await page.evaluate(() => {
      const name = (el) => el.className?.baseVal ?? el.className ?? el.tagName
      const pinned = [...document.querySelectorAll('body *')].filter((el) => ['fixed', 'sticky'].includes(getComputedStyle(el).position) && el.getBoundingClientRect().bottom >= innerHeight - 1).map((el) => `.${name(el)} is pinned across the foot of the screen`)
      const loose = [...document.querySelectorAll('.pinned')].filter((el) => {
        const r = el.getBoundingClientRect(), s = el.querySelector('.stage').getBoundingClientRect()
        return r.top <= 0 && r.bottom - s.height >= 0 && (Math.abs(s.top) > 1 || s.bottom < innerHeight)
      }).map((el) => `.${name(el)} isn't holding still`)
      return [...pinned, ...loose]
    })
    for (const w of wrong) { console.log(`FAIL ${label} stop ${i}: ${w}`); failures.push(`${label}: stop ${i}: ${w}`) }
  }
  if (stops.length > 4) {
    await stand(stops[2])
    await page.waitForTimeout(400)
    for (const [key, want] of [['ArrowDown', 3], ['ArrowDown', 4], ['ArrowUp', 3], ['ArrowUp', 2]]) {
      await page.keyboard.press(key)
      const y = await rest(page)
      const ok = Math.abs(y - stops[want]) < 3
      console.log(`${ok ? 'ok  ' : 'FAIL'} ${label} ${key} to stop ${want}`)
      if (!ok) failures.push(`${label}: ${key} landed at ${Math.round(y)}px, not stop ${want} (${Math.round(stops[want])}px)`)
    }
  }

  // From the very bottom, a thumb dragging back up: the page must follow it, never pull back or shake.
  if (phone && stops.length) {
    const touch = await context.newCDPSession(page)
    const finger = (type, y) => touch.send('Input.dispatchTouchEvent', { type, touchPoints: y === undefined ? [] : [{ x: 200, y }] })
    await stand(1e6)
    await page.evaluate(() => { const below = document.querySelector('.below'); if (below) below.scrollTop = 1e6 })
    await page.waitForTimeout(600)
    await page.evaluate(() => {
      const at = () => window.scrollY + (document.querySelector('.below')?.scrollTop ?? 0)
      window.__climb = { was: at(), from: at(), back: 0 }
      const look = () => { const c = window.__climb, y = at(); if (y > c.was) c.back += y - c.was; c.was = y; requestAnimationFrame(look) }
      requestAnimationFrame(look)
    })
    for (let swipe = 0; swipe < 4; swipe++) {
      await finger('touchStart', 140)
      for (let i = 1; i <= 50; i++) { await finger('touchMove', 140 + i * 10); await page.waitForTimeout(12) }
      await finger('touchEnd')
      await page.waitForTimeout(250)
    }
    await rest(page)
    const { from, was, back } = await page.evaluate(() => window.__climb)
    const ok = back <= 2 && from - was > 800
    console.log(`${ok ? 'ok  ' : 'FAIL'} ${label} back up from the bottom: climbed ${Math.round(from - was)}px, pulled back ${Math.round(back)}px`)
    if (!ok) failures.push(`${label}: coming back up from the bottom climbed ${Math.round(from - was)}px and was pulled back ${Math.round(back)}px`)
  }

  // From page to page by the top bar: the raspberry blind has to go up again, and leave the page working.
  await page.goto(site, { waitUntil: 'networkidle' })
  await page.waitForTimeout(1500)
  for (const [link, path] of [['.links a.keep', 'menu/'], ['.links .pill', 'shop/'], ['.brand', '']]) {
    await page.locator(link).click()
    await page.waitForURL(site + path)
    await page.waitForTimeout(3500)
    const open = await page.evaluate(() => {
      const r = document.querySelector('.links .pill').getBoundingClientRect()
      const under = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)
      const seen = (e) => { let o = 1; for (; e; e = e.parentElement) o *= getComputedStyle(e).opacity; return o }
      return seen(document.querySelector('.page-head h1, .wordmark')) > 0.99 && !!under?.closest('.pill') && !document.documentElement.classList.contains('crossing')
    })
    console.log(`${open ? 'ok  ' : 'FAIL'} ${label} crossing to /${path}`)
    if (!open) failures.push(`${label}: /${path} was still covered 3.5s after crossing to it`)
  }

  // The menu.
  await page.goto(site + 'menu/', { waitUntil: 'networkidle' })
  const dishes = await page.locator('.dishes li').count()
  console.log(`${dishes > 40 ? 'ok  ' : 'FAIL'} ${label} menu: ${dishes} lines`)
  if (dishes <= 40) failures.push(`${label}: menu shows ${dishes} lines`)

  // The shop: every card draws, add two things, choose a time, pay, finish the demo order.
  await page.goto(site + 'shop/', { waitUntil: 'networkidle' })
  const cards = await page.locator('[data-product]').count()
  console.log(`${cards >= 9 ? 'ok  ' : 'FAIL'} ${label} shop: ${cards} products`)
  if (cards < 9) failures.push(`${label}: the shop drew ${cards} products`)
  await page.locator('.filter[data-filter="juices"]').click()
  await page.waitForTimeout(700)
  const onlyJuices = await page.evaluate(() => [...document.querySelectorAll('[data-product]:not(.filtered-out)')].map((e) => e.dataset.product).join(','))
  console.log(`${onlyJuices === 'juices' ? 'ok  ' : 'FAIL'} ${label} juices tab: ${onlyJuices}`)
  if (onlyJuices !== 'juices') failures.push(`${label}: the juices tab showed ${onlyJuices}`)
  await page.locator('[data-product="juices"] [data-add="0"]').click()
  await page.locator('.filter[data-filter="all"]').click()
  await page.waitForTimeout(500)
  await page.locator('[data-product="sauce"] [data-add="0"]').click()
  await page.locator('.basket-bar').click()
  await page.waitForTimeout(600)
  if ((await page.locator('[data-days] .chip').count()) > 1) await page.locator('[data-days] .chip').nth(1).click()
  await page.locator('[data-slots] .chip').first().click()
  await page.locator('[data-pay]').click()
  await page.waitForTimeout(600)
  const payStep = await page.locator('[data-step="pay"]:not([hidden])').count()
  console.log(`${payStep ? 'ok  ' : 'FAIL'} ${label} payment step`)
  if (!payStep) failures.push(`${label}: Pay didn't open the payment step`)
  else {
    await page.locator('[data-demo-pay]').click()
    await page.waitForTimeout(500)
  }
  const ticket = await page.locator('.ticket').count()
  console.log(`${ticket ? 'ok  ' : 'FAIL'} ${label} demo order`)
  if (!ticket) failures.push(`${label}: the demo order didn't confirm`)
  await context.close()
}

await browser.close()
for (const [url, failure] of flaky) {
  let ok = false
  for (let i = 0; i < 4 && !ok; i++) {
    await new Promise((r) => setTimeout(r, 3000))
    ok = await fetch(url).then((r) => r.ok, () => false)
  }
  if (ok) console.log(`ok   ${failure}, then loaded on a second try`)
  else failures.push(`${failure}, and still failing after retries`)
}
if (failures.length) {
  console.error('\nLive check failed:\n' + failures.map((f) => ` - ${f}`).join('\n'))
  process.exit(1)
}
console.log(`\nLive check passed: ${site}`)
