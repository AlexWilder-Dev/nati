// After each deploy: open the live site on a phone and a desktop, click through every page,
// press a juice into the basket and place a demo order. Fails if any page shows nothing,
// a script errors, or a file on the site 404s.
// Usage: node scripts/check-live.mjs https://alexwilder-dev.github.io/nati/
import { chromium } from 'playwright'

const site = (process.argv[2] || 'https://alexwilder-dev.github.io/nati/').replace(/\/*$/, '/')
const origin = new URL(site).origin

const routes = [
  { link: 'Menu', hash: '#/menu' },
  { link: 'Juice bar', hash: '#/juice' },
  { link: 'Shop', hash: '#/shop' },
  { link: 'Story', hash: '#/story' },
  { link: 'Visit', hash: '#/visit' },
]

const failures = []
// Locally you can point it at any Chromium: CHROMIUM_PATH=/path/to/chrome node scripts/check-live.mjs
const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {})

for (const phone of [true, false]) {
  const label = phone ? 'phone' : 'desktop'
  const context = await browser.newContext(
    phone
      ? { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }
      : { viewport: { width: 1440, height: 900 } },
  )
  const page = await context.newPage()
  // Mark this browser as ours so the demo ping stays quiet, and start with an empty basket.
  await page.addInitScript(() => {
    localStorage.setItem('me', '1')
    if (!sessionStorage.getItem('checked')) {
      localStorage.removeItem('natis-basket')
      sessionStorage.setItem('checked', '1')
    }
  })
  page.on('pageerror', (e) => failures.push(`${label}: script error: ${e.message}`))
  page.on('response', (r) => {
    if (r.url().startsWith(origin) && r.status() >= 400) failures.push(`${label}: ${r.status()} ${r.url()}`)
  })

  const pageShows = async (what) => {
    await page.waitForTimeout(900)
    const s = await page.evaluate(() => {
      const wrap = document.querySelector('main > .page')
      return {
        hash: location.hash,
        pages: document.querySelectorAll('main > .page').length,
        opacity: wrap ? getComputedStyle(wrap).opacity : '0',
        text: (wrap?.innerText || '').trim().length,
      }
    })
    const ok = s.opacity === '1' && s.text > 200 && s.pages === 1
    console.log(`${ok ? 'ok  ' : 'FAIL'} ${label} ${what} -> ${s.hash} (opacity ${s.opacity}, ${s.text} chars)`)
    if (!ok) failures.push(`${label}: ${what} showed nothing (${s.hash})`)
    return s
  }

  await page.goto(site, { waitUntil: 'networkidle' })
  await pageShows('home')

  for (const r of routes) {
    if (phone) {
      await page.locator('.burger').click()
      await page.locator('.phone-nav a', { hasText: r.link }).first().click()
    } else {
      await page.locator('.topnav a', { hasText: r.link }).first().click()
    }
    const s = await pageShows(r.link)
    if (!s.hash.startsWith(r.hash)) failures.push(`${label}: ${r.link} went to ${s.hash}`)
  }

  // The shop: press a juice, add a jar, check out.
  await page.goto(site + '#/juice', { waitUntil: 'networkidle' })
  await pageShows('juice bar (direct)')
  await page.locator('.crate button', { hasText: /^Beetroot$/ }).click()
  await page.getByRole('button', { name: 'Press it' }).click()
  await page.getByRole('button', { name: /^Add to basket/ }).click()
  await page.goto(site + '#/shop/sauce', { waitUntil: 'networkidle' })
  await page.locator('.pdp-buy').getByRole('button', { name: /^Add to basket/ }).click()
  await page.waitForTimeout(500)
  const basket = await page.locator('.basket-button').getAttribute('aria-label')
  if (basket !== 'Basket, 2 items') failures.push(`${label}: basket says "${basket}", expected 2 items`)
  await page.goto(site + '#/checkout', { waitUntil: 'networkidle' })
  await page.waitForTimeout(600)
  const slots = await page.locator('.slots button').count()
  if (slots) {
    await page.locator('.slots button').first().click()
    await page.fill('#name', 'Live Check')
    await page.fill('#phone', '07700 900000')
    await page.getByRole('button', { name: /^Place order/ }).click()
    await page.waitForTimeout(600)
    const ok = await page.locator('.ticket-ref').count()
    console.log(`${ok ? 'ok  ' : 'FAIL'} ${label} demo order`)
    if (!ok) failures.push(`${label}: the demo order didn't confirm`)
  } else {
    console.log(`skip ${label} demo order: no collection times in the next few days`)
  }

  await page.locator('.topbar-logo').click()
  await pageShows('home (logo)')
  await context.close()
}

await browser.close()
if (failures.length) {
  console.error('\nLive check failed:\n' + failures.map((f) => ` - ${f}`).join('\n'))
  process.exit(1)
}
console.log(`\nLive check passed: ${site}`)
