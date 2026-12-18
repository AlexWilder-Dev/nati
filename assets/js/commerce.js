// Nati's shop: where products come from and where payment happens.
// Connected to Shopify (shop-config.js): products, prices, stock and photos from the Storefront
// API, and payment on Shopify's checkout. Not connected: the local catalogue, and a demonstration
// payment step that charges nothing.
window.NATI_COMMERCE = (() => {
  // ?store=mock previews the shop running on Shopify's public test store (mock.shop).
  const preview = typeof location !== "undefined" && new URLSearchParams(location.search).get("store") === "mock";
  const cfg = preview ? { domain: "mock.shop" } : (window.NATI_SHOP_CONFIG || {}).shopify || {};
  const mock = cfg.domain === "mock.shop"; // Shopify's public test store, used by scripts/test-shopify.mjs
  const connected = Boolean(cfg.domain && (cfg.token || mock));
  const endpoint = mock ? "https://mock.shop/api" : `https://${cfg.domain}/api/${cfg.apiVersion || "2026-10"}/graphql.json`;

  const gql = async (query, variables = {}) => {
    const headers = { "Content-Type": "application/json", Accept: "application/json" };
    if (cfg.token) headers["X-Shopify-Storefront-Access-Token"] = cfg.token;
    const res = await fetch(endpoint, { method: "POST", headers, body: JSON.stringify({ query, variables }) });
    if (!res.ok) throw new Error(`Shopify answered ${res.status}`);
    const json = await res.json();
    if (json.errors && json.errors.length) throw new Error(json.errors.map((e) => e.message).join("; "));
    return json.data;
  };

  const PRODUCTS = `query Catalogue($n: Int!) {
    products(first: $n) {
      nodes {
        id handle title description productType tags
        featuredImage { url altText width height }
        options { name optionValues { name } }
        variants(first: 100) { nodes { id title availableForSale price { amount currencyCode } selectedOptions { name value } } }
      }
    }
  }`;

  const pence = (money) => Math.round(Number(money.amount) * 100);

  // A Shopify product in the shape the shop draws: rows are the values of its first option
  // (one row for a single product), and any other options become choices, like milk.
  const fromShopify = (p) => {
    const tags = (p.tags || []).map((t) => t.toLowerCase());
    const variants = p.variants.nodes;
    const opts = (p.options || []).filter((o) => !(o.name === "Title" && o.optionValues.length === 1));
    const first = opts[0];
    const rest = opts.slice(1);
    const pick = (row, chosen) => variants.find((v) => v.selectedOptions.every((so) =>
      (first && so.name === first.name ? so.value === row : true) && (chosen[so.name] === undefined || chosen[so.name] === so.value)));
    const rowTitles = first ? first.optionValues.map((v) => v.name) : [p.title];
    const defaults = Object.fromEntries(rest.map((o) => [o.name, o.optionValues[0].name]));
    const rows = rowTitles.map((t) => {
      const v = first ? pick(t, defaults) : variants[0];
      return { key: v ? v.id : `${p.id}|${t}`, title: t, price: v ? pence(v.price) : 0, soldOut: v ? !v.availableForSale : true };
    });
    const base = rows[0] ? rows[0].price : 0;
    const choices = rest.map((o) => ({
      name: o.name,
      values: o.optionValues.map((ov) => {
        const v = pick(rowTitles[0], { ...defaults, [o.name]: ov.name });
        return [ov.name, v ? pence(v.price) - base : 0];
      }),
    }));
    const img = p.featuredImage;
    return {
      id: p.handle,
      section: tags.includes("counter") ? "counter" : "shelf",
      layout: tags.includes("signature") ? "signature" : tags.includes("list") || rows.length > 3 ? "list" : "card",
      kicker: p.productType || "",
      title: p.title,
      text: p.description || "",
      tag: tags.includes("seasonal") ? "Seasonal" : "",
      filters: (() => {
        const f = tags.filter((t) => t.startsWith("filter:")).map((t) => t.slice(7).trim());
        return f.length ? f : [(p.productType || "other").toLowerCase()];
      })(),
      image: img ? { src: `${img.url}${img.url.includes("?") ? "&" : "?"}width=1200`, w: img.width, h: img.height, alt: img.altText || p.title, remote: true, fit: tags.includes("photo") ? "cover" : "contain" } : null,
      panel: { word: p.title, sub: p.productType || "Nati’s" },
      rows,
      choices,
      currency: variants[0] ? variants[0].price.currencyCode : "GBP",
      resolve: (row, chosen) => {
        const v = first ? pick(row.title, { ...defaults, ...chosen }) : variants[0];
        return v ? { id: v.id, price: pence(v.price), available: v.availableForSale } : null;
      },
    };
  };

  // Local catalogue: the same shape, with prices worked out from the choices.
  const fromLocal = (p) => ({
    ...p,
    choices: p.choices || [],
    currency: "GBP",
    resolve: (row, chosen) => {
      const extra = (p.choices || []).reduce((n, c) => n + ((c.values.find(([label]) => label === chosen[c.name]) || [0, 0])[1]), 0);
      const tail = (p.choices || []).map((c) => chosen[c.name]).filter(Boolean);
      return { id: [row.key, ...tail].join("|"), price: row.price + extra, available: !row.soldOut };
    },
  });

  const catalogue = async () => {
    const local = (window.NATI_CATALOGUE || []).map(fromLocal);
    if (!connected) return { products: local, live: false };
    try {
      const data = await gql(PRODUCTS, { n: 100 });
      return { products: data.products.nodes.map(fromShopify), live: true };
    } catch (err) {
      console.warn("Shopify unavailable, showing the local catalogue:", err);
      return { products: local, live: false, error: err };
    }
  };

  const CART = `mutation Checkout($input: CartInput!) {
    cartCreate(input: $input) {
      cart { id checkoutUrl cost { totalAmount { amount currencyCode } } }
      userErrors { field message }
    }
  }`;

  // Hand the basket to Shopify's checkout. Returns { url } to go to, or { demo: true } when no
  // store is connected (nothing is charged).
  const checkout = async ({ lines, attributes, note }) => {
    if (!connected) return { demo: true };
    const data = await gql(CART, {
      input: {
        lines: lines.map((l) => ({ merchandiseId: l.id, quantity: l.qty })),
        attributes: Object.entries(attributes).map(([key, value]) => ({ key, value: String(value) })),
        note,
      },
    });
    const { cart, userErrors } = data.cartCreate;
    if (userErrors && userErrors.length) throw new Error(userErrors.map((e) => e.message).join("; "));
    return { url: cart.checkoutUrl, total: cart.cost.totalAmount };
  };

  return { connected, catalogue, checkout, fromShopify };
})();
