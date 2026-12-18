import { useMemo, useState } from 'react'
import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom'
import { products } from '../data/nati'
import ProductArt from '../components/ProductArt'
import ProductCard from '../components/ProductCard'
import Qty from '../components/Qty'
import { useBasket, money } from '../lib/basket'

function ProductView() {
  const { id } = useParams()
  const [params] = useSearchParams()
  const product = products.find((p) => p.id === id)
  const { add } = useBasket()

  const initial = useMemo(
    () =>
      product?.options?.map((g, i) => {
        const wanted = i === 0 ? params.get('o') : null
        const found = wanted ? g.choices.findIndex((c) => c.name === wanted) : -1
        return found >= 0 ? found : 0
      }) ?? [],
    [product, params],
  )
  const [choice, setChoice] = useState<number[]>(initial)
  const [qty, setQty] = useState(1)

  if (!product) return <Navigate to="/shop" replace />

  const chosen = product.options?.map((g, i) => g.choices[choice[i] ?? 0]) ?? []
  const unit = product.price + chosen.reduce((n, c) => n + (c.delta ?? 0), 0)
  const detail = chosen.map((c) => c.name).join(' · ')
  const related = products.filter((p) => p.section === product.section && p.id !== product.id).slice(0, 3)

  return (
    <>
      <div className="wrap">
        <Link className="pdp-back link-back" to="/shop">
          All of the shop
        </Link>
        <div className="pdp">
          <div className="pdp-art">
            {product.status === 'proposed' && <span className="tag tag-idea">New idea</span>}
            <ProductArt art={product.art} title={product.name} />
          </div>
          <div>
            <h1>{product.name}</h1>
            <p className="pdp-price">
              {money(unit)}
              {product.size && <small>{product.size}</small>}
            </p>
            <p className="lede">{product.blurb}</p>

            {product.options?.map((g, gi) => (
              <fieldset key={g.label} className="option-group">
                <legend>{g.label}</legend>
                <div className="chips" role="radiogroup" aria-label={g.label}>
                  {g.choices.map((c, ci) => (
                    <button
                      key={c.name}
                      type="button"
                      role="radio"
                      className="chip"
                      aria-checked={(choice[gi] ?? 0) === ci}
                      onClick={() => setChoice((cs) => cs.map((v, k) => (k === gi ? ci : v)))}
                    >
                      {c.name}
                      {c.delta ? <small>+{money(c.delta)}</small> : null}
                    </button>
                  ))}
                </div>
              </fieldset>
            ))}

            <div className="pdp-buy">
              <Qty value={qty} onChange={setQty} label={product.name} />
              <button
                className="button button-rasp"
                onClick={() =>
                  add(
                    {
                      key: [product.id, ...chosen.map((c) => c.name)].join('|'),
                      productId: product.id,
                      name: product.name,
                      unit,
                      detail: detail || undefined,
                    },
                    qty,
                  )
                }
              >
                Add to basket · {money(unit * qty)}
              </button>
            </div>
            <p className="small" style={{ marginTop: 14 }}>
              Collect from the counter at 2 Fulham High Street. Pay when you pick up.
            </p>

            {product.details && (
              <ul className="pdp-details">
                {product.details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            )}
            {product.status === 'proposed' && (
              <p className="pdp-idea">
                A suggestion for Nati’s, built from things already on the shelf. Not on sale yet.
              </p>
            )}
          </div>
        </div>
      </div>
      {related.length > 0 && (
        <section className="section-tight shelf">
          <div className="wrap">
            <h2 className="title" style={{ fontSize: '1.4rem', marginBottom: 24 }}>
              Also at the counter
            </h2>
            <ul className="products">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  )
}

// Keyed by product and choice, so going from one product to another starts fresh.
export default function Product() {
  const { id } = useParams()
  const [params] = useSearchParams()
  return <ProductView key={`${id}?${params.toString()}`} />
}
