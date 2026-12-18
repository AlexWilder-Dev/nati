// Connect the shop to Nati's Shopify store.
//
// 1. In Shopify admin, add the Headless sales channel (or Settings → Apps → Develop apps) and
//    create a Storefront API access token. It's a public token, made to sit in a web page.
// 2. Put the store's .myshopify.com address and the token below, and push.
//
// From then on, products, prices, stock and photos come from Shopify: Nati adds or changes them
// in the Shopify app, photos included, and the site follows. Tag each product in Shopify:
//   counter / shelf          which part of the shop it sits in (shelf if untagged)
//   signature / list         a large feature card, or a card holding a list (one row per variant)
//   seasonal                 adds a "Seasonal" label
//   photo                    show the product's image edge to edge (a photograph), rather than whole on
//                            the paper (a packshot on white, the default)
//   filter:coffee            which tab(s) it shows under: coffee, juices, shakes, lunch, pantry,
//                            christmas, or any new name (a tab appears for it). Product type if untagged.
// Payment happens on Shopify's own checkout (card, Apple Pay, Google Pay), and the collection
// time chosen here arrives on the order as a note.
//
// Leave the domain empty and the shop runs on assets/js/catalogue.js, with a demonstration
// payment step that charges nothing.
window.NATI_SHOP_CONFIG = {
  shopify: {
    domain: "",          // e.g. "natis-whole-foods.myshopify.com"
    token: "",           // Storefront API public access token
    apiVersion: "2026-10",
  },
};
