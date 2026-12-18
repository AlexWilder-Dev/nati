import { Link } from 'react-router-dom'
import { Mark } from '../components/Mark'
import Photo from '../components/Photo'
import OpenStatus from '../components/OpenStatus'
import Chalkboard from '../components/Chalkboard'
import PressYourOwn from '../components/PressYourOwn'
import ProductCard from '../components/ProductCard'
import Reveal from '../components/Reveal'
import { contact, photos, products, quotes, recognition, reviews, reviewThemes, room, week } from '../data/nati'
import { clock } from '../lib/clock'
import { useTime } from '../lib/time'

const shelfPicks = ['sauce', 'panettone', 'guglielmo', 'christmas-box', 'protein-shake']

export function Honours() {
  return (
    <ul className="honours">
      {recognition.map((r) => (
        <li key={r.title}>
          <Mark size={22} />
          <span>
            <strong>{r.title}</strong>
            {r.detail}
          </span>
        </li>
      ))}
    </ul>
  )
}

export default function Home() {
  const { now } = useTime()
  const today = week[now.day]

  return (
    <>
      <section className="hero">
        <div className="wrap hero-inner">
          <div className="hero-sign">
            <div className="hero-mark">
              <Mark size={58} colour="#fff" title="Nati’s pomegranate" />
              <span className="hero-mark-rule" aria-hidden="true" />
              <span className="hero-mark-name">
                Nati’s
                <br />
                Whole Foods
              </span>
            </div>
            <h1 className="display">
              <span>Coffee</span>
              <span>Pressed juices</span>
              <span>Protein shakes</span>
            </h1>
            <p className="hero-lede">
              A wholefoods café and juice bar at 2 Fulham High Street, by Putney Bridge. Chef Natale Algieri reworks the
              Italian food he grew up on with amaranth, quinoa and fruit from New Covent Garden Market.
            </p>
            <div className="hero-status">
              <OpenStatus />
            </div>
            <div className="actions">
              <Link to="/shop" className="button button-light">
                Order ahead
              </Link>
              <Link to="/menu" className="button button-light-ghost">
                See the menu
              </Link>
            </div>
          </div>
          <div className="hero-photo">
            <Photo photo={photos.nati} eager sizes="(min-width: 960px) 520px, 100vw" />
            <span className="neon" aria-hidden="true">
              love
            </span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Reveal className="section-head">
            <div>
              <p className="eyebrow">On the board</p>
              <h2 className="title">What’s good right now</h2>
            </div>
            <p className="lede">Brunch all day, lunch boxes made each morning, and a shake for when you’re out of class.</p>
          </Reveal>
          <Reveal>
            <Chalkboard />
          </Reveal>
        </div>
      </section>

      <section className="section press" id="press">
        <div className="wrap">
          <Reveal className="section-head">
            <div>
              <p className="eyebrow">The juice bar</p>
              <h2 className="title">Press your own</h2>
            </div>
            <p className="lede">
              The fruit and veg on the counter, the same things Nati presses every day. Pick up to four, watch the glass
              fill, and collect it on your way past.
            </p>
          </Reveal>
          <PressYourOwn />
        </div>
      </section>

      <section className="section">
        <div className="wrap nati">
          <Reveal>
            <Photo photo={photos.coffee} sizes="(min-width: 960px) 620px, 100vw" />
          </Reveal>
          <Reveal>
            <p className="eyebrow">Meet Nati</p>
            <p className="pull">{quotes.energy}</p>
            <p className="lede">
              Ten years in the kitchens at Claridge’s and the Royal Garden Hotel. Then a gluten intolerance, and a new
              way of cooking the food he loved. Nati’s has been on Fulham High Street since 2016.
            </p>
            <div className="actions">
              <Link to="/story" className="link-arrow">
                Nati’s story
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section shelf">
        <div className="wrap">
          <Reveal className="section-head">
            <div>
              <p className="eyebrow">The shop</p>
              <h2 className="title">Take a bit home</h2>
            </div>
            <p className="lede">
              Nonna’s tomato sauce, Italian coffee from the shelf, and panettone for Christmas. Order ahead and collect from
              the counter.
            </p>
          </Reveal>
          <ul className="scroller">
            {shelfPicks.map((id) => (
              <ProductCard key={id} product={products.find((p) => p.id === id)!} />
            ))}
          </ul>
          <div className="actions">
            <Link to="/shop" className="button">
              Everything in the shop
            </Link>
          </div>
        </div>
      </section>

      <section className="section room">
        <div className="wrap room-grid">
          <Reveal>
            <Photo photo={photos.corner} sizes="(min-width: 960px) 480px, 100vw" />
          </Reveal>
          <Reveal>
            <p className="eyebrow">The room</p>
            <h2 className="title">Bowie to Pink Floyd on the walls</h2>
            <p className="lede">{room.intro} Stay for a pot of super tea, or take it to Bishop’s Park.</p>
            <ul className="neighbours">
              {room.neighbours.map((n) => (
                <li key={n.name}>
                  <strong>{n.name}</strong>
                  <span>{n.note}</span>
                </li>
              ))}
            </ul>
            <div className="actions">
              <Link to="/shop" className="button">
                Order for after class
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Reveal className="section-head">
            <div>
              <p className="eyebrow">What’s been said</p>
              <h2 className="title">Fulham’s healthy corner</h2>
            </div>
          </Reveal>
          <div className="said">
            <div style={{ display: 'grid', gap: 18, alignContent: 'start' }}>
              {reviews.map((r) => (
                <Reveal key={r.quote}>
                  <blockquote className="said-quote">
                    <p>“{r.quote}”</p>
                    <footer className="said-by">
                      {r.by},{' '}
                      {r.url ? (
                        <a href={r.url} target="_blank" rel="noopener">
                          {r.source}
                        </a>
                      ) : (
                        r.source
                      )}
                    </footer>
                  </blockquote>
                </Reveal>
              ))}
            </div>
            <Reveal>
              <Honours />
              <p className="small" style={{ margin: '22px 0 10px' }}>
                What Google reviewers mention most:
              </p>
              <ul className="themes">
                {reviewThemes.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section shelf">
        <div className="wrap find">
          <Reveal>
            <Photo photo={photos.front} sizes="(min-width: 960px) 600px, 100vw" />
          </Reveal>
          <Reveal>
            <p className="eyebrow">Find us</p>
            <h2 className="title">
              {contact.street}, {contact.postcode}
            </h2>
            <p className="lede">
              The raspberry sign and the pink chairs, a few minutes up from Putney Bridge. Putney Bridge station is about
              four minutes’ walk.
            </p>
            <p>
              <strong>Today:</strong>{' '}
              {today.open ? `${clock(today.open.from)} to ${clock(today.open.to)}` : 'Closed'}
            </p>
            <div className="actions">
              <a className="button" href={contact.maps} target="_blank" rel="noopener">
                Map
              </a>
              <a className="button button-ghost" href={contact.phoneHref}>
                {contact.phone}
              </a>
              <Link className="link-arrow" to="/visit" style={{ alignSelf: 'center' }}>
                Hours & getting here
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
