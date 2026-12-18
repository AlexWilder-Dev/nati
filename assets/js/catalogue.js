// Nati's shop: the products, until his Shopify store is connected (see shop-config.js).
// Once it is, products, prices and photos come from Shopify instead, and Nati manages them in
// the Shopify app. Until then, edit them here.
//
// Each product:
//   layout   "signature": a large feature card. "list": a card holding a list of things to add.
//            "card": a standard product card.
//   rows     the things you can add (a single product has one row). Prices in pence.
//   choices  options that apply to every row, like the milk for a coffee (delta in pence).
//   image    a photo, relative to the site root. To use your own, drop a photo into
//            assets/img/shop/ and point image.src at it (and image.webp, if you have one).
//   panel    what shows if there's no photo: a label in the café's colours.
//   prices   menu prices come from Nati's menu; shelf prices marked "estimate" need confirming.
window.NATI_CATALOGUE = [
  // ---------- Order ahead: from the counter ----------
  {
    id: "ginseng-latte",
    section: "counter",
    layout: "signature",
    kicker: "The best-seller",
    title: "Ginseng latte",
    text: "“I introduced the ginseng coffee two years ago and it’s been very successful. The ginseng root is believed to be a natural energiser.” Nati, 2023.",
    image: { src: "assets/img/latte-1080.jpg", webp: "assets/img/latte-1080.webp", w: 1080, h: 1350, alt: "A latte with a heart in the foam on a bamboo tray beside a jar of brown sugar", focus: "57% 62%" },
    rows: [{ key: "ginseng-latte", title: "Ginseng latte", price: 370 }],
    choices: [{ name: "Milk", values: [["Cow’s milk", 0], ["Oat", 50], ["Almond", 50], ["Soya", 50], ["Coconut", 50], ["Rice", 50], ["Hemp", 50]] }],
  },
  {
    id: "juices",
    section: "counter",
    layout: "list",
    kicker: "The juice bar",
    title: "Pressed juices",
    text: "Pressed when you arrive, from the fruit and veg on the counter.",
    image: { src: "assets/img/juice-765.jpg", webp: "assets/img/juice-765.webp", w: 765, h: 1020, alt: "A pressed carrot juice with a paper straw on a black table", focus: "50% 74%" },
    rows: [
      ["Apple, carrot, ginger"], ["Beetroot, carrot, pomegranate"], ["Kale, pear, spinach, cucumber"],
      ["Avocado, green apple, celery, lemon"], ["Beetroot, orange, lime"], ["Cucumber, celery, kale, parsley, chia seeds"],
      ["Melon, mint, apple"], ["Orange, apple"],
    ].map(([t]) => ({ key: `juice-${t.toLowerCase().replace(/[^a-z]+/g, "-")}`, title: t, price: 400 })),
  },
  {
    id: "shakes",
    section: "counter",
    layout: "list",
    kicker: "After class",
    title: "Protein shakes",
    text: "With Motion Nutrition’s organic proteins. Pilates Circuit and Paola’s Body Barre are in the same building: time it for the end of your class.",
    panel: { word: "After class", sub: "Seven protein shakes" },
    rows: [
      ["Grass-fed whey", "Motion Nutrition organic whey protein concentrate"],
      ["Banana & peanut butter", "Raw cacao powder, almond milk"],
      ["Pre-workout berry", "Mixed berries, energiser powder, almond milk"],
      ["Green whey", "Pear, apple, kale, organic whey, almond milk"],
      ["Tropical", "Aloe vera, mango, papaya, coconut whey, coconut milk"],
      ["Post-workout vegan", "Blueberries, melon, pomegranate, vegan protein, oat milk"],
      ["Nutty", "Nut mix, hemp milk, banana, chia seed, raw cacao protein"],
    ].map(([t, note]) => ({ key: `shake-${t.toLowerCase().replace(/[^a-z]+/g, "-")}`, title: t, note, price: 450 })),
  },
  {
    id: "coffee",
    section: "counter",
    layout: "list",
    kicker: "Il caffè",
    title: "Coffee & lattes",
    text: "Pulled on the machine behind the counter. Choose a milk first: any of six alternatives is 50p.",
    image: { src: "assets/img/mocha-550.jpg", webp: "assets/img/mocha-550.webp", w: 550, h: 825, alt: "A small glass of mocha on a bamboo board with a teaspoon", focus: "50% 45%" },
    rows: [
      ["Espresso", 150], ["Double espresso", 250], ["Americano", 250], ["Cappuccino", 250], ["Latte", 250], ["Flat white", 250],
      ["Iced latte", 400], ["Turmeric latte", 370], ["Chai latte", 370], ["Mocha latte", 370], ["Super latte, blue spirulina", 370], ["Cacao hot chocolate", 370],
    ].map(([t, price]) => ({ key: `coffee-${t.toLowerCase().replace(/[^a-z]+/g, "-")}`, title: t, price })),
    choices: [{ name: "Milk", values: [["Cow’s milk", 0], ["Oat", 50], ["Almond", 50], ["Soya", 50], ["Coconut", 50], ["Rice", 50], ["Hemp", 50]] }],
  },
  {
    id: "lunch-boxes",
    section: "counter",
    layout: "list",
    kicker: "Lunch",
    title: "Lunch boxes",
    text: "Grains and pulses with amaranth and quinoa, topped how you like.",
    image: { src: "assets/img/plate-765.jpg", webp: "assets/img/plate-765.webp", w: 765, h: 1020, alt: "Quinoa and grains with egg, peas, sweetcorn, carrot and broccoli", focus: "50% 60%" },
    rows: [
      ["Salmon", "Bulgur, lentils, quinoa, amaranth, petits pois, sweetcorn"],
      ["Pesto chicken", "Bulgur, lentils, amaranth, sweet potato"],
      ["Cod", "Bulgur, lentils, quinoa, amaranth, petits pois, sweetcorn"],
      ["Broccoli & sweet potato", "Bulgur, lentils, quinoa, amaranth, petits pois, sweetcorn"],
      ["Gluten-free pasta", "With bolognese sauce"],
    ].map(([t, note]) => ({ key: `box-${t.toLowerCase().replace(/[^a-z]+/g, "-")}`, title: t, note, price: 400 })),
  },

  // ---------- From the shelf ----------
  {
    id: "sauce",
    section: "shelf",
    layout: "signature",
    kicker: "Nati’s own",
    title: "Tomato pasta sauce",
    text: "Made in the café kitchen to his late grandmother’s recipe, the Italian that never left the menu. Warm it through and toss it with pasta.",
    panel: { word: "Pomodoro", sub: "Nati’s own · his grandmother’s recipe" },
    rows: [{ key: "sauce", title: "Tomato pasta sauce, jar", price: 650, estimate: true }],
  },
  {
    id: "panettone",
    section: "shelf",
    layout: "signature",
    kicker: "For Christmas",
    title: "Tre Marie panettone",
    text: "Il Panettone Milanese, in the striped box stacked on the crate by the window. Collect before Christmas Eve.",
    image: { src: "assets/img/shop/panettone.jpg", webp: "assets/img/shop/panettone.webp", w: 300, h: 440, alt: "Tre Marie panettone boxes stacked on a wooden crate", focus: "50% 50%" },
    tag: "Seasonal",
    rows: [{ key: "panettone", title: "Tre Marie panettone, 1kg", price: 1800, estimate: true }],
  },
  {
    id: "guglielmo",
    section: "shelf",
    layout: "card",
    kicker: "Caffè",
    title: "Caffè Guglielmo beans",
    text: "The Italian coffee on the shelf by the window, for your own machine.",
    image: { src: "assets/img/shop/shelf.jpg", webp: "assets/img/shop/shelf.webp", w: 400, h: 620, alt: "Bags of Caffè Guglielmo coffee on top of the shelf by the window", focus: "50% 6%" },
    rows: [{ key: "guglielmo", title: "Caffè Guglielmo beans, 500g", price: 1150, estimate: true }],
  },
  {
    id: "biscuits",
    section: "shelf",
    layout: "card",
    kicker: "Biscotti",
    title: "Italian biscuits",
    text: "The breakfast biscuits from the shelf by the window.",
    image: { src: "assets/img/shop/shelf.jpg", webp: "assets/img/shop/shelf.webp", w: 400, h: 620, alt: "The shelf by the window: Mulino Bianco and Pavesi biscuits, oat milk and jars", focus: "50% 62%" },
    rows: [
      { key: "biscuits-cuor-di-mela", title: "Mulino Bianco Cuor di Mela", price: 350, estimate: true },
      { key: "biscuits-integrali", title: "Mulino Bianco Integrali", price: 350, estimate: true },
      { key: "biscuits-gocciole", title: "Pavesi Gocciole", price: 350, estimate: true },
    ],
  },
];
