import { products, shopSections } from '../data/nati'
import ProductCard from '../components/ProductCard'
import Reveal from '../components/Reveal'
import { useTime } from '../lib/time'

export default function Shop() {
  const { status } = useTime()
  return (
    <>
      <section className="shop-head">
        <header className="wrap page-head">
          <p className="eyebrow">The shop</p>
          <h1 className="display">Order ahead, collect from the counter</h1>
          <p className="lede">
            Juices, shakes and lunch boxes made fresh for the time you choose, and the jars, coffee and panettone from the
            shelf by the window. You pay when you collect.
          </p>
          <div className="shop-strip">
            <span>{status.open ? 'Ready in 20 minutes' : 'Order now for later'}</span>
            <span>Pay at the counter</span>
            <span>2 Fulham High Street</span>
          </div>
        </header>
      </section>
      <div className="wrap">
        {shopSections.map((s) => (
          <section key={s.id} className="shop-section" id={s.id}>
            <Reveal className="section-head">
              <div>
                <h2 className="title">{s.title}</h2>
                <p className="lede">{s.intro}</p>
              </div>
            </Reveal>
            <ul className="products">
              {products
                .filter((p) => p.section === s.id)
                .map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  )
}
