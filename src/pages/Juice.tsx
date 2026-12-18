import { Link } from 'react-router-dom'
import PressYourOwn from '../components/PressYourOwn'
import Photo from '../components/Photo'
import Reveal from '../components/Reveal'
import { menu, photos } from '../data/nati'
import { money } from '../lib/basket'

const shakes = menu.find((s) => s.id === 'shakes')!

export default function Juice() {
  return (
    <>
      <section className="press">
        <header className="wrap page-head">
          <p className="eyebrow">The juice bar</p>
          <h1 className="display">Press your own</h1>
          <p className="lede">
            Fresh fruit and vegetables line the counter, straight from New Covent Garden Market. Pick up to four, or start
            from one of Nati’s, and it’ll be pressed when you arrive.
          </p>
        </header>
        <div className="wrap" style={{ paddingBottom: 'clamp(56px, 8vw, 100px)' }}>
          <PressYourOwn />
        </div>
      </section>

      <section className="section">
        <div className="wrap nati">
          <Reveal>
            <p className="eyebrow">Protein shakes</p>
            <h2 className="title">For when you’re out of class</h2>
            <p className="lede">{shakes.note} Time one for the end of your reformer or barre class next door.</p>
            <ul className="menu-items" style={{ marginTop: 24 }}>
              {shakes.items.map((s) => (
                <li key={s.name} className="menu-item">
                  <span className="menu-item-name">{s.name}</span>
                  <span className="menu-item-side">
                    <span className="price">{money(s.price!)}</span>
                    <Link className="menu-order" to={`/shop/protein-shake?o=${encodeURIComponent(s.name)}`}>
                      Order ahead
                    </Link>
                  </span>
                  {s.desc && <span className="menu-item-desc">{s.desc}</span>}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal>
            <Photo photo={photos.juice} sizes="(min-width: 960px) 560px, 100vw" />
            <p className="small" style={{ marginTop: 16 }}>
              Kids’ health smoothies are made small, with colourful fruit combinations. Ask at the counter what’s on today.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  )
}
