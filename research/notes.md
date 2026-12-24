# Nati's Whole Foods: research notes

Compiled 2026-12-18. This is the independent café and juice bar at **2 Fulham High Street, London SW6 3LQ**. It is NOT Whole Foods Market at Fulham Broadway.
Every fact has a source URL. Copies of key pages are saved in `research/sources/`. Confidence levels:
- **[confirmed]**: read directly on the live page today.
- **[snippet]**: seen only in search-engine result snippets of a page that is now offline or blocked.
- **[unverified]**: a single weak or third-party source.

---

## 1. Identity & contact

| Item | Value | Source |
|---|---|---|
| Trading name | Nati's Whole Foods (shop sign and council). Also written "Nati's Wholefoods" (TripAdvisor, Facebook, Companies House) and "Natis Wholefoods" (FSA, listings) | Shopfront photo `photos/shopfront-01.jpg`; https://www.lbhf.gov.uk/news/2023/11/meet-chef-natale-buzzing-fulham-high-street-wholefoods-cafe [confirmed] |
| Instagram display name | **"Nati's coffee"** (@natis.wholefoods). This may be a newer emphasis or rebrand toward coffee; worth asking Nati | https://www.instagram.com/natis.wholefoods/ [snippet] |
| Address | 2 Fulham High Street, London SW6 3LQ. Registered office: "Unit 1, 2 Fulham High Street" | https://ratings.food.gov.uk/business/878847/natis-wholefoods ; https://find-and-update.company-information.service.gov.uk/company/10469207 [confirmed] |
| Address quirks | The council's Healthier Catering Commitment list gives "3 Fulham High Street, SW6 3LQ". AllInLondon gives postcode SW6 3JH. Use **2 Fulham High Street, SW6 3LQ** | https://www.lbhf.gov.uk/business/food-safety/healthier-catering-commitment [confirmed]; https://www.allinlondon.co.uk/directory/cafes-tea-rooms/215205-natis [snippet] |
| Geo | 51.471106, -0.211324. Near Putney Bridge tube (District line), listed as 0.22 miles away, and close to Bishop's Park / Fulham Palace | FSA API (`sources/fsa-878847.json`); https://hampsteadvillagelondon.com/natis-wholefoods-29445/ [confirmed] |
| Phone | **020 7871 2777**. AllInLondon also gives this number for Bootcamp Pilates at the same address, so the line **may be shared with the studio** | https://neotaste.com/gb/restaurants/london/natis-wholefoods ; https://hampsteadvillagelondon.com/natis-wholefoods-29445/ [confirmed]; https://www.allinlondon.co.uk/directory/health-clubs/202892-bootcamp-pilates [snippet] |
| Email | No café-specific email found. The café's old contact page directed enquiries to **fulham@bootcamppilates.com** | https://www.natiswholefoods.co.uk/contact-1 [snippet; site offline] |
| Website | https://www.natiswholefoods.co.uk/ is a Wix site. **It is currently DOWN**: on 2026-12-18 it returned a Wix "ConnectYourDomain" 404 error, which means the domain is no longer connected to the Wix site. Known pages were `/` (HOME), `/about`, `/menu-1` and `/contact-1`. The Wayback Machine has a snapshot from 2026-08-11 (http://web.archive.org/web/20260811051154/https://www.natiswholefoods.co.uk/), but web.archive.org was unreachable from this environment | Direct fetch [confirmed]; archive.org availability API [confirmed] |
| Company | NATI'S WHOLEFOODS LIMITED, no. 10469207. **Active.** Incorporated 8 Nov 2016. SIC codes 56102 (unlicensed restaurants & cafés) and 56103 (take-away). Last confirmation statement 7 Nov 2026; last accounts to 30 Nov 2025. Directors: **Natale Algieri** (appointed 14 Jun 2018) and **Elliot Douglas Lake** (appointed 8 Nov 2016, the business partner who runs Pilates Circuit) | https://find-and-update.company-information.service.gov.uk/company/10469207 and `/officers` [confirmed] |
| Still trading? | Probably yes. The company is active with a Nov 2026 filing, and KnowFulham shows "Open now" with "Open status checked December 2026". However, the website is offline and the Instagram name has changed, so **confirm with Nati** | https://knowfulham.com/guides/healthy [confirmed] |

## 2. Hours

The sources agree on these hours: **Mon–Fri 7:30am–7:00pm; Sat–Sun 8:00am–5:00pm**.
- NeoTaste (Mon–Fri 07:30–19:00; Sat–Sun 08:00–17:00): https://neotaste.com/gb/restaurants/london/natis-wholefoods [confirmed]
- KnowFulham (same hours, checked Dec 2026): https://knowfulham.com/place/natis-wholefoods [confirmed]
- Hampstead Village London (same hours, Google-derived): https://hampsteadvillagelondon.com/natis-wholefoods-29445/ [confirmed]
- The café's own home/contact page said "Monday - Friday 7.30am - 7pm", weekends 8am–5pm: https://www.natiswholefoods.co.uk/ [snippet]
- Conflicting outliers to ignore: MyWateringHole (11:00–22:00 daily) and Big Red Directory (Thu–Sat evening sessions), both from search snippets. These look like template data.

## 3. Story

**Primary source:** H&F Council news, "Meet chef Natale from buzzing Fulham High Street wholefoods café", published **8 November 2023**. The page is **live again** (HTTP 200 on 2026-12-18): https://www.lbhf.gov.uk/news/2023/11/meet-chef-natale-buzzing-fulham-high-street-wholefoods-cafe (also https://www.lbhf.gov.uk/node/7864). The full text is saved at `sources/lbhf-article-2023-11-08.txt`. The article links to https://www.natiswholefoods.co.uk/, https://www.pilatescircuit.co.uk/fulham/ and https://paolasbodybarre.squarespace.com/.

Key facts from the article:
- Natale Algieri ("known as Nati") is Italian-born. He moved to London in **1986** and has "spent almost four decades in hospitality".
- He spent 10 years as a chef at luxury hotels including **Claridge's** and the **Royal Garden Hotel**.
- He was previously involved with **Locanda Ottoemezzo** in Kensington, "where William and Kate, the now Prince and Princess of Wales, dined in their dating days". He also "previously ran a business a stone's throw from Portobello Road Market".
- Nati's "Launched seven years ago" (i.e. about 2016, which matches the Nov 2016 incorporation). It is described as a "buzzing café and juice bar" and "a hub for health and wellbeing".
- "Fresh fruit and vegetables line the counter, ready to be transformed into juices and protein smoothies, while ingredients like amaranth and quinoa are a staple on the menu."
- Produce "comes directly from New Covent Garden Market".
- The menu includes "a range of kids' health smoothies packed with colourful fruit combinations".
- His passion for health "was ignited when he discovered he suffered some food intolerances".
- "Gluten-free grains form the base of lunchboxes topped with ingredients ranging from kale, spinach, beans and peas to lentils, feta cheese, smoked tofu and chicken."
- "jars of homemade tomato pasta sauce to take home, made with Nati's family recipe from his late grandmother."
- Coffee: "espresso and cappuccino on offer alongside matcha latte, super latte with blue spirulina, and ginseng coffee."
- The café recently won **H&F's Healthier Catering Commitment award**.

**Verbatim Nati quotes** (all from the council article):
- "When you believe in something, that energy connects to other people."
- "It's such a lovely community here and I really care about the quality of the food, which translates to the trust my customers give me. I'm so passionate about good food, so I enjoy sharing that."
- "I was always doing pasta and traditional Italian food, but when I found I had a gluten intolerance, I wanted to try to reinvent the food I loved."
- "It's been very popular and I think my customers can taste the special touch I add to everything I make."
- "I introduced the ginseng coffee two years ago and it's been very successful." (so ginseng coffee arrived around 2021)
- "The ginseng root is believed to be a natural energiser, and help with stress, as well as improving concentration."
- "I'm a very positive person and I think that helps develop wonderful relationships with my customers."
- "I believe if you look after yourself, you can keep your body and mind full of energy, whatever life throws at you."

**Secondary bio source [snippet, unverified wording]:** Bootcamp Pilates's old café page (https://www.beautcamppilates.co.uk/fulham/class/cafe/) described the café as the brand's **first healthy-eating café**, next to the Fulham studio and open to the public and to clients, serving organic breakfast, lunch and snacks. It said Nati came from **Calabria** in 1986, worked at Claridge's, opened his first deli in Kensington, "**Ottomezzo**", after 10 years, and in **2009 opened "Respiro" in Portobello**. Dishes named on that page included a "**Bootcamp Box**" (paprika chicken and bulgur stir-fry) and courgetti. **Warning:** that domain now redirects to a casino spam page, so do not link to it.

**Coffee brand [photo evidence, unverified]:** the retail shelf photo shows black bags of **Guglielmo** coffee, a Calabrian roaster, and a "GUGLIE…" tin sits by the machine in the council photo. That fits his Calabrian roots, but confirm with Nati.

**Earlier name [unverified]:** foodhygieneratings.org.uk uses the URL slug `maloca-2-fulham-high-street` for "Natis Wholefoods" (https://www.foodhygieneratings.org.uk/maloca-2-fulham-high-street, search result). The FSA's local-authority business ID is "2014/00021/COMB", which suggests the premises were first registered in 2014. Nothing else about "Maloca" was found.

## 4. Menu

### 4a. Full menu with prices: NeoTaste listing
Source: https://neotaste.com/gb/restaurants/london/natis-wholefoods, retrieved 2026-12-18; full text in `sources/neotaste-listing.txt`.
Search snippets show this menu **matches the café's own menu page** https://www.natiswholefoods.co.uk/menu-1, which headed the Lunch Box section "Healthy Food Prepared daily" and the teas "Super Tea, £2.50 Per Pot".
**The menu is undated, and the prices look old.** It lists a latte at £2.50, while the Nov 2023 chalkboard (4b) shows specialty lattes at about £3.70. Treat these as indicative only.

**All-Day Brunch**
- Tazza Natural Yogurt with Honey, Flax Seed and a Mix of Blueberries, Strawberries and Chia Seeds: £2.50
- Vegetable, Lentil and Amaranth Soup: £3.00
- Eggs Baked In Avocado with beetroot: £4.95
- Gluten free bread with scrambled eggs, mixed salad and chicken: £4.95
- Protein Bagel, Eggs, Salad, Chicken, yogurt and cucumber: £4.95
- Frittata with Kale and Gluten free bread: £4.95
- Lentils, Quinoa, Amaranth Grain and 2 fried eggs: £4.95

**Lunch Box** ("Healthy Food Prepared daily", per the own-site snippet)
- Bulgar, Lentil, Quinoa, Amaranth, Pettis Pois, Sweetcorn with Salmon: £4.00
- Bulgar, Lentil, Amaranth, Sweet potato with Pesto Chicken: £4.00
- Bulgar, Lentil, Quinoa, Amaranth, Pettis Pois, Sweetcorn, Broccoli and sweet potato: £4.00 (vegetarian, possibly vegan)
- Bulgar, Lentil, Quinoa, Amaranth, Pettis Pois, Sweetcorn with Cod: £4.00
- Gluten free pasta with Bolognese Sauce: £4.00

Spelling note: the source spells these "Bulgar" and "Pettis Pois"; the correct forms are bulgur and petits pois. Bulgur is wheat and **not gluten-free**. Only the bread and pasta are labelled GF on the menu.

**Protein Shakes: £4.50 each**
- Motion Nutrition – All Natural Organic Whey Protein Concentrate from Grass fed Cows
- Banana, Peanut Butter, Raw Cacao Powder and Almond Milk
- Mixed Berries, pre workout Energizer Powder and Almond Milk
- Pear, Apple, Kale and Organic Pure Whey Protein Powder and Almond Milk
- Aloe-Vera, Mango, Papaya, Organic Coconut Whey Protein Powder and Coconut Milk
- Blueberries, Melon, Pomegranate, Post Work-out Organic Vegan Powder and Oat Milk (vegan)
- Nutty mix, Good hemp milk, Banana, Chia Seed, Raw Cacao Protein Powder

**Pressed Fresh Juices: £4.00 each**
- Avocado, Green Apple, Celery, Lemon
- Apple, Carrot, Ginger
- Kale, Pear, Spinach, Cucumber
- Beetroot, Carrot, Pomegranate
- Beetroot, Orange, Lime
- Cucumber, Celery, Kale, Parsley, Chia Seeds
- Melon, Mint, Apple
- Orange, Apple

**Coffee**
- Espresso £1.50 · Double Espresso £2.50 · Cappuccino £2.50 · Latte £2.50 · Iced Latte £3.00 · Flat White £2.50 · Americano £2.50 · Protein Coffee £3.50
- Special milk +50p (Almond, Soya, Coconut, Oat, Rice, Hemp)

**Super Tea: £2.50 per pot**
- Orange Zest, Lemon Grass, Root Ginger
- Lemon Grass, Silver Needle Tea, Goji Berries
- Rose Buds, Chrysanthemum, Jasmine Flowers, Goji Berries
- Whole Mint Leave, Fennel Seed, Sena Leaf
- Jasmine Flowers, Jasmine Pearl Tea

**Tea**
- Matcha Green Tea £2.50 · Other Teas £1.50

### 4b. In-café chalkboard, Nov 2023
Read off the council photos `photos/nati-portrait-chalkboard.jpg` and `photos/nati-making-coffee.jpg`. Partly legible, so the price alignment is my best reading.
- Matcha Latte £2.50 (alignment uncertain)
- Turmeric Latte £3.70
- Tea £3.70 ("take away £2.50")
- Herbal Tea £3.70
- Cacao Hot Choc £3.70
- Chai Latte £3.70
- Ginseng Latte £3.70
- Super Latte Blue Spirulina £3.70
- Mocha Latte £3.70
- Iced Latte £4.00
- Americano (price cut off)
- Juice board: Carrot·Turmeric·Lime; Apple·Celery·Turmeric; Cucumber·Lemon·Parsley; Lime·Beetroot·Cucumber; Apple·Ginger·Lemon (partly legible); "Pomegranate" (faded).
- A framed "GINSENG COFFEE" poster lists benefits, roughly: natural energiser, anti-stress, improves memory and concentration, reinforces the immune system (small text, partly legible).

### 4c. Other menu mentions
- Kids' health smoothies, ginseng coffee, matcha latte and super latte with blue spirulina. Lunchboxes contain kale, spinach, beans, peas, lentils, feta, smoked tofu and chicken (council, Nov 2023, URL above).
- Shopfront and window wording: "COFFEE · PRESSED JUICES · SALAD LUNCH BOXES · PROTEIN SHAKES" (council photo, Nov 2023).
- **Ginger shots** exist: NeoTaste offers a "FREE Ginger Shot (~£2 value)" with any food (NeoTaste URL above).
- Dietary positioning: gluten-free and dairy-free options, "Clean eating brunch spot with gluten and dairy free options", and kid-friendly ("Good for kids") per the Google-derived summary at https://hampsteadvillagelondon.com/natis-wholefoods-29445/.

## 5. Retail / take-home (for the shop page)

| Item | Evidence | Source | Confidence |
|---|---|---|---|
| **Homemade tomato pasta sauce in jars**, made to his late grandmother's family recipe | "Classic Italian tastes are still evident, with jars of homemade tomato pasta sauce to take home, made with Nati's family recipe from his late grandmother." | Council article, Nov 2023 (URL above) | Confirmed that it existed in 2023. **Product name, jar size and price NOT found**, and it is not known whether it is still sold |
| "A wide range of organic & natural products" | From the café's own About page: "A friendly, relaxed cafe based in Fulham, run in conjunction with Bootcamp Pilates Fulham … also sells a wide range of organic & natural products" | https://www.natiswholefoods.co.uk/about ; https://www.facebook.com/natiswholefoods/about | [snippet], site offline. Exact wording unverified |
| Shelf of packaged Italian groceries | Photo shows: **Guglielmo coffee beans** (bags; price tag illegible); **Mulino Bianco** biscuits (Cuor di Mela, Integrali); **Pavesi Gocciole**; **Oatly** oat-milk cartons; assorted jars; **Fiji water**; **Tre Marie "Il Panettone Milanese"** gift boxes (probably seasonal); amber glass bottles and gold-lidded jars with plain white labels (contents unknown, possibly house products) | `photos/interior-retail-shelves-music-wall.jpg` (from https://knowfulham.com/place/natis-wholefoods) | Photo evidence, undated. No prices legible |
| Matcha pouch and other packets on a shelf by the counter | Visible in the council coffee photo | `photos/nati-making-coffee.jpg` | Photo, Nov 2023 |
| "Italian products" | Google-derived summary: "Delicious food, coffee, and Italian products" | https://hampsteadvillagelondon.com/natis-wholefoods-29445/ | [unverified] AI-style summary |
| "Bulk bins of grains and nuts, a solid selection of organic produce, supplements…" | KnowFulham calls it "A proper health food shop on Fulham High Street…" and lists it under "Shops" as "Organic health food shop and cafe" | https://knowfulham.com/place/natis-wholefoods | **LOW confidence.** Generic directory copy; no photo shows bulk bins. Do not rely on it |
| Juices to go | Pressed juices £4.00, served in takeaway domed cups (photo) | NeoTaste menu; `photos/juice-carrot-interior-window.jpg` | Confirmed |
| Ginger shots | "FREE Ginger Shot ~£2 value" deal | NeoTaste | Confirmed on listing |
| Event / space hire | "Event hire available for up to 50 people, with additional space to accommodate 100+ people"; enquiries to fulham@bootcamppilates.com | https://www.natiswholefoods.co.uk/contact-1 | [snippet], old, unverified |
| Gift cards | Not found | — | — |
| Catering / platters | Not found | — | — |
| Juice cleanses / programmes | Not found | — | — |
| Ginseng coffee sachets / retail packs | Not found. Ginseng coffee is served as a drink only | Council article | — |
| Granola, nut butters, honey, olive oil, GF pasta for retail | Not found. Honey and peanut butter appear only as menu ingredients; GF pasta only as a dish | NeoTaste | — |
| Delivery apps | Not found on Deliveroo, Uber Eats or Just Eat (search) | WebSearch, 2026-12-18 | Absence likely but not proven |
| NeoTaste deals | "2for1 Main Item" (~£4 value) and "FREE Ginger Shot" | NeoTaste | Confirmed on listing |

Neighbour precedent: Paola's BodyBarre (same building) runs an online "Shop" on its site (https://www.paolasbodybarre.com/), selling Bala Bangles and PBB socks.

## 6. Reviews & ratings

**Few verbatim customer reviews could be retrieved.** TripAdvisor, Google Maps, TinyFork and Facebook all blocked automated access. What exists:

| Platform | Rating | Count | Source |
|---|---|---|---|
| Google | **4.7 / 5** | count unknown | https://hampsteadvillagelondon.com/natis-wholefoods-29445/ ("Rated: 4.7/5 on Google.") [confirmed on that page; not checked on Google] |
| TinyFork | 4.3 / 5 | 35 reviews (probably Google-derived, older) | https://tinyfork.co.uk/restaurant/natis-wholefoods [snippet] |
| TripAdvisor | 5.0 / 5 | 1 review | https://www.tripadvisor.co.uk/Restaurant_Review-g186338-d27246632-Reviews-Nati_s_Wholefoods-London_England.html [snippet] |
| NeoTaste | 5.0 | 1 rating, 0 written | NeoTaste URL [confirmed] |
| KnowFulham | "Worth a visit? 100% agree" (1 vote); ranked **No. 1** in "8 Best Healthy Restaurants & Cafes in Fulham (2026)" | — | https://knowfulham.com/guides/healthy [confirmed] |

Quotes:
1. **"Best coffe in London"** [sic]. TripAdvisor review title by **Giovanni A**, 5 stars, September 2024: https://www.tripadvisor.co.uk/ShowUserReviews-g186338-d27246632-r968810086-Nati_s_Wholefoods-London_England.html. Search snippets give the body as praising the coffee, the healthy, tasty food and the warm, welcoming owner, and include the near-verbatim phrase **"protein shakes are very good as well as pressed juices"** [snippet; full text not retrieved].
2. KnowFulham local tip (editorial, not a customer): **"Go for a salad lunch box, a pressed juice or a protein shake."** https://knowfulham.com/place/natis-wholefoods [confirmed]
3. Google-derived review highlights (machine summaries, **not quotes**; do not attribute to a person), from https://hampsteadvillagelondon.com/natis-wholefoods-29445/:
   - "Friendly owner who recommends delicious dishes"
   - "Wide variety of tasty protein shakes and smoothies"
   - "Delicious food, coffee, and Italian products"
   - "Favorite spot for lunch with comfortable atmosphere"
   - "Passionate owner and excellent coffee"
   - "Clean eating brunch spot with gluten and dairy free options."
   - Listed amenities: Takeaway, Dine-in, Great tea selection, Wheelchair-accessible entrance, Good for kids, card/NFC payments.

**Gap:** 4–8 real named customer quotes are still needed. Get them from Google Maps manually, or ask Nati for permission to use his Google reviews.

## 7. Space & atmosphere (for design direction)

- Council, Nov 2023: "the cosy café's relaxed atmosphere, with its stacks of books, comfy sofas and walls adorned with 12-inch vinyl covers from Nati's favourite music spanning David Bowie to Pink Floyd, means it's a hub for all." (URL above)
- Own site / Facebook: "A friendly, relaxed cafe based in Fulham" [snippet].
- What the photos show:
  - **Exterior:** yellow London stock-brick corner building; **crimson/raspberry fascia signs** with white sans-serif capitals; a round logo mark like a pomegranate or seed pod; black coach lamps; **pink metal bistro tables and chairs** on the pavement; a big window with white lettering and a purple **"love" neon**.
  - **Interior:** walls in **teal-green and pillar-box red** blocks plus warm grey; distressed white-painted floorboards with a red floor stripe; grey sofas with rust and grey cushions; shabby-chic cream coffee tables; succulents and ferns; framed record sleeves (Bowie *Aladdin Sane*, *Saturday Night Fever*, Stones *Some Girls*, Elvis *Paradise, Hawaiian Style*, the Stones tongue); an acoustic guitar and mic stand; blackboard menus in white chalk; a big front window with a view of red buses.
  - **Printed window menu:** headed "NATI'S Wholefoods" in a pinkish serif (illegible otherwise).
- Brand palette cues: raspberry/crimson, teal-green, red, white and warm brick; purple neon accent.

## 8. Neighbours in the same building

- **Pilates Circuit, Fulham.** A reformer Pilates studio run by **Elliot Lake** (founder and head trainer; also a director of Nati's Wholefoods Ltd).
  - Site: https://www.pilatescircuit.co.uk/fulham/ (linked from the council article; it did not load from this environment).
  - Directory listings: "2, 4 Fulham High St, London SW6 3LQ", next to Moat Gardens near Bishop's Park. Intro offer "3 classes £35". Sources: https://pilatesstudios.uk/london/fulham/pilates-circuit-fulham and https://wellhub.com/en-uk/search/partners/pilates-circuit-fulham-studio/ [snippet].
  - Team page: https://www.pilatescircuit.co.uk/our-team/ ("Elliot Lake, Head Trainer of Pilates Circuit and Bootcamp Pilates") [snippet].
- **Bootcamp Pilates Fulham.** The earlier brand at the same address; the café was originally "run in conjunction with" it.
  - A "BOOTCAMP PILATES →" plaque was still on the wall in Nov 2023 (shopfront photo).
  - Old domain bootcamppilates.co.uk did not respond. The look-alike beautcamppilates.co.uk is now casino spam.
- **Paola's BodyBarre (PBB).** Studio address "2/2 Fulham High Street SW6 3LQ"; info@paolasbodybarre.com.
  - Site: https://www.paolasbodybarre.com/pages/contact [confirmed]. The council links to https://paolasbodybarre.squarespace.com/, which now returns 404.
  - Founded by Paola Di Lanzo (barre, Pilates, TRX, yoga) per https://classpass.com/studios/paolas-bodybarre-london [snippet].
  - No café photos were found on these sites.

## 9. Food hygiene

- **FHRS rating 5 ("Very good")**, inspected **28 September 2023**, Hammersmith & Fulham. FHRSID 878847, business name "Natis Wholefoods".
- Component scores: Hygiene 5, Structural 5, Confidence in management 5. On the FSA scale, where 0 is best, 5 = "Good".
- No new rating pending.
- Sources: https://ratings.food.gov.uk/business/878847/natis-wholefoods ; API copy at `sources/fsa-878847.json` [confirmed].

## 10. Press & recognition

- H&F Council feature, 8 Nov 2023 (see §3). This is the only real press found.
- **Healthier Catering Commitment** award holder, listed as "Natis Wholefoods, 3 Fulham High Street, SW6 3LQ" on https://www.lbhf.gov.uk/business/food-safety/healthier-catering-commitment [confirmed].
- KnowFulham ranks it No. 1 in "8 Best Healthy Restaurants & Cafes in Fulham (2026)" and tags it "Healthy · Hidden Gem": https://knowfulham.com/guides/healthy [confirmed; a small directory site, not press].
- Not found: Time Out, Evening Standard, SW Londoner, Fulham & Hammersmith Chronicle, local blogs. H&F's "TUCK IN: 35 must-visit restaurants in Fulham" (Jan 2025) now returns 404, so it could not be checked whether Nati's was included.

## 11. Socials & links

- Instagram: https://www.instagram.com/natis.wholefoods/. Display name "Nati's coffee", about 322 followers and 59 posts. Bio (per snippet): "Authentic Italian coffee, protein drinks & healthy eats, where great flavor meets wellness". [snippet; Instagram rate-limited direct access]
- Facebook: https://www.facebook.com/natiswholefoods/ (login wall) [snippet]
- Website (offline): https://www.natiswholefoods.co.uk/
- TripAdvisor: https://www.tripadvisor.co.uk/Restaurant_Review-g186338-d27246632-Reviews-Nati_s_Wholefoods-London_England.html
- NeoTaste: https://neotaste.com/gb/restaurants/london/natis-wholefoods
- KnowFulham: https://knowfulham.com/place/natis-wholefoods
- FSA: https://ratings.food.gov.uk/business/878847/natis-wholefoods
- Companies House: https://find-and-update.company-information.service.gov.uk/company/10469207
- Council article: https://www.lbhf.gov.uk/news/2023/11/meet-chef-natale-buzzing-fulham-high-street-wholefoods-cafe

### Instagram, as far as it could be seen (18 Dec 2026)

- @natis.wholefoods, display name **"Nati's coffee"**: 322 followers, 374 following, 59 posts. Bio: **Italian coffee, protein drinks and healthy eats.** Source: search-engine snippet of https://www.instagram.com/natis.wholefoods/.
- The posts themselves could not be viewed. Instagram shows logged-out visitors a login wall, and scraping its private API was ruled out. Nothing on the site is taken from the feed.
- The bio matches the order the site leads with (coffee, then protein shakes and juices, then food). To use the feed properly, get screenshots or originals from Nati: recent dishes and drinks, current prices on the board, and whether "Nati's coffee" is a new name.

## 12. Not found / uncertain

- **Current menu and prices.** The NeoTaste/own-site menu is undated and its prices look out of date (lattes £2.50 vs about £3.70 on the 2023 board). No 2025–26 menu was found.
- **Tomato sauce product details**: name, jar size, price, and whether it is still sold.
- **Retail range and prices.** Only what the photos show. No gift cards, catering, cleanses or online shop were found. KnowFulham's "bulk bins / supplements" claim is unsupported.
- **Verbatim named reviews.** Only one TripAdvisor title, "Best coffe in London" by Giovanni A, is verbatim. Google reviews were not accessible. The Google 4.7 rating has no review count.
- **Website status.** The Wix domain has been disconnected since at least 2026-12-18. The Wayback snapshot from 2026-08-11 exists but could not be read from here.
- **The original Wix site is still up at its free address:** https://natiswholefoods.wixsite.com/mysite (HOME, /about, /menu-1, /shop, /contact-1; sitemap last modified 2022-02-03). It has the opening-period photos (EXIF Oct–Nov 2016) and an early menu: lunch boxes £4, protein shakes £4.50, pressed juices £4, latte £2.50. Its About page says the café works "in conjunction with Bootcamp Pilates Fulham". Details and files: `research/photos/more/SOURCES.md`.
- **Instagram rename** to "Nati's coffee". The reason, and whether the café has changed focus, is unknown.
- **Phone 020 7871 2777** may be the shared Bootcamp/Pilates studio line.
- **Previous name "Maloca"**: only a URL slug suggests it.
- **Opening year**: about 2016 (company incorporated Nov 2016; council said "seven years ago" in Nov 2023). The FSA business ID suggests the premises were registered in 2014.
- **Respiro (Portobello, 2009)** and **Ottomezzo** deli history come only from a search snippet of a now-hijacked page. The council article independently confirms "Locanda Ottoemezzo" and "a business a stone's throw from Portobello Road Market".
- **Guglielmo** as the house coffee is inferred from photos only.
- **Photo rights.** Every image is third-party. Get permission from Nati or the council, or use his own originals.

---

## 13. What's weak in their current web presence

- **natiswholefoods.co.uk is down.** The Wix domain is disconnected ("ConnectYourDomain" 404). Anyone who finds the café on Google and taps "Website" gets an error page.
- The menu people can find lives on NeoTaste and a few directories, with prices that are years old (latte £2.50 against £3.70 on the 2023 board).
- Instagram (@natis.wholefoods) has been renamed "Nati's coffee", with about 320 followers. The coffee leads; the food, the juice bar and the jars of sauce don't show up anywhere.
- No way to order ahead, although the café sits next to two studios whose customers finish a class at a known time and want a shake or a juice straight away.
- No delivery-app listing, so there's no online ordering of any kind.
- The things that make the place itself (Nati, the record sleeves, the chalkboard, Nonna's sauce, the Italian shelf) aren't on any page.

## 14. Design reasoning (24 Dec 2026)

Where it stands: the home page is the scroll-told story of 18 to 21 December; the menu and the shop are the painted walls
of 22 December. In between, the home page was tried as one long painted wall (commits `4b80ba9` to `443db8f`) and taken
back out. What that taught us:

- The walls, the menu and the shop were liked. The home page in that style "looks like cutting two sites together badly".
  The story page is plainer but holds together.
- The opening keeps the shopfront sharp. An out-of-focus patch behind the name (`c2aa32e`) was hated: don't bring it back.
  A little bloom in pomegranate is liked; a strong white one isn't.
- Nothing on a phone should change size when Safari's toolbars come and go. It stutters.
- Safari 26 won't draw anything pinned to the screen behind its floating toolbar (Apple developer forums, thread 800798),
  so pinned scenes leave a flat strip there. On touch screens the scenes are now ordinary page content that a script
  holds still, running on down behind the toolbar. The toolbar itself stays up during the story, because Safari only
  tucks it away for ordinary scrolling, which the pacing replaces.

The standard is **One Shot Sakura** (https://oneshot-sakura.vercel.app), the reference given for every site: a
site that "transitions like a story", where the flow matters more than the art. The benchmarks are the two
builds held up as right, Brook House (an evening told on scroll) and Boots & Daisies. The first Nati's build
missed all of it, with drawn SVG products and a drink builder in a generic layout, and was scrapped.

- **One story, six scenes.** The first rebuild followed the café's hours with a clock in the top bar. The user found
  the time-of-day device confusing and too many slides for too little information, so it was removed. Each scene
  now carries real content: what Nati's is, Nati himself, the food, the juice bar and shakes, coffee, and the
  room and the shelf. The camera still moves over Nati's own photographs, aimed at real subjects; there are no
  illustrations.
- **The walk-in.** The opening pushes into the "NATI'S" lettering on the shop window and cuts to the inside shot,
  where the same lettering reads backwards on the glass. That match cut is the "flow" moment.
- **Sakura's devices, in Nati's terms:**
  - The drifting petals become pomegranate seeds, from the logo on the fascia.
  - The red seal becomes a raspberry seal with the pomegranate.
  - The Japanese line above each English line becomes a short Italian one (Buongiorno, Mezzogiorno, Ci vediamo), for
    an Italian-born chef.
  - The poem is Nati's own sentence from the council interview.
  - The still scene (Sakura's cat) is the 3pm latte.
  - The dark invitation at the end is "Pull up a chair."
- **Brand.** Raspberry `#B5455A` from the fascia, and pink from the pavement chairs. The pomegranate mark is
  redrawn from the sign. The fascia's wide capitals are set in Josefin Sans for the wordmark, labels and buttons.
  The story lines are in a light Cormorant Garamond, Sakura's register, which suits the hand-lettered
  chalkboard better than a second sans would.
- **Paper and night.** Paper sections between photo scenes, as in Sakura, and a dark close, as in Sakura and
  Brook House.
- **Pacing.** This was the user's own point on Brook House and Daisies: never stop halfway, never need two scrolls
  to leave a slide. Every beat is a rest point, one gesture moves one beat however hard, and the keys step beat by beat. It's tested with real wheel gestures there and back, on a slowed and
  busy machine too: 26 of 26 flicks land on the next beat.
- **Coming back up from the bottom** shook on phones (the user's report, 24 Dec): the thumb and the script were both
  scrolling the page. On touch screens the close now has its own scroll, so each has its own thing to move.
- **The menu is the blackboard,** with Nati standing behind it.
- **Two looks, one shop.** The user likes the home page and the menu and shop looking different, so they're tied by what
  happens between them, not by styling them the same: the fascia's raspberry comes down as a blind and becomes the next
  page's sign, the seeds carry on down it, and the same Italian lines head the same subjects. Painted walls on the home
  page were tried and dropped: they looked like two sites cut together.
- **The shop** mixes large signature pieces, each a painted wall with the thing itself on it, with cards that hold lists.
  Everything is paid in advance through Shopify, which needs no server on a static site. Only things on the café's own
  counter and shelf are sold.

## 15. Open questions for Nati

1. Is the tomato sauce still made for sale? Jar size and price? Does it have a name?
2. Current prices for the menu, especially juices (£4.00 on the old menu), shakes (£4.50) and lunch boxes (£4.00).
3. Which shelf items to sell for collection, and at what prices: Guglielmo beans, the biscuits, panettone?
4. Is Guglielmo the house espresso?
5. Would he sell ginseng coffee to take home, or a Christmas box like the one sketched?
6. Is 020 7871 2777 the café's own number, or shared with the studio?
7. Is "Nati's coffee" on Instagram a new direction, or just the account name?
8. Photos: can we use the council's portraits, or does he have his own of the food, the jars and the room?
9. Do the kids' smoothies have fixed recipes and a price?
10. Does he want to take payment online in future, or keep pay-at-the-counter?

## 16. What Nati most wants this site to do (our reading)

1. Be found again. Put a working site, the real hours and the menu back behind the "Website" button on Google.
2. Sell more to the studio crowd: protein shakes and juices ordered ahead for the end of a class.
3. Show what makes the place: Nati himself, the Italian cooking reworked, the room with the records.
4. Move the shelf, especially Nonna's sauce and, in December, the panettone.
