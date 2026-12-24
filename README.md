# Nati’s Whole Foods

A new website for **Nati’s Whole Foods**, chef Natale “Nati” Algieri’s wholefoods café and juice bar at
2 Fulham High Street, London SW6 3LQ. It was made to show Nati and is not the café’s official site. Their own
site, natiswholefoods.co.uk, is currently offline.

Plain static HTML and CSS, with GSAP + ScrollTrigger (scroll-linked animation) and Lenis (smooth scrolling)
in `assets/vendor/`. No build step and no framework.

Live: https://alexwilder-dev.github.io/nati/ · Shop on a real Shopify catalogue: https://alexwilder-dev.github.io/nati/shop/?store=mock

## The story

The home page is one story, told as you scroll. Each scene holds the screen while the camera moves over one
of Nati’s own photographs and its words come in. Pomegranate seeds, from the logo on the fascia, drift
through it all.

1. **Come in.** The corner of Fulham High Street, with the raspberry sign and the pink chairs. The camera goes
   in through the “Nati’s” lettering on the window and comes out inside, where the same lettering reads
   backwards on the glass. Then what Nati’s is, and the hours.
2. **This is Nati.** From the chalkboard across to Nati: 1986, Claridge’s and the Royal Garden, Ottoemezzo and
   Portobello; then his own words, the gluten intolerance, and Fulham High Street in 2016.
3. **The food he loved, reinvented.** On paper: brunch all day, then the lunch boxes.
4. **The juice bar.** All eight juices, then the protein shakes and the studios next door.
5. **Italian coffee.** Prices and milks, then the ginseng in Nati’s words and the lattes from the board.
6. **The room.** Books, sofas and the record sleeves, then what you can take home.
7. **See you on Fulham High Street.** Order ahead, a live “open now” line, opening hours and how to find us.

**Pacing.** The story is a row of rest points, one per beat (`rests` in `assets/js/story.js`, plus the food
chapter’s heading and cards, and the start of the close). One wheel, trackpad or finger gesture moves exactly one
beat, however hard, and whatever is left of it is absorbed, so a flick can’t skip a scene or run on past the start of
the close. The up and down arrows, Page Up/Down and space step one beat at a time. A card taller than a phone’s
screen gets extra stops, so nothing in it is missed. Below the close, scrolling is free.

**The camera.** Each photograph sits in a frame sized to cover the screen. A camera position is a point in the
photo (as fractions of its width and height), a zoom, and where on screen that point should sit, with separate
values for phones, where the words sit lower. Positions are clamped so a photo never shows an edge.

Without JavaScript, or with reduced motion switched on, every scene shows its finished state and all the
words are in the HTML.

**Its own look.** The home page is styled by `assets/css/home.css`; the menu and the shop, on their painted walls, by
`assets/css/site.css`. Neither file affects the other’s pages.

**Between the pages.** Three things tie the two looks together.

- **The blind** (`assets/css/crossing.css`, and “Crossing” in `common.js`). Leaving a page, the fascia’s raspberry comes
  down over it like a shop blind. On the menu and in the shop it stays as the sign at the top, and the name settles
  into it. Going home it goes up on the shopfront. It’s a cross-document view transition of about 0.9 seconds. Browsers
  without them, and anyone with reduced motion on, get an ordinary page load. The blind waits for the next page’s main
  picture, for 1.5 seconds at most. A tap made while it’s moving finishes it at once and still counts.
- **The seeds** carry on down the sign on both pages, behind its lettering. They stay inside it, and fade out before
  they reach the small print or the buttons.
- **The Italian lines** above the home page’s headings (In cucina, Il caffè, Per casa) sit above the matching sections
  of the menu and the shop.

**On iPhones.** Since iOS 26, Safari’s toolbar floats over the page, which shows behind it to the edge of the glass.
Anything pinned to the screen (`sticky` or `fixed`) stops above the toolbar and leaves a flat strip. So on touch screens
(`.held`, set by `story.js`) the scenes aren’t pinned. Each is ordinary page content as tall as the glass, and `hold()`
moves it down by exactly as far as the page has scrolled, in the same frame, so it stands still. With a mouse the scenes
are sticky, as they always were. These rules keep it working:

- **Pin nothing across the foot of the screen.** The seeds’ canvas stops short of it, and they fade out first.
- **Let nothing change size when the toolbars come and go.** Use `svh`, `lvh`, `--fold` (the screen above the toolbar,
  where the words sit) and `--glass` (all of it). No `dvh`, no `window.innerHeight` and no height media queries.
- **Inside the story, only the script scrolls.** Browsers won’t let a script stop a page a thumb already has moving, so a
  thumb must never be able to move this one. The close (`.below`) therefore scrolls by itself on touch screens, sealed at
  its top. When it shared the page’s scroll, a swipe up from the bottom ran on into the story and the two fought: the
  page shook. Test this frame by frame, not by where the page ends up.

| URL | File | |
| --- | --- | --- |
| `/` | `index.html` | The story, ending in opening hours and directions (`#visit`) |
| `/menu/` | `menu/index.html` | The whole menu, on his blackboard |
| `/shop/` | `shop/index.html` | Order ahead and pay; take a bit home |

## The shop

Everything is **paid for in advance** and collected from the counter at a time the customer picks: every 15
minutes, from 20 minutes ahead until 15 minutes before closing, for the next four open days. A tick-box says
they’re in a class next door, so it’s ready when they come out.

- **Order ahead:** the ginseng latte as the signature piece, then cards that hold their lists: pressed juices,
  protein shakes, coffee & lattes (milk chosen once for the card) and lunch boxes.
- **From the shelf:** Nati’s tomato pasta sauce and the Tre Marie panettone as signature pieces, then Caffè
  Guglielmo beans and Italian biscuits.
- **Tabs:** a sticky row narrows the whole shop to All, Coffee, Juices, Shakes, Lunch, Pantry or Christmas,
  each with a count. A tab is kept in the address, so `shop/#juices` opens on juices.
  - **Local catalogue:** each product’s `filters` decide its tabs.
  - **Shopify:** tags like `filter:coffee` decide them, and a new tag name makes a new tab.

**Payment: Shopify.** The site is static, so it uses Shopify’s Storefront API, which needs no server of its own:
- the basket goes to **Shopify’s secure checkout** (card, Apple Pay, Google Pay, emailed receipt)
- the collection time and the “after class” flag arrive on the order as attributes and a note
- Nati sees each order in the Shopify app

To connect it, put the store’s `.myshopify.com` domain and a Storefront API public token in
`assets/js/shop-config.js` (instructions are in the file). From then on products, prices, stock and **photos
come from Shopify**. Nati uploads or changes them in the Shopify app, and the site follows. Tag products in
Shopify `counter` or `shelf`, and `signature` or `list`, to choose where and how each one shows.

Until a store is connected, the shop runs on `assets/js/catalogue.js`. Pressing Pay opens a clearly labelled
demonstration step instead of a checkout, and nothing is charged. There are no card fields on the site, ever;
cards are only entered on Shopify’s checkout.

- **Try it on a real Shopify catalogue:** open `/shop/?store=mock`. That runs the shop on Shopify’s public test
  store (mock.shop) and goes through to its test checkout.
- **Test the connection:** `node scripts/test-shopify.mjs` checks against the same store that products load,
  options map to rows and choices, a variant resolves, and a cart with the collection time comes back with a
  checkout link.

**Photos.**
- **Shopify connected:** a product’s photo is its Shopify image.
- **Not connected:** drop a photo into `assets/img/shop/` and point that product’s `image` at it in
  `catalogue.js`.
- **Cut-outs:** a picture with a transparent background can stand on a painted wall: give the product’s `image` a
  `wall` (`rasp`, `teal`, `blush`, `tan`, `paper`) with a `size`, `x`, `y` and `turn`. Signature pieces take the
  wall right across the card.
- **No photo yet:** the product shows a label on its wall. Only the tomato sauce does now.
- **Packshots:** in Shopify every image is treated as a packshot, shown whole on paper, unless the product is tagged
  `photo`, which makes it fill its frame instead.
- **Where the images came from:**
  - Coffee, juice, latte and shelf: the café’s own photos (2023).
  - Lunch boxes and the shakes card (the counter and blackboard): the café’s 2016 photos on its old Wix site.
  - Packshots: Tre Marie’s site (Galbusera), Guglielmo’s US distributor, and Barilla’s own uploads to Open
    Food Facts and a retailer for the Mulino Bianco and Pavesi packs.
  - Sources and caveats are in `research/photos/shop/SOURCES.md` and `research/photos/more/SOURCES.md`.
- **Best guesses to confirm with Nati:**
  - The café’s panettone boxes are the older striped Tre Marie design; the cake is the same.
  - The Guglielmo blend is read from a low-resolution photo (Bar 5 Stelle, 1 kg).
  - The “Integrali” on his shelf are Fette Integrali rusks.
  - There is no photo of the sauce, a shake or the ginseng latte anywhere online, and Motion Nutrition no
    longer sells whey, so those want his own photos.

**Prices.** Counter prices are from Nati’s menu. Shelf prices (sauce, beans, biscuits, panettone) are
**estimates** until he confirms them (`estimate: true` in `catalogue.js`).

## What’s real

Every fact is from research, with a source for each in `research/notes.md`: the hours, phone, Instagram,
hygiene rating and award; Nati’s story and quotes (Hammersmith & Fulham Council, November 2023; Companies
House); and the menu and prices from Nati’s own menu page (now offline, mirrored on NeoTaste, undated, so
probably out of date). The lattes and iced latte are from the blackboard in the 2023 photos.

## Photos

The home page shows them as they are, the camera moving over each one. Everything comes from photographs of the café: the council’s November 2023 feature on Nati, the café’s NeoTaste
and KnowFulham listings, its own 2016 photos (the lunch boxes and the fruit crates), and one wide view of the room
today (`lounge-2048`), taken by a customer for Tripadvisor. A passer-by in its doorway has been painted out.
Packets are the makers’ own packshots.

The cut-outs on the menu and in the shop (`assets/img/cut/`) are those same photographs with the background removed.
Small ones of objects were enlarged with an upscaler, and the crates were tidied where the counter showed through. Nati’s face is untouched.

None is licensed to us. Ask Nati (or the council) before this goes anywhere public, or swap in his own. The
originals and where each came from are in `research/photos/` (`SOURCES.md`).

## Easter egg

Tap the big NATI’S on the opening five times within a second. Lily the pomsky pops up from the bottom of the
screen and says woof, then Nati rises beside her, in his chef’s jacket, and hands her a chicken drumstick. Two bites, a happy face and
a heart, and after about five seconds they both go back down. Same Lily, taps and timing as on the other sites.
It’s all in `assets/js/lily.js`. With reduced motion, the moment simply appears for five seconds.

## Common edits

- **Opening hours:** the `HOURS` table at the top of `assets/js/common.js` (it drives the live status and the
  shop’s collection times), the hours tables in all three pages, and the `openingHoursSpecification` in
  `index.html`. Change them together.
- **Story text:** ordinary HTML in `index.html`, one `<section class="scene">` per chapter. Rests, beats and
  camera moves live in `assets/js/story.js`, one block per scene; positions run from 0 (scene start) to 1 (scene
  end).
- **Menu:** `menu/index.html`. **Shop:** in Shopify once connected; until then `assets/js/catalogue.js`.

## Check it

```sh
python3 -m http.server 8000      # then open http://localhost:8000
python3 tools/check_site.py      # every local link and image exists, alt text, titles, one h1 per page
npm ci && node scripts/check-live.mjs http://localhost:8000/
```

`check-live.mjs` walks the story stop by stop on a phone and a desktop, checks that every stop shows its words and
that an arrow key moves exactly one, and that on the phone nothing is pinned across the foot of the screen, then the menu, then the shop: every product draws, add, choose a time, pay, finish a demo order. Locally, point it at any Chromium with `CHROMIUM_PATH=...`.

## Deploy

`.github/workflows/deploy.yml` publishes to GitHub Pages on every push to `main` (Pages source: **GitHub
Actions**). It copies the site into `_site`, points the absolute link-preview URLs at wherever Pages serves the
repo, checks every link, deploys, then runs the live check against the real address. It also runs straight
after any branch-based Pages build, so switching the Pages source can’t leave the wrong thing live.

The visit ping at the bottom of `index.html` posts to `https://ntfy.sh/YOUR-NTFY-TOPIC`. Replace that with your
own topic, and open the site once with `#me` on the end to stop it pinging for your own visits.

## Credits

Type: Cormorant Garamond and Josefin Sans (SIL Open Font License; texts in `assets/fonts/`). GSAP (standard
no-charge licence) and Lenis (MIT): see `assets/vendor/README.txt`.

Site by AlexWilder-Dev.
