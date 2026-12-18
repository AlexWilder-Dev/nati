import Photo from '../components/Photo'
import OpenStatus from '../components/OpenStatus'
import Reveal from '../components/Reveal'
import { Honours } from './Home'
import { contact, photos, week } from '../data/nati'
import { clock } from '../lib/clock'
import { useTime } from '../lib/time'

export default function Visit() {
  const { now } = useTime()
  return (
    <>
      <header className="wrap page-head">
        <p className="eyebrow">Visit</p>
        <h1 className="display">2 Fulham High Street</h1>
        <p className="lede">
          A few minutes up from Putney Bridge, near Bishop’s Park. Look for the raspberry sign and the pink chairs.
        </p>
        <div style={{ marginTop: 22 }}>
          <OpenStatus />
        </div>
      </header>

      <section className="section-tight">
        <div className="wrap find">
          <Reveal>
            <Photo photo={photos.front} eager sizes="(min-width: 960px) 600px, 100vw" />
          </Reveal>
          <Reveal>
            <p className="eyebrow">Opening hours</p>
            <ul className="hours">
              {[1, 2, 3, 4, 5, 6, 0].map((i) => {
                const d = week[i]
                return (
                  <li key={d.name} className={i === now.day ? 'is-today' : undefined}>
                    <span>{d.name}</span>
                    <span>{d.open ? `${clock(d.open.from)} – ${clock(d.open.to)}` : 'Closed'}</span>
                  </li>
                )
              })}
            </ul>
            <div className="actions">
              <a className="button" href={contact.maps} target="_blank" rel="noopener">
                Open in Maps
              </a>
              <a className="button button-ghost" href={contact.phoneHref}>
                {contact.phone}
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section shelf">
        <div className="wrap find" style={{ alignItems: 'start' }}>
          <Reveal>
            <p className="eyebrow">Getting here</p>
            <h2 className="title">A few minutes from the river</h2>
            <p>
              <strong>Tube:</strong> {contact.stations[0].name} ({contact.stations[0].line}), {contact.stations[0].walk}.
            </p>
            <p>
              <strong>On foot from Putney:</strong> cross Putney Bridge and keep straight on up Fulham High Street, about five minutes.
            </p>
            <p>
              <strong>Step-free:</strong> the entrance is wheelchair accessible.
            </p>
            <p>
              <strong>Instagram:</strong>{' '}
              <a href={contact.instagram} target="_blank" rel="noopener">
                {contact.instagramHandle}
              </a>
            </p>
          </Reveal>
          <Reveal>
            <p className="eyebrow">Good to know</p>
            <Honours />
            <p className="small" style={{ marginTop: 20 }}>
              Card and contactless are taken. Pilates Circuit and Paola’s Body Barre are in the same building.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  )
}
