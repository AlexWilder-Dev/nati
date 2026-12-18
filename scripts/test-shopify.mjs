// Checks the shop's Shopify connection against Shopify's public test store (mock.shop):
// products load and map into the shop's cards, a variant resolves from its options, and a
// cart with the collection time attached comes back with a checkout URL.
// Usage: node scripts/test-shopify.mjs
import { readFile } from "node:fs/promises";
import vm from "node:vm";

const window = { NATI_SHOP_CONFIG: { shopify: { domain: "mock.shop" } }, NATI_CATALOGUE: [] };
const context = vm.createContext({ window, fetch, console });
vm.runInContext(await readFile(new URL("../assets/js/commerce.js", import.meta.url), "utf8"), context);
const commerce = window.NATI_COMMERCE;

const fail = (msg) => { console.error(`FAIL ${msg}`); process.exitCode = 1; };
if (!commerce.connected) fail("not connected to mock.shop");

const { products, live, error } = await commerce.catalogue();
if (!live) fail(`catalogue fell back to local: ${error}`);
console.log(`ok   ${products.length} products from Shopify`);
const p = products.find((x) => x.rows.length > 1 && x.choices.length) || products.find((x) => x.rows.length > 1) || products[0];
console.log(`ok   "${p.title}": layout ${p.layout}, ${p.rows.length} rows (${p.rows.slice(0, 3).map((r) => r.title).join(", ")}), choices ${p.choices.map((c) => `${c.name} [${c.values.map((v) => v[0]).join("/")}]`).join("; ") || "none"}`);
const chosen = Object.fromEntries(p.choices.map((c) => [c.name, c.values[c.values.length - 1][0]]));
const v = p.resolve(p.rows[1] || p.rows[0], chosen);
if (!v || !/^gid:\/\/shopify\/ProductVariant\//.test(v.id)) fail(`variant didn't resolve: ${JSON.stringify(v)}`);
else console.log(`ok   resolved ${p.rows[1] ? p.rows[1].title : p.rows[0].title} ${JSON.stringify(chosen)} -> ${v.id} at ${v.price}p`);
for (const x of products) if (!x.image) console.log(`note "${x.title}" has no photo and will show its label panel`);

const res = await commerce.checkout({
  lines: [{ id: v.id, qty: 2 }],
  attributes: { Collect: "Today (2026-12-18), 6:30pm", "After class": "Yes" },
  note: "Collect Today, 6:30pm. Ordered on the website.",
});
if (!res.url || !/^https:\/\//.test(res.url)) fail(`no checkout URL: ${JSON.stringify(res)}`);
else console.log(`ok   checkout URL ${res.url} (total ${res.total.amount} ${res.total.currencyCode})`);
if (!process.exitCode) console.log("\nShopify connection works.");
