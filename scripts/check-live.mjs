// After each deploy: walk the story on a phone and a desktop, rest point by rest point,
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

  // The story: every rest point should show words on screen.
  await page.goto(site, { waitUntil: 'networkidle' })
  await page.waitForTimeout(1200)
  const zones = await page.evaluate(() => (window.__rests ? window.__rests() : null))
  if (!zones) failures.push(`${label}: the story's pacing didn't start`)
  const rests = (zones || []).flatMap((z) => z.rests)
  let before = ''
  for (const [i, y] of rests.entries()) {
    await page.evaluate((y) => window.__lenis.scrollTo(y, { immediate: true, force: true }), y)
    await page.waitForTimeout(1300)
    const words = await page.evaluate(() => {
      const vis = (el) => { const s = getComputedStyle(el), r = el.getBoundingClientRect(); return s.visibility !== 'hidden' && Number(s.opacity) > 0.5 && r.bottom > 0 && r.top < innerHeight && r.width > 0 && r.left > -1 && r.left < innerWidth - 40 }
      return [...document.querySelectorAll('main h1, main h2, main blockquote p, main h3')].filter(vis).map((el) => el.textContent.trim()).filter(Boolean)
    })
    // The walk moves sideways, so each stop must show something new, not just something.
    const ok = words.length > 0 && words.join() !== before
    before = words.join()
    console.log(`${ok ? 'ok  ' : 'FAIL'} ${label} rest ${i} @${y}: ${words.slice(0, 2).join(' | ') || '(nothing)'}`)
    if (!ok) failures.push(`${label}: rest ${i} at ${y}px shows no new words`)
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
