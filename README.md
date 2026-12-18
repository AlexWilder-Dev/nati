# Nati’s Whole Foods

A speculative website for **Nati’s Whole Foods**, chef Natale “Nati” Algieri’s wholefoods café and juice bar at
2 Fulham High Street, London SW6 3LQ. It was made to show Nati and is not the café’s official site. Their own
site, natiswholefoods.co.uk, is currently offline.

It is front end only, on static data. The shop is order-ahead click & collect, paid at the counter. Checkout
shows a confirmation and sends nothing. There are no card fields.

Live (once Pages is on): https://alexwilder-dev.github.io/nati/

## What’s in it

- **The fascia as the first screen.** COFFEE / PRESSED JUICES / PROTEIN SHAKES from the sign, on its raspberry,
  next to Nati at his chalkboard and the window’s neon “love”. Every page shows whether the café is open right
  now, in London time.
- **The chalkboard.** Leads with what suits the time of day: brunch and coffee in the morning, lunch boxes and
  juices at lunch, shakes and lattes after class. Visitors can switch.
- **Press your own.** Pick up to four from the fruit and veg on the counter (only produce from Nati’s own juice
  combinations). Each pick pours in as a layer, then “Press it” blends them into one colour. Or start from one of
  Nati’s eight. Either way it goes in the basket for £4.
- **The shop.** Juices, protein shakes, lunch boxes and coffee made for a chosen time; Nonna’s tomato sauce,
  Guglielmo beans, Italian biscuits and Tre Marie panettone from the shelf; and a Christmas box and a gift card,
  both marked “New idea”. Basket drawer and checkout with collection slots from the real opening hours, plus a
  “have it ready when my class at Pilates Circuit or Body Barre ends” option.
- **The menu,** transcribed in full: all-day brunch, lunch boxes, pressed juices, protein shakes, coffee, lattes
  from the board, super teas and kids’ smoothies. Any line that can be ordered ahead links into the shop with
  that choice already picked.
- **The story as a record.** The café walls are covered in 12-inch sleeves, so Nati’s story is a two-sided
  tracklist. Drop the needle on a track and the turntable plays it.
- Visit: hours, Putney Bridge, step-free entrance, food hygiene 5, the Healthier Catering Commitment, and
  Google 4.7.

Routes (HashRouter): `/`, `/menu`, `/juice`, `/shop`, `/shop/:id` (`?o=` preselects an option), `/checkout`,
`/story` and `/visit`.

## Editing the content

Everything factual is in **`src/data/nati.ts`**: hours, contact, menu, the juice crate, shop products and prices,
the story tracks and quotes, reviews and photo alt text. Each block names its source. Shop products carry
`status` (`real` or `proposed`) and `priceStatus` (`menu` or `demo`).

The research behind it, with a source for every fact, is in **`research/notes.md`**. It covers what’s weak in the
current web presence, the design reasoning and the open questions for Nati.

## What’s real and what’s mock

- **Real:** the address, hours, phone, Instagram, hygiene rating and award, Nati’s story and quotes (from
  Hammersmith & Fulham Council, Nov 2023), and the menu and prices from Nati’s own menu page as mirrored on
  NeoTaste. That menu is undated, so its prices are probably out of date. The lattes and iced latte come from
  the blackboard in the Nov 2023 photos. The shelf products are as seen in the photos.
- **Estimates:** shelf prices (sauce, beans, biscuits, panettone) and the ginger shot.
- **Ideas for the pitch:** the Christmas box and the gift card, both marked “New idea” on the site.
- **Mock:** the checkout. It validates and confirms, but nothing is sent or charged.

## Photos

Eight photos, from the council’s November 2023 feature on Nati and from the café’s NeoTaste and KnowFulham
listings. None is licensed to us, so ask Nati (or the council) before this goes anywhere public, or swap in his own.
The originals and a log of where each came from are in `research/photos/` (`SOURCES.md`). The product
packaging in the shop is drawn in SVG (`src/components/ProductArt.tsx`), not photographed.

## Develop

```sh
npm install
npm run dev       # local server
npm run build     # type-check and build to dist/
npm run preview   # serve the build
```

One-off asset scripts (outputs are committed):

```sh
npm run images    # research/photos -> public/photos at 800 and 1600 wide (list in scripts/photo-list.json)
npm run og        # public/og.jpg, 1200x630, for link previews (fetches Josefin Sans once)
npm run icons     # favicon and apple-touch-icon from the pomegranate
```

## Deploy

`.github/workflows/deploy.yml` builds and publishes to GitHub Pages on every push to `main`. In the repository
settings, Pages needs **Source: GitHub Actions**. The workflow asks Pages where it serves this repo and builds
for that address, so asset paths and the absolute link-preview URLs in `index.html` match the live site
whatever the repo is called.

A final job loads the live page, its script bundle and `og.jpg`. It then uses `scripts/check-live.mjs` to click
through every page on a phone and a desktop in a real browser, press a juice, add a jar and place a demo order.
To run that check locally against any Chromium:

```sh
CHROMIUM_PATH=/path/to/chromium node scripts/check-live.mjs http://localhost:4173/nati/
```

The demo ping at the bottom of `index.html` posts to `https://ntfy.sh/YOUR-NTFY-TOPIC`. Replace that with your
own topic. Open the site once with `#me` on the end to stop it pinging for your own visits.

## Credits

Type: [Josefin Sans](https://fonts.google.com/specimen/Josefin+Sans), [DM Sans](https://fonts.google.com/specimen/DM+Sans)
and [Amatic SC](https://fonts.google.com/specimen/Amatic+SC), all under the SIL Open Font License.

Site by AlexWilder-Dev.
