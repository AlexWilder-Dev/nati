import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { menu } from '../data/nati'
import { money } from '../lib/basket'

export default function Menu() {
  const navigate = useNavigate()
  const [active, setActive] = useState(menu[0].id)

  useEffect(() => {
    const els = menu.map((s) => document.getElementById(s.id)).filter((e): e is HTMLElement => !!e)
    const io = new IntersectionObserver(
      (entries) => {
        const top = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
        if (top) setActive(top.target.id)
      },
      { rootMargin: '-30% 0px -60% 0px' },
    )
    els.forEach((e) => io.observe(e))
    return () => io.disconnect()
  }, [])

  const jump = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <header className="wrap page-head">
        <p className="eyebrow">The menu</p>
        <h1 className="display">Brunch, lunch boxes, juices & shakes</h1>
        <p className="lede">
          Brunch is served all day. Gluten-free bread and pasta are always on, and any coffee can be made with almond, soya,
          coconut, oat, rice or hemp milk.
        </p>
      </header>

      <nav className="menu-nav" aria-label="Menu sections">
        <div className="wrap">
          <ul>
            {menu.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} onClick={jump(s.id)} className={active === s.id ? 'is-active' : undefined}>
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <div className="wrap menu-sections">
        {menu.map((s) => (
          <section key={s.id} id={s.id} className="menu-section">
            <div>
              <h2>{s.title}</h2>
              {s.note && <p className="menu-note">{s.note}</p>}
            </div>
            <ul className="menu-items">
              {s.items.map((item) => (
                <li key={item.name} className="menu-item">
                  <span className="menu-item-name">{item.name}</span>
                  <span className="menu-item-side">
                    {item.price !== undefined && <span className="price">{money(item.price)}</span>}
                    {item.shop && (
                      <button
                        className="menu-order"
                        onClick={() => navigate(`/shop/${item.shop}?o=${encodeURIComponent(item.name)}`)}
                        aria-label={`Order ${item.name} ahead`}
                      >
                        Order ahead
                      </button>
                    )}
                  </span>
                  {item.desc && <span className="menu-item-desc">{item.desc}</span>}
                </li>
              ))}
            </ul>
          </section>
        ))}
        <p className="menu-source">
          Lunch boxes are made on a base that includes bulgur wheat, so they aren’t gluten-free: ask for the gluten-free
          pasta. Tell us about any allergy when you order.
        </p>
      </div>
      <div style={{ height: 'clamp(56px, 8vw, 100px)' }} />
    </>
  )
}
