// Nati's shop: the products, until his Shopify store is connected (see shop-config.js).
// Once it is, products, prices and photos come from Shopify instead, and Nati manages them in
// the Shopify app. Until then, edit them here.
//
// Each product:
//   layout   "signature": a large feature card. "list": a card holding a list of things to add.
//            "card": a standard product card.
//   filters  which of the shop's tabs it shows under (coffee, juices, shakes, lunch, pantry, christmas).
//   rows     the things you can add (a single product has one row). Prices in pence.
//   choices  options that apply to every row, like the milk for a coffee (delta in pence).
//   image    a photo, relative to the site root. To use your own, drop a photo into
//            assets/img/shop/ and point image.src at it (and image.webp, if you have one).
//            fit: "contain" shows a product packshot whole, on the paper, instead of filling the frame.
//            wall: for a cut-out (a picture with a transparent background): the painted wall it stands
//            on, "rasp", "teal", "blush", "tan" or "paper". size, x, y and turn place it there.
//   panel    what shows if there's no photo: a label, on the painted wall it names.
//   prices   menu prices come from Nati's menu; shelf prices marked "estimate" need confirming.
window.NATI_CATALOGUE = [
  // ---------- Order ahead: from the counter ----------
  {
    id: "ginseng-latte",
    filters: ["coffee"],
    section: "counter",
    layout: "signature",
    kicker: "The best-seller",
    title: "Ginseng latte",
    text: "“I introduced the ginseng coffee two years ago and it’s been very successful. The ginseng root is believed to be a natural energiser.” Nati, 2023.",
    image: { src: "assets/img/cut/tray.webp", wall: "tan", size: "104%", x: "47%", y: "54%", turn: "-4deg", w: 1500, h: 842, alt: "A latte with a heart in the foam, beside a jar of brown sugar on a bamboo tray" },
    rows: [{ key: "ginseng-latte", title: "Ginseng latte", price: 370 }],
    choices: [{ name: "Milk", values: [["Cow’s milk", 0], ["Oat", 50], ["Almond", 50], ["Soya", 50], ["Coconut", 50], ["Rice", 50], ["Hemp", 50]] }],
  },
  {
    id: "juices",
    filters: ["juices"],
    section: "counter",
    layout: "list",
    kicker: "The juice bar",
    title: "Pressed juices",
    text: "Pressed when you arrive, from the fruit and veg on the counter.",
    image: { src: "assets/img/cut/juice.webp", wall: "blush", size: "46%", x: "52%", y: "88%", turn: "8deg", w: 860, h: 1743, alt: "A pressed carrot juice in a domed cup with a paper straw" },
    rows: [
      ["Apple, carrot, ginger"], ["Beetroot, carrot, pomegranate"], ["Kale, pear, spinach, cucumber"],
      ["Avocado, green apple, celery, lemon"], ["Beetroot, orange, lime"], ["Cucumber, celery, kale, parsley, chia seeds"],
      ["Melon, mint, apple"], ["Orange, apple"],
    ].map(([t]) => ({ key: `juice-${t.toLowerCase().replace(/[^a-z]+/g, "-")}`, title: t, price: 400 })),
  },
  {
    id: "shakes",
    filters: ["shakes"],
    section: "counter",
    layout: "list",
    kicker: "After class",
    title: "Protein shakes",
    text: "With Motion Nutrition’s organic proteins. Pilates Circuit and Paola’s Body Barre are in the same building: time it for the end of your class.",
    image: { src: "assets/img/cut/crates.webp", wall: "teal", size: "112%", x: "56%", y: "68%", w: 1700, h: 927, alt: "Wooden crates of apples, oranges, bananas and a pomegranate on the café’s counter" },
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
    filters: ["coffee"],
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
    filters: ["lunch"],
    section: "counter",
    layout: "list",
    kicker: "In cucina",
    title: "Lunch boxes",
    text: "Grains and pulses with amaranth and quinoa, topped how you like.",
    image: { src: "assets/img/cut/prawn.webp", wall: "rasp", size: "56%", x: "50%", y: "52%", turn: "82deg", w: 700, h: 995, alt: "One of Nati’s lunch boxes: grains, lentils and broccoli under king prawns" },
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
    filters: ["pantry"],
    section: "shelf",
    layout: "signature",
    kicker: "Nati’s own",
    title: "Tomato pasta sauce",
    text: "Homemade, to the family recipe from Nati’s late grandmother. Warm it through and toss it with pasta.",
    panel: { word: "Pomodoro", sub: "His grandmother’s recipe", wall: "teal" },
    rows: [{ key: "sauce", title: "Tomato pasta sauce, jar", price: 650, estimate: true }],
  },
  {
    id: "panettone",
    filters: ["christmas", "pantry"],
    section: "shelf",
    layout: "signature",
    kicker: "For Christmas",
    title: "Tre Marie panettone",
    text: "Il Panettone Milanese, with candied Sicilian and Calabrian orange peel, citron and sultanas, from the boxes stacked on the crate by the window. Collect before Christmas Eve.",
    image: { src: "assets/img/cut/panettone.webp", wall: "rasp", size: "84%", x: "50%", y: "52%", w: 800, h: 588, alt: "A boxed Tre Marie Il Panettone Milanese" },
    tag: "Seasonal",
    rows: [{ key: "panettone", title: "Tre Marie panettone, 1kg", price: 1800, estimate: true }],
  },
  {
    id: "guglielmo",
    filters: ["coffee", "pantry"],
    section: "shelf",
    layout: "card",
    kicker: "Caffè",
    title: "Caffè Guglielmo Bar 5 Stelle",
    text: "The black bags on top of the shelf by the window: Guglielmo’s Bar 5 Stelle blend, roasted in Calabria, in whole beans for your own machine.",
    image: { src: "assets/img/cut/guglielmo.webp", wall: "tan", size: "34%", x: "50%", y: "52%", w: 337, h: 774, alt: "A 1kg bag of Caffè Guglielmo Bar 5 Stelle coffee beans" },
    rows: [{ key: "guglielmo", title: "Caffè Guglielmo Bar 5 Stelle beans, 1kg", price: 2295, estimate: true }],
  },
  {
    id: "biscuits",
    filters: ["pantry"],
    section: "shelf",
    layout: "card",
    kicker: "Biscotti",
    title: "Biscotti & fette",
    text: "The Italian breakfast shelf by the window: biscuits, and the crisp toasted rusks every Italian kitchen keeps.",
    image: { src: "assets/img/cut/biscuits.webp", wall: "blush", size: "82%", x: "50%", y: "52%", w: 1356, h: 620, alt: "Mulino Bianco Cuor di Mela, Pavesi Gocciole Chocolate and Mulino Bianco Fette Integrali" },
    rows: [
      { key: "biscuits-cuor-di-mela", title: "Mulino Bianco Cuor di Mela", note: "Apple-filled biscuits, 250g", price: 350, estimate: true },
      { key: "biscuits-gocciole", title: "Pavesi Gocciole Chocolate", note: "Chocolate-chip biscuits, 500g", price: 450, estimate: true },
      { key: "biscuits-fette-integrali", title: "Mulino Bianco Fette Integrali", note: "Wholemeal rusks, 315g", price: 350, estimate: true },
    ],
  },
];
