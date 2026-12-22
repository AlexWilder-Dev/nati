// After each deploy: walk the story on a phone and a desktop, stop by stop, try the arrow keys,
// then the menu and the shop (add, choose a time, pay, finish a demo order). Fails if a stop
// shows no new words, a script errors, or a file on the site 404s.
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

  // The story: it should be walking, every stop should show new words, and the arrow keys should
  // move exactly one stop.
  await page.goto(site, { waitUntil: 'networkidle' })
  await page.waitForTimeout(1200)
  const stops = await page.evaluate(() => (window.__walk && window.__walk.on() ? window.__walk.stops() : []))
  if (stops.length < 2) failures.push(`${label}: the walk along the wall didn't start`)
  let before = ''
  for (const i of stops.keys()) {
    await page.evaluate((i) => window.__walk.stand(i), i)
    await page.waitForTimeout(350)
    const words = await page.evaluate(() => {
      const seen = (el) => { const s = getComputedStyle(el), r = el.getBoundingClientRect(); return s.visibility !== 'hidden' && Number(s.opacity) > 0.5 && r.width > 0 && r.bottom > 0 && r.top < innerHeight && r.left > -1 && r.right < innerWidth + 1 }
      return [...document.querySelectorAll('main h1, main h2')].filter(seen).map((el) => el.textContent.trim()).filter(Boolean)
    })
    const ok = words.length > 0 && words.join() !== before
    before = words.join()
    console.log(`${ok ? 'ok  ' : 'FAIL'} ${label} stop ${i}: ${words.join(' | ') || '(nothing)'}`)
    if (!ok) failures.push(`${label}: stop ${i} shows no new words`)
  }
  if (stops.length > 4) {
    await page.evaluate(() => window.__walk.stand(2))
    for (const [key, want] of [['ArrowRight', 3], ['ArrowDown', 4], ['ArrowUp', 3], ['ArrowLeft', 2]]) {
      await page.keyboard.press(key)
      await page.waitForFunction(() => !window.__walk.moving(), null, { timeout: 8000 }).catch(() => {})
      const y = await rest(page)
      const ok = Math.abs(y - stops[want]) < 2
      console.log(`${ok ? 'ok  ' : 'FAIL'} ${label} ${key} to stop ${want}`)
      if (!ok) failures.push(`${label}: ${key} landed at ${Math.round(y)}px, not stop ${want} (${Math.round(stops[want])}px)`)
    }
  }

  // On a phone a swipe must scroll the page itself (or the browser's toolbar never tucks away), one stop a time.
  // Nothing may be pinned across the foot of the screen (Safari would paint a flat strip there instead of the
  // page), and the page must keep its shape when the toolbars come and go (or every toggle costs a stutter).
  if (phone && stops.length > 4) {
    await page.evaluate(() => {
      window.__walk.stand(2)
      window.__blocked = 0
      window.addEventListener('touchmove', (e) => { if (e.defaultPrevented) window.__blocked++ })
    })
    const touch = await context.newCDPSession(page)
    const send = (type, y) => touch.send('Input.dispatchTouchEvent', { type, touchPoints: y === null ? [] : [{ x: 200, y }] })
    await send('touchStart', 700)
    for (let y = 620; y >= 180; y -= 80) { await send('touchMove', y); await page.waitForTimeout(10) }
    await send('touchEnd', null)
    const y = await rest(page)
    const blocked = await page.evaluate(() => window.__blocked)
    const ok = Math.abs(y - stops[3]) < 2 && !blocked
    console.log(`${ok ? 'ok  ' : 'FAIL'} ${label} swipe to stop 3, ${blocked} touches blocked`)
    if (!ok) failures.push(`${label}: a swipe from stop 2 ended at ${Math.round(y)}px, not stop 3 (${Math.round(stops[3])}px), with ${blocked} touches blocked`)

    const pinned = await page.evaluate(() => [...document.querySelectorAll('body *')].filter((el) => {
      if (!['fixed', 'sticky'].includes(getComputedStyle(el).position)) return false
      const b = el.getBoundingClientRect()
      return b.width >= innerWidth * 0.8 && b.bottom > innerHeight - 8 && b.top < innerHeight
    }).map((el) => el.className || el.tagName))
    console.log(`${pinned.length ? 'FAIL' : 'ok  '} ${label} nothing pinned across the foot of the screen${pinned.length ? `: ${pinned.join(', ')}` : ''}`)
    if (pinned.length) failures.push(`${label}: pinned across the foot of the screen, so Safari will paint a strip there: ${pinned.join(', ')}`)
    const live = await page.evaluate(async () => (await (await fetch('assets/css/site.css')).text()).replace(/\/\*[\s\S]*?\*\//g, '').match(/[^;{}]*\d(dvh|dvb|dvmin|dvmax)\b[^;}]*/g) || [])
    console.log(`${live.length ? 'FAIL' : 'ok  '} ${label} no size follows the toolbars${live.length ? `: ${live.join(' | ')}` : ''}`)
    if (live.length) failures.push(`${label}: sizes that change as the toolbars come and go: ${live.join(' | ')}`)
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
