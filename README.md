# Nati’s Whole Foods

A new website for **Nati’s Whole Foods**, chef Natale “Nati” Algieri’s wholefoods café and juice bar at
2 Fulham High Street, London SW6 3LQ. It was made to show Nati and is not the café’s official site. Their own
site, natiswholefoods.co.uk, is currently offline.

Plain static HTML and CSS, with GSAP + ScrollTrigger (scroll-linked animation) and Lenis (smooth scrolling)
in `assets/vendor/`. No build step and no framework.

Live: https://alexwilder-dev.github.io/nati/

## The story

The home page is one story, **a day at Nati’s**, told as you scroll. Each chapter holds the screen while the
camera moves over Nati’s own photographs, and a clock in the top bar keeps the story’s time, from half past
seven to seven o’clock. Pomegranate seeds, from the logo on the fascia, drift through it all.

1. **Opening, 7:30.** The corner of Fulham High Street, with the raspberry sign and the pink chairs. The camera
   goes in through the “Nati’s” lettering on the window and comes out inside, where the same lettering reads
   backwards on the glass and the “love” neon is lit. *Come in.*
2. **Buongiorno.** A line from Nati, on paper: *“When you believe in something, that energy connects to other people.”*
3. **Quarter to eight.** From the milk jug up to Nati laughing at the machine, then the ginseng coffee in his own words.
4. **The board.** Close on the chalkboard, the lattes set down one by one, then across to Nati himself: 1986,
   Claridge’s and the Royal Garden, then his own counter in 2016.
5. **Mezzogiorno.** On paper: the food he loved, reinvented. Brunch all day, then something slow.
6. **Three o’clock.** The camera settles on a latte while the words write themselves in.
7. **Five o’clock.** Class is out next door. Close on a pressed juice, then up to the window: juices, then shakes.
8. **Six o’clock.** Along the shelf of Italian things, up to the panettone, across to the record sleeves.
9. **Seven o’clock.** The same corner after dark; the window, the neon and the lamps come on, then off.
10. **Ci vediamo.** Order ahead, a live “open now” line, opening hours and how to find us.

**Pacing.** The story is a row of rest points, one per beat (`rests` in `assets/js/story.js`, plus the line
from Nati, the food chapter’s heading and cards, and the start of the close). When the scroll comes to rest
it settles on the next one in the direction of travel. One wheel or trackpad gesture moves at most one beat,
however hard; a long, continuous push carries on. A nudge under 8% of the screen springs back. Touch scrolls
natively and settles when momentum ends; the arrow keys, Page Up/Down and space step one beat at a time.
Below the close, scrolling is free. Tune with `COMMIT` and `IDLE` in the pacing block.

**The camera.** Each photograph sits in a frame sized to cover the screen. A camera position is a point in the
photo (as fractions of its width and height), a zoom, and where on screen that point should sit, with separate
values for phones, where the words sit lower. Positions are clamped so a photo never shows an edge.

Without JavaScript, or with reduced motion switched on, every scene shows its finished state and all the
words are in the HTML.

| URL | File | |
| --- | --- | --- |
| `/` | `index.html` | The story, ending in opening hours and directions (`#visit`) |
| `/menu/` | `menu/index.html` | The whole menu, set like a printed card |
| `/shop/` | `shop/index.html` | Order ahead and collect: from the counter, and from the shelf |

## The shop

Order-ahead click & collect, paid at the counter. Choose items (with the juice, shake, lunch box, coffee or
milk), then a collection time: every 15 minutes, from 20 minutes ahead until 15 minutes before closing, for the
next four open days. A tick-box says you’re in a class next door. Placing an order shows a confirmation and
sends nothing. There are no card fields. The basket is kept in the browser (`localStorage`).

- **From the counter:** pressed juices, protein shakes, lunch boxes, ginseng latte and coffee, at menu prices.
- **From the shelf:** Nati’s tomato pasta sauce (his late grandmother’s recipe), Caffè Guglielmo beans, Italian
  biscuits and Tre Marie panettone, all things on the café’s shelf. **Their prices are estimates** until Nati
  confirms them (`data-price` on each item in `shop/index.html`, in pence).

## What’s real

Every fact is from research, with a source for each in `research/notes.md`: the hours, phone, Instagram,
hygiene rating and award; Nati’s story and quotes (Hammersmith & Fulham Council, November 2023; Companies
House); and the menu and prices from Nati’s own menu page (now offline, mirrored on NeoTaste, undated, so
probably out of date). The lattes and iced latte are from the blackboard in the 2023 photos.

## Photos

Eight photographs: four from the council’s November 2023 feature on Nati, and four from the café’s NeoTaste and
KnowFulham listings. None is licensed to us. Ask Nati (or the council) before this goes anywhere public, or
swap in his own. A new shoot would slot straight into the same scenes. The originals and where each came from
are in `research/photos/` (`SOURCES.md`).

## Common edits

- **Opening hours:** the `HOURS` table at the top of `assets/js/common.js` (it drives the live status and the
  shop’s collection times), the hours tables in all three pages, and the `openingHoursSpecification` in
  `index.html`. Change them together.
- **Story text:** ordinary HTML in `index.html`, one `<section class="scene">` per chapter. Timings, rests and
  camera moves live in `assets/js/story.js`, one block per scene; positions run from 0 (scene start) to 1 (scene
  end). A scene’s `data-t0`/`data-t1` (minutes after midnight) set what the clock shows.
- **Menu:** `menu/index.html`. **Shop:** `shop/index.html`, one `<li class="item">` per product.

## Check it

```sh
python3 -m http.server 8000      # then open http://localhost:8000
python3 tools/check_site.py      # every local link and image exists, alt text, titles, one h1 per page
npm ci && node scripts/check-live.mjs http://localhost:8000/
```

`check-live.mjs` walks the story rest point by rest point on a phone and a desktop, checks that every beat shows
its words, then the menu, then places a demo order. Locally, point it at any Chromium with `CHROMIUM_PATH=...`.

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
