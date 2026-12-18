import { Link, useNavigate } from 'react-router-dom'
import type { Product } from '../data/nati'
import { useBasket, money } from '../lib/basket'
import ProductArt from './ProductArt'

export function fromPrice(p: Product) {
  const extra = p.options?.some((g) => g.choices.some((c) => c.delta))
  return extra && p.section === 'christmas' ? `from ${money(p.price)}` : money(p.price)
}

export default function ProductCard({ product }: { product: Product }) {
  const { add } = useBasket()
  const navigate = useNavigate()
  const choose = !!product.options?.length
  return (
    <li className="product">
      {product.status === 'proposed' && <span className="tag tag-idea">New idea</span>}
      <div className="product-art">
        <ProductArt art={product.art} />
      </div>
      <div className="product-body">
        <h3 className="product-name">
          <Link to={`/shop/${product.id}`}>{product.name}</Link>
        </h3>
        <p className="product-meta">{product.size ?? product.blurb.split('.')[0] + '.'}</p>
        <div className="product-foot">
          <span className="price">{fromPrice(product)}</span>
          <button
            className="add-button"
            onClick={() =>
              choose
                ? navigate(`/shop/${product.id}`)
                : add({ key: product.id, productId: product.id, name: product.name, unit: product.price })
            }
            aria-label={choose ? `Choose ${product.name}` : `Add ${product.name} to basket`}
          >
            {choose ? 'Choose' : 'Add'}
          </button>
        </div>
      </div>
    </li>
  )
}
