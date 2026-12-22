# Nati’s Whole Foods

A new website for **Nati’s Whole Foods**, chef Natale “Nati” Algieri’s wholefoods café and juice bar at
2 Fulham High Street, London SW6 3LQ. It was made to show Nati and is not the café’s official site. Their own
site, natiswholefoods.co.uk, is currently offline.

Plain static HTML, CSS and JavaScript. No build step, no framework and no scrolling library; GSAP (in
`assets/vendor/`) is there for the easter egg.

Live: https://alexwilder-dev.github.io/nati/ · Shop on a real Shopify catalogue: https://alexwilder-dev.github.io/nati/shop/?store=mock

## The story

The home page is one long painted wall that you walk along: the café’s own colours, a bay to a screen, all in one
direction. Everything on it is cut out of Nati’s photographs or is one of them hung at full strength. Pomegranate
seeds, from the logo on the fascia, drift through it all.

| Stop | Wall | |
| --- | --- | --- |
| 1 | Raspberry | The sign: NATI’S the full width of it, Nati behind his crates |
| 2 | Paper | Come in: the shopfront, what Nati’s is, the hours |
| 3 | Teal | This is Nati |
| 4–8 | Blush, raspberry, paper, blackboard, latte | Brunch, lunch boxes, pressed juices, protein shakes, Italian coffee |
| 9 | Teal | Pull up a chair: the room |
| 10 | Blush | Take a bit home: his two white shelves |
| 11 | Raspberry | 2 Fulham High Street: the pink chairs, order ahead, a live “open now” line |

After the last stop the page scrolls on normally into opening hours, directions and the footer.

**One system on every page.** The raspberry bar along the top is the fascia, and it is the same on the home, menu and
shop pages. Names are in the sign’s wide capitals (`.sign-type`), with an italic serif under them (`.under`). Words
sit on a wall, never on a photograph.

**Moving.** One wheel or trackpad gesture walks exactly one stop, however hard, up-and-down or sideways. All
four arrow keys, Page Up/Down and space do the same; held down, they keep walking. Home and End go to either end, and
tabbing to a link walks to its bay. It never rests between two stops. It’s all in `assets/js/story.js`: the page’s own
scroll position is the place on the wall, and one spring does all the moving, so a new press bends the walk instead of
restarting it.

**On a touch screen** the wall runs down the page instead of along it (`html.paged`). The bays are ordinary page
content, the browser does all the scrolling, and CSS scroll snapping catches one bay a swipe. No script runs while you
scroll. This is what Safari needs, and it is easy to break, so three rules:

- **Pin nothing across the foot of the screen.** Since iOS 26 Safari’s toolbars float over the page, but it won’t draw
  anything `fixed` or `sticky` underneath them. It cuts it off and paints a flat strip in the page’s background colour.
- **Let nothing change size when the toolbars come and go.** No `vh`, `dvh` or `resize` handling in the bays, only
  `svh` and `lvh`, which hold still. Words keep to `100svh`; walls and pictures run on down behind the toolbar, and
  `--under` is how far that is. iOS can show more of the page than `100lvh` covers, so `story.js` sets `--bay` there once.
- **Keep it cheap to draw.** The soft shadows are small pictures blurred beforehand (`assets/img/cut/shadow/`), not
  `drop-shadow` filters, and the seeds are a few small layers in each bay (`.fall`), not a canvas over the page.

`scripts/check-live.mjs` checks the first two after every deploy.

**Layout.** With a mouse, `.s-walk` is as tall as the walk is long, its `.stage` is sticky, and the `.track` of `.bay`s
slides sideways. Set `--bays` on `.s-walk` to the number of bays. Anything with `data-depth` passes faster than the wall and
`data-turn` tilts it. On upright screens each bay is a column: `.rise` puts the words first and lets the picture rise
from the floor.

**When it stacks.** Without JavaScript, with a mouse and reduced motion, or on a screen too short for every bay’s words to fit
(most phones held sideways), the bays stack down the page and scroll as normal. Nothing is ever cut off.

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

Everything comes from photographs of the café: the council’s November 2023 feature on Nati, the café’s NeoTaste
and KnowFulham listings, its own 2016 photos (the lunch boxes and the fruit crates), and one wide view of the room
today (`lounge-2048`), taken by a customer for Tripadvisor. A passer-by in its doorway has been painted out.
Packets are the makers’ own packshots.

The cut-outs in `assets/img/cut/` are those same photographs with the background removed. Small ones of objects were enlarged with
an upscaler; the rim of the brunch plate, cropped in the original, was
continued; and the crates were tidied where the counter showed through. Nati’s face is untouched.

None is licensed to us. Ask Nati (or the council) before this goes anywhere public, or swap in his own. The
originals and where each came from are in `research/photos/` (`SOURCES.md`).

## Easter egg

Tap the big NATI’S on the opening five times within a second. The photograph of Nati steps out and Lily the pomsky pops up from the bottom of the
screen and says woof, then Nati rises beside her, in his chef’s jacket, and hands her a chicken drumstick. Two bites, a happy face and
a heart, and after about five seconds they both go back down. Same Lily, taps and timing as on the other sites.
It’s all in `assets/js/lily.js`. With reduced motion, the moment simply appears for five seconds.

## Common edits

- **Opening hours:** the `HOURS` table at the top of `assets/js/common.js` (it drives the live status and the
  shop’s collection times), the hours tables in all three pages, and the `openingHoursSpecification` in
  `index.html`. Change them together.
- **Story text:** ordinary HTML in `index.html`, one `<article class="bay">` per stop on the walk. Its
  wall is the class next to it (`teal`, `blush`, `rasp`, `paper`, `chalk`, `tan`).
- **Menu:** `menu/index.html`. **Shop:** in Shopify once connected; until then `assets/js/catalogue.js`.

## Check it

```sh
python3 -m http.server 8000      # then open http://localhost:8000
python3 tools/check_site.py      # every local link and image exists, alt text, titles, one h1 per page
npm ci && node scripts/check-live.mjs http://localhost:8000/
```

`check-live.mjs` walks the story stop by stop on a phone and a desktop, checks that every stop shows
something new, that each arrow key moves exactly one, and that on a phone a finger scrolls the page itself with nothing
pinned across the foot of the screen, then the menu, then the shop: every product draws, add, choose a time, pay, finish a demo order. Locally, point it at any Chromium with `CHROMIUM_PATH=...`.

## Deploy

`.github/workflows/deploy.yml` publishes to GitHub Pages on every push to `main` (Pages source: **GitHub
Actions**). It copies the site into `_site`, points the absolute link-preview URLs at wherever Pages serves the
repo, checks every link, deploys, then runs the live check against the real address. It also runs straight
after any branch-based Pages build, so switching the Pages source can’t leave the wrong thing live.

The visit ping at the bottom of `index.html` posts to `https://ntfy.sh/YOUR-NTFY-TOPIC`. Replace that with your
own topic, and open the site once with `#me` on the end to stop it pinging for your own visits.

## Credits

Type: Cormorant Garamond and Josefin Sans (SIL Open Font License; texts in `assets/fonts/`). GSAP (standard
no-charge licence): see `assets/vendor/README.txt`.

Site by AlexWilder-Dev.
