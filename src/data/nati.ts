// Everything factual on the site lives here. Each block names its source; research/notes.md has the detail.
// Anything marked DEMO is a placeholder or a proposal for the pitch, not something Nati's has confirmed.

// ─── Who and where ────────────────────────────────────────────────────────────────────────────────

export const contact = {
  name: 'Nati’s Whole Foods',
  chef: 'Natale “Nati” Algieri',
  street: '2 Fulham High Street',
  area: 'Fulham',
  city: 'London',
  postcode: 'SW6 3LQ',
  // Sources: FSA register (Natis Wholefoods, FHRSID 878847), NeoTaste and KnowFulham listings.
  maps: 'https://www.google.com/maps/search/?api=1&query=Natis+Wholefoods+2+Fulham+High+St+London+SW6+3LQ',
  phone: '020 7871 2777',
  phoneHref: 'tel:+442078712777',
  instagram: 'https://www.instagram.com/natis.wholefoods/',
  instagramHandle: '@natis.wholefoods',
  stations: [{ name: 'Putney Bridge', line: 'District line', walk: '0.2 miles, about 4 minutes on foot' }],
  nearby: 'Near Bishop’s Park and Putney Bridge.',
}

// ─── Hours ────────────────────────────────────────────────────────────────────────────────────────
// Minutes after midnight, London time. Day 0 is Sunday.
// Source: NeoTaste, KnowFulham and the Google listing (via hampsteadvillagelondon.com) all agree, Dec 2026.
export type Day = { name: string; short: string; open: { from: number; to: number } | null }

const t = (h: number, m = 0) => h * 60 + m

export const week: Day[] = [
  { name: 'Sunday', short: 'Sun', open: { from: t(8), to: t(17) } },
  { name: 'Monday', short: 'Mon', open: { from: t(7, 30), to: t(19) } },
  { name: 'Tuesday', short: 'Tue', open: { from: t(7, 30), to: t(19) } },
  { name: 'Wednesday', short: 'Wed', open: { from: t(7, 30), to: t(19) } },
  { name: 'Thursday', short: 'Thu', open: { from: t(7, 30), to: t(19) } },
  { name: 'Friday', short: 'Fri', open: { from: t(7, 30), to: t(19) } },
  { name: 'Saturday', short: 'Sat', open: { from: t(8), to: t(17) } },
]

// ─── Story ────────────────────────────────────────────────────────────────────────────────────────
// Source: Hammersmith & Fulham Council, "Meet chef Natale from buzzing Fulham High Street wholefoods café",
// 8 November 2023, unless noted. Companies House for the company dates.

export type Track = { n: number; side: 'A' | 'B'; title: string; year?: string; body: string; quote?: string }

export const tracks: Track[] = [
  {
    n: 1,
    side: 'A',
    title: 'London calling',
    year: '1986',
    body: 'Natale Algieri, Nati to everyone, is Italian-born. He moved to London in 1986 and has spent close to four decades in hospitality since.',
  },
  {
    n: 2,
    side: 'A',
    title: 'Hotel kitchens',
    body: 'Ten years as a chef in the capital’s luxury hotels, Claridge’s and the Royal Garden Hotel among them. It’s where the eye for detail comes from.',
  },
  {
    n: 3,
    side: 'A',
    title: 'Kensington',
    body: 'He was involved with restaurants including Locanda Ottoemezzo in Kensington, and later ran a business a stone’s throw from Portobello Road Market.',
  },
  {
    n: 4,
    side: 'A',
    title: 'Pasta, focaccia, ciabatta',
    body: 'For years it was traditional Italian cooking. Then he found he had a gluten intolerance.',
    quote:
      'I was always doing pasta and traditional Italian food, but when I found I had a gluten intolerance, I wanted to try to reinvent the food I loved.',
  },
  {
    n: 5,
    side: 'B',
    title: '2 Fulham High Street',
    year: '2016',
    body: 'Nati’s opened in 2016, sharing the building with Pilates Circuit, the reformer studio run by his business partner Elliot Lake. Paola’s Body Barre is in the building too.',
  },
  {
    n: 6,
    side: 'B',
    title: 'Covent Garden, first thing',
    body: 'Fruit and vegetables come straight from New Covent Garden Market and line the counter, waiting for the juicer. Amaranth and quinoa are the staples.',
  },
  {
    n: 7,
    side: 'B',
    title: 'Ginseng coffee',
    year: '2021',
    body: 'A newer addition that turned into a best-seller.',
    quote:
      'I introduced the ginseng coffee two years ago and it’s been very successful. The ginseng root is believed to be a natural energiser.',
  },
  {
    n: 8,
    side: 'B',
    title: 'Nonna’s sauce',
    body: 'The tomato pasta sauce in jars by the till is made to his late grandmother’s recipe. The Italian is still in there.',
  },
]

export const quotes = {
  energy: 'When you believe in something, that energy connects to other people.',
  community:
    'It’s such a lovely community here and I really care about the quality of the food, which translates to the trust my customers give me.',
  positive: 'I believe if you look after yourself, you can keep your body and mind full of energy, whatever life throws at you.',
  touch: 'I think my customers can taste the special touch I add to everything I make.',
}

export const room = {
  // LBHF, Nov 2023, and the photos.
  intro:
    'Stacks of books, comfy sofas, a guitar on the wall and 12-inch record sleeves from Nati’s favourite music, David Bowie to Pink Floyd.',
  neighbours: [
    { name: 'Pilates Circuit', note: 'Reformer pilates, through the door next to ours' },
    { name: 'Paola’s Body Barre', note: 'Barre classes in the same building' },
  ],
}

export const recognition = [
  { title: 'Food hygiene rating 5', detail: 'Very good. Food Standards Agency, inspected 28 September 2023.' },
  { title: 'Healthier Catering Commitment', detail: 'Hammersmith & Fulham Council, 2023.' },
  { title: '4.7 on Google', detail: 'From the café’s Google reviews.' },
]

// ─── Menu ─────────────────────────────────────────────────────────────────────────────────────────
// Source: Nati's own menu page (natiswholefoods.co.uk/menu-1, now offline) as reproduced on NeoTaste, undated.
// The specialty lattes and the iced latte are from the blackboard in the council's November 2023 photos,
// which are the most recent prices found. Spelling tidied (bulgur, petits pois); nothing else changed.

export type MenuItem = { name: string; desc?: string; price?: number; note?: string; shop?: string }
export type MenuSection = {
  id: string
  title: string
  board: string // how it's written on the chalkboard
  note?: string
  items: MenuItem[]
}

export const menu: MenuSection[] = [
  {
    id: 'brunch',
    title: 'All-day brunch',
    board: 'Brunch, all day',
    items: [
      { name: 'Yoghurt bowl', desc: 'Natural yoghurt, honey, flax seed, blueberries, strawberries and chia seeds', price: 250 },
      { name: 'Vegetable, lentil & amaranth soup', price: 300 },
      { name: 'Eggs baked in avocado', desc: 'With beetroot', price: 495 },
      { name: 'Scrambled eggs on gluten-free bread', desc: 'Mixed salad and chicken', price: 495 },
      { name: 'Protein bagel', desc: 'Eggs, salad, chicken, yoghurt and cucumber', price: 495 },
      { name: 'Kale frittata', desc: 'With gluten-free bread', price: 495 },
      { name: 'Lentils, quinoa & amaranth', desc: 'With two fried eggs', price: 495 },
    ],
  },
  {
    id: 'lunch-box',
    title: 'Lunch boxes',
    board: 'Lunch boxes',
    note: 'A base of grains and pulses, made fresh each morning.',
    items: [
      { name: 'Salmon', desc: 'Bulgur, lentils, quinoa, amaranth, petits pois and sweetcorn', price: 400, shop: 'lunch-box' },
      { name: 'Pesto chicken', desc: 'Bulgur, lentils, amaranth and sweet potato', price: 400, shop: 'lunch-box' },
      { name: 'Veg', desc: 'Bulgur, lentils, quinoa, amaranth, petits pois, sweetcorn, broccoli and sweet potato', price: 400, shop: 'lunch-box' },
      { name: 'Cod', desc: 'Bulgur, lentils, quinoa, amaranth, petits pois and sweetcorn', price: 400, shop: 'lunch-box' },
      { name: 'Gluten-free pasta', desc: 'With bolognese sauce', price: 400, shop: 'lunch-box' },
    ],
  },
  {
    id: 'juices',
    title: 'Pressed fresh juices',
    board: 'Pressed juices',
    note: 'Pressed to order from the fruit and veg on the counter.',
    items: [
      { name: 'Avocado, green apple, celery, lemon', price: 400, shop: 'pressed-juice' },
      { name: 'Apple, carrot, ginger', price: 400, shop: 'pressed-juice' },
      { name: 'Kale, pear, spinach, cucumber', price: 400, shop: 'pressed-juice' },
      { name: 'Beetroot, carrot, pomegranate', price: 400, shop: 'pressed-juice' },
      { name: 'Beetroot, orange, lime', price: 400, shop: 'pressed-juice' },
      { name: 'Cucumber, celery, kale, parsley, chia seeds', price: 400, shop: 'pressed-juice' },
      { name: 'Melon, mint, apple', price: 400, shop: 'pressed-juice' },
      { name: 'Orange, apple', price: 400, shop: 'pressed-juice' },
    ],
  },
  {
    id: 'shakes',
    title: 'Protein shakes',
    board: 'Protein shakes',
    note: 'With Motion Nutrition organic proteins.',
    items: [
      { name: 'Grass-fed whey', desc: 'Motion Nutrition organic whey protein concentrate', price: 450, shop: 'protein-shake' },
      { name: 'Banana & peanut butter', desc: 'Raw cacao powder and almond milk', price: 450, shop: 'protein-shake' },
      { name: 'Pre-workout berry', desc: 'Mixed berries, energiser powder and almond milk', price: 450, shop: 'protein-shake' },
      { name: 'Green whey', desc: 'Pear, apple, kale, organic whey and almond milk', price: 450, shop: 'protein-shake' },
      { name: 'Tropical', desc: 'Aloe vera, mango, papaya, organic coconut whey and coconut milk', price: 450, shop: 'protein-shake' },
      { name: 'Post-workout vegan', desc: 'Blueberries, melon, pomegranate, vegan protein and oat milk', price: 450, shop: 'protein-shake' },
      { name: 'Nutty', desc: 'Nut mix, hemp milk, banana, chia seed and raw cacao protein', price: 450, shop: 'protein-shake' },
    ],
  },
  {
    id: 'coffee',
    title: 'Coffee',
    board: 'Coffee',
    note: 'Almond, soya, coconut, oat, rice or hemp milk, 50p.',
    items: [
      { name: 'Espresso', price: 150 },
      { name: 'Double espresso', price: 250 },
      { name: 'Americano', price: 250, shop: 'coffee' },
      { name: 'Cappuccino', price: 250, shop: 'coffee' },
      { name: 'Latte', price: 250, shop: 'coffee' },
      { name: 'Flat white', price: 250, shop: 'coffee' },
      { name: 'Iced latte', price: 400 },
      { name: 'Protein coffee', price: 350 },
    ],
  },
  {
    id: 'lattes',
    title: 'Lattes & hot chocolate',
    board: 'From the board',
    items: [
      { name: 'Ginseng latte', desc: 'The house favourite', price: 370, shop: 'ginseng-latte' },
      { name: 'Super latte', desc: 'With blue spirulina', price: 370 },
      { name: 'Turmeric latte', price: 370 },
      { name: 'Chai latte', price: 370 },
      { name: 'Mocha latte', price: 370 },
      { name: 'Matcha latte', price: 250 },
      { name: 'Cacao hot chocolate', price: 370 },
    ],
  },
  {
    id: 'tea',
    title: 'Super teas',
    board: 'Super teas',
    items: [
      { name: 'Orange zest, lemongrass, root ginger', price: 250 },
      { name: 'Lemongrass, silver needle tea, goji berries', price: 250 },
      { name: 'Rose buds, chrysanthemum, jasmine flowers, goji berries', price: 250 },
      { name: 'Whole mint leaves, fennel seed, senna leaf', price: 250 },
      { name: 'Jasmine flowers, jasmine pearl tea', price: 250 },
      { name: 'Matcha green tea', price: 250 },
      { name: 'Other teas', price: 150 },
    ],
  },
  {
    id: 'kids',
    title: 'For kids',
    board: 'Kids',
    items: [{ name: 'Kids’ health smoothies', desc: 'Colourful fruit combinations, made small. Ask at the counter what’s on.' }],
  },
]

/** What to lead with, by time of day. */
export const boards: Record<'morning' | 'lunch' | 'afternoon', { label: string; when: string; sections: string[] }> = {
  morning: { label: 'Morning', when: 'Until 11.30am', sections: ['coffee', 'brunch'] },
  lunch: { label: 'Lunch', when: '11.30am–3pm', sections: ['lunch-box', 'juices'] },
  afternoon: { label: 'After class', when: 'From 3pm', sections: ['shakes', 'lattes'] },
}

// ─── Juice crate (press your own) ────────────────────────────────────────────────────────────────
// Only fruit and veg that appear in Nati's own juice combinations (menu page and blackboards).

/** strength: how much it colours the glass. Beetroot takes over; a few mint leaves hardly show. */
export type Produce = { id: string; name: string; colour: string; strength: number }

export const crate: Produce[] = [
  { id: 'apple', name: 'Apple', colour: '#d9cf66', strength: 0.8 },
  { id: 'avocado', name: 'Avocado', colour: '#a3bf5c', strength: 1 },
  { id: 'green-apple', name: 'Green apple', colour: '#b9d36a', strength: 0.8 },
  { id: 'pear', name: 'Pear', colour: '#d8d58c', strength: 0.7 },
  { id: 'orange', name: 'Orange', colour: '#f39a1e', strength: 1.1 },
  { id: 'melon', name: 'Melon', colour: '#f2b57a', strength: 0.8 },
  { id: 'pomegranate', name: 'Pomegranate', colour: '#b8173a', strength: 1.8 },
  { id: 'lemon', name: 'Lemon', colour: '#f2e070', strength: 0.3 },
  { id: 'lime', name: 'Lime', colour: '#a6cf4a', strength: 0.3 },
  { id: 'carrot', name: 'Carrot', colour: '#ef7a1a', strength: 1.4 },
  { id: 'beetroot', name: 'Beetroot', colour: '#8a1740', strength: 3 },
  { id: 'ginger', name: 'Ginger', colour: '#e3bf72', strength: 0.25 },
  { id: 'turmeric', name: 'Turmeric', colour: '#e9a10c', strength: 0.9 },
  { id: 'celery', name: 'Celery', colour: '#b6d37c', strength: 0.7 },
  { id: 'cucumber', name: 'Cucumber', colour: '#a9cd85', strength: 0.55 },
  { id: 'kale', name: 'Kale', colour: '#3f6d2a', strength: 1.5 },
  { id: 'spinach', name: 'Spinach', colour: '#2f6b2e', strength: 1.5 },
  { id: 'parsley', name: 'Parsley', colour: '#4f8a35', strength: 0.35 },
  { id: 'mint', name: 'Mint', colour: '#5ea862', strength: 0.2 },
]

export const JUICE_PRICE = 400
export const JUICE_MAX = 4

// ─── Shop ─────────────────────────────────────────────────────────────────────────────────────────
// Prices are pence. Everything is for collection from the counter, paid for when you pick it up.
// Juice bar prices are Nati's menu prices. Shelf prices are DEMO estimates until Nati confirms them.

export type ArtKind = 'jar' | 'bottle' | 'cup' | 'shake' | 'bag' | 'card' | 'box' | 'panettone' | 'tub' | 'shot'
export type Art = { kind: ArtKind; fill: string; label: string; lid?: string; ink?: string; word?: string; sub?: string }

export type OptionGroup = { label: string; choices: { name: string; delta?: number }[] }

export type Product = {
  id: string
  name: string
  section: 'shelf' | 'bar' | 'christmas'
  price: number
  size?: string
  blurb: string
  details?: string[]
  art: Art
  /** real: Nati’s sells it. proposed: an idea for the pitch. */
  status: 'real' | 'proposed'
  priceStatus: 'menu' | 'demo'
  options?: OptionGroup[]
}

export const shopSections: { id: Product['section']; title: string; intro: string }[] = [
  {
    id: 'bar',
    title: 'From the counter',
    intro: 'Pick a time and it’s made fresh for then. Handy if you’re coming out of a class next door.',
  },
  {
    id: 'shelf',
    title: 'From the shelf',
    intro: 'Nonna’s sauce and the Italian things by the window. Order ahead and they’ll be bagged and waiting.',
  },
  {
    id: 'christmas',
    title: 'Christmas',
    intro: 'Panettone season. Collect before the 24th.',
  },
]

const juiceChoices = menu.find((s) => s.id === 'juices')!.items.map((i) => ({ name: i.name }))
const shakeChoices = menu.find((s) => s.id === 'shakes')!.items.map((i) => ({ name: i.name }))
const boxChoices = menu.find((s) => s.id === 'lunch-box')!.items.map((i) => ({ name: i.name }))
const milk: OptionGroup = {
  label: 'Milk',
  choices: [
    { name: 'Cow’s milk' },
    { name: 'Almond', delta: 50 },
    { name: 'Oat', delta: 50 },
    { name: 'Soya', delta: 50 },
    { name: 'Coconut', delta: 50 },
    { name: 'Rice', delta: 50 },
    { name: 'Hemp', delta: 50 },
  ],
}

export const products: Product[] = [
  {
    id: 'pressed-juice',
    name: 'Pressed juice',
    section: 'bar',
    price: 400,
    blurb: 'Pressed when you arrive, not before, from the fruit and veg on the counter.',
    art: { kind: 'bottle', fill: '#ef7a1a', label: '#fbf7f4', lid: '#1e1c1a', word: 'Pressed', sub: 'TODAY' },
    status: 'real',
    priceStatus: 'menu',
    options: [{ label: 'Juice', choices: juiceChoices }],
  },
  {
    id: 'protein-shake',
    name: 'Protein shake',
    section: 'bar',
    price: 450,
    blurb: 'Made with Motion Nutrition’s organic proteins. Time it for the end of your class.',
    art: { kind: 'shake', fill: '#c9a27c', label: '#fbf7f4', lid: '#b5455a' },
    status: 'real',
    priceStatus: 'menu',
    options: [{ label: 'Shake', choices: shakeChoices }],
  },
  {
    id: 'lunch-box',
    name: 'Lunch box',
    section: 'bar',
    price: 400,
    blurb: 'Grains and pulses with amaranth and quinoa, topped how you like.',
    art: { kind: 'tub', fill: '#d8c08a', label: '#fbf7f4', lid: '#1f7a72', word: 'Lunch box' },
    status: 'real',
    priceStatus: 'menu',
    options: [{ label: 'Lunch box', choices: boxChoices }],
  },
  {
    id: 'ginseng-latte',
    name: 'Ginseng latte',
    section: 'bar',
    price: 370,
    blurb: 'The best-seller since Nati put it on the board.',
    art: { kind: 'cup', fill: '#c99a6b', label: '#fbf7f4', lid: '#1e1c1a', word: 'G' },
    status: 'real',
    priceStatus: 'menu',
    options: [milk],
  },
  {
    id: 'coffee',
    name: 'Coffee',
    section: 'bar',
    price: 250,
    blurb: 'Pulled on the machine behind the counter.',
    art: { kind: 'cup', fill: '#8a5a3c', label: '#fbf7f4', lid: '#1e1c1a', word: 'N' },
    status: 'real',
    priceStatus: 'menu',
    options: [{ label: 'Coffee', choices: [{ name: 'Flat white' }, { name: 'Cappuccino' }, { name: 'Latte' }, { name: 'Americano' }] }, milk],
  },
  {
    id: 'ginger-shot',
    name: 'Ginger shot',
    section: 'bar',
    price: 200,
    blurb: 'Fresh root ginger, straight down.',
    art: { kind: 'shot', fill: '#e3b04a', label: '#fbf7f4', lid: '#1e1c1a' },
    status: 'real',
    priceStatus: 'demo',
  },
  {
    id: 'sauce',
    name: 'Nonna’s tomato sauce',
    section: 'shelf',
    price: 650,
    size: 'Jar',
    blurb: 'Nati’s homemade tomato pasta sauce, from his late grandmother’s recipe. Warm it through, toss with pasta, done.',
    details: ['Made in the café kitchen', 'Keep in the fridge once opened'],
    art: { kind: 'jar', fill: '#c4361f', label: '#fbf7f4', lid: '#b5455a', word: 'Pomodoro', sub: 'NONNA’S RECIPE' },
    status: 'real',
    priceStatus: 'demo',
  },
  {
    id: 'guglielmo',
    name: 'Caffè Guglielmo beans',
    section: 'shelf',
    price: 1150,
    size: '500g bag',
    blurb: 'The Italian roaster on the shelf by the window. Calabrian coffee for your own machine at home.',
    art: { kind: 'bag', fill: '#1e1c1a', label: '#fbf7f4', ink: '#1e1c1a', word: 'Guglielmo', sub: 'CAFFÈ IN GRANI' },
    status: 'real',
    priceStatus: 'demo',
  },
  {
    id: 'biscotti',
    name: 'Italian biscuits',
    section: 'shelf',
    price: 350,
    blurb: 'The breakfast biscuits every Italian kitchen has in the cupboard, from the shelf by the window.',
    art: { kind: 'bag', fill: '#f0c45a', label: '#fbf7f4', ink: '#7a3b1c', word: 'Biscotti', sub: 'DALL’ITALIA' },
    status: 'real',
    priceStatus: 'demo',
    options: [
      {
        label: 'Biscuits',
        choices: [{ name: 'Mulino Bianco Cuor di Mela' }, { name: 'Mulino Bianco Integrali' }, { name: 'Pavesi Gocciole' }],
      },
    ],
  },
  {
    id: 'panettone',
    name: 'Tre Marie panettone',
    section: 'christmas',
    price: 1800,
    size: '1kg, boxed',
    blurb: 'Il Panettone Milanese, in the striped box stacked on the crate by the window. Toast a slice with your coffee.',
    art: { kind: 'panettone', fill: '#e8742a', label: '#fbf7f4', lid: '#c4361f', word: 'Panettone' },
    status: 'real',
    priceStatus: 'demo',
  },
  {
    id: 'christmas-box',
    name: 'Nati’s Christmas box',
    section: 'christmas',
    price: 3200,
    blurb: 'A Tre Marie panettone, two jars of Nonna’s sauce and a bag of Guglielmo beans, boxed up with a card.',
    details: ['An idea for this Christmas: not on sale yet'],
    art: { kind: 'box', fill: '#b5455a', label: '#fbf7f4', lid: '#1f7a72', word: 'Natale' },
    status: 'proposed',
    priceStatus: 'demo',
  },
  {
    id: 'gift-card',
    name: 'Gift card',
    section: 'christmas',
    price: 2500,
    blurb: 'For the counter or the shelf. We keep it behind the till with their name on.',
    art: { kind: 'card', fill: '#b5455a', label: '#fbf7f4', ink: '#fbf7f4' },
    status: 'proposed',
    priceStatus: 'demo',
    options: [{ label: 'Value', choices: [{ name: '£25' }, { name: '£50', delta: 2500 }, { name: '£75', delta: 5000 }] }],
  },
]

// ─── What people say ──────────────────────────────────────────────────────────────────────────────

export type Review = { quote: string; by: string; source: string; url?: string }
export const reviews: Review[] = [
  {
    // TripAdvisor review title, 5 stars, September 2024. Written "coffe" in the original.
    quote: 'Best coffee in London',
    by: 'Giovanni A.',
    source: 'TripAdvisor, September 2024',
    url: 'https://www.tripadvisor.co.uk/Restaurant_Review-g186338-d27246632-Reviews-Nati_s_Wholefoods-London_England.html',
  },
  {
    quote: 'Go for a salad lunch box, a pressed juice or a protein shake.',
    by: 'KnowFulham',
    source: 'Local tip. No. 1 in its healthy cafés in Fulham, 2026',
    url: 'https://knowfulham.com/place/natis-wholefoods',
  },
]

/** Themes from the café's Google reviews, as summarised on its Google listing (via hampsteadvillagelondon.com). */
export const reviewThemes = [
  'Friendly owner who recommends delicious dishes',
  'A wide variety of tasty protein shakes and smoothies',
  'Delicious food, coffee and Italian products',
  'Clean-eating brunch with gluten-free and dairy-free options',
]

// ─── Photos ───────────────────────────────────────────────────────────────────────────────────────
// Files in public/photos/<id>-800.jpg and -1600.jpg, made by `npm run images` from research/photos.

export type Photo = { id: string; w: number; h: number; alt: string }

export const photos = {
  front: {
    id: 'front',
    w: 1200,
    h: 799,
    alt: 'The corner shopfront at 2 Fulham High Street: raspberry signs reading Nati’s Whole Foods and Coffee, Pressed Juices, Protein Shakes, a purple neon “love” in the window and pink bistro chairs on the pavement.',
  },
  nati: {
    id: 'nati',
    w: 1200,
    h: 799,
    alt: 'Nati in his black chef’s jacket, smiling, one hand on the coffee grinder, in front of the chalkboard of lattes and juices.',
  },
  coffee: {
    id: 'coffee',
    w: 1200,
    h: 799,
    alt: 'Nati laughing as he steams milk at the espresso machine, with stacks of paper cups and a framed Ginseng Coffee poster behind him.',
  },
  corner: {
    id: 'corner',
    w: 1200,
    h: 1600,
    alt: 'The window corner inside: a shelf of Italian coffee and biscuits, panettone boxes on a crate, two grey chairs with red cushions, and a wall of framed record sleeves with a guitar and a microphone stand.',
  },
  juice: {
    id: 'juice',
    w: 765,
    h: 1020,
    alt: 'A carrot juice with a paper straw on a black table, with the sofas, the teal and red walls and the neon “love” sign behind.',
  },
  bowl: {
    id: 'bowl',
    w: 765,
    h: 1020,
    alt: 'Scrambled egg tossed with quinoa, peas, sweetcorn, carrot and broccoli on a cream plate.',
  },
  mocha: {
    id: 'mocha',
    w: 550,
    h: 825,
    alt: 'A small glass of mocha on a bamboo board with a teaspoon, on a dark slatted table.',
  },
  latte: {
    id: 'latte',
    w: 1080,
    h: 1350,
    alt: 'A latte with a heart in the foam on a bamboo tray beside a jar of brown sugar, on a wooden table by the sofa.',
  },
} satisfies Record<string, Photo>
