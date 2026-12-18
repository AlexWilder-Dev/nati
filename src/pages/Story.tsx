import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Mark } from '../components/Mark'
import Photo from '../components/Photo'
import Reveal from '../components/Reveal'
import { Honours } from './Home'
import { photos, quotes, room, tracks } from '../data/nati'

// Nati's story as a record: the walls are covered in 12-inch sleeves, so the story gets a tracklist.

function Turntable({ playing, track }: { playing: boolean; track: number | null }) {
  const side = track !== null && tracks[track].side === 'B' ? 'B' : 'A'
  // Track 1 is the outside of the record, the last track is near the label.
  const arm = track === null ? -9 : 2 + (track / (tracks.length - 1)) * 19
  const grooves = Array.from({ length: 22 }, (_, i) => 80 + i * 5.2)
  return (
    <div className="turntable" data-playing={playing}>
      <svg viewBox="0 0 500 500" role="img" aria-label={`A record of Nati’s story, side ${side}`}>
        <rect x="6" y="6" width="488" height="488" rx="28" fill="#2a2522" />
        <rect x="6" y="6" width="488" height="488" rx="28" fill="none" stroke="#3b3430" strokeWidth="2" />
        <circle cx="250" cy="250" r="214" fill="#1a1715" />
        <g className="record-spin">
          <circle cx="250" cy="250" r="204" fill="#111" />
          {grooves.map((r) => (
            <circle key={r} cx="250" cy="250" r={r} fill="none" stroke="#fff" strokeOpacity={r % 3 < 1 ? 0.07 : 0.035} />
          ))}
          <path d="M250 46 A204 204 0 0 1 430 160" stroke="#fff" strokeOpacity="0.1" strokeWidth="26" fill="none" />
          <circle cx="250" cy="250" r="70" fill={side === 'A' ? '#b5455a' : '#1f7a72'} />
          <Mark size={46} colour="#fbf7f4" x={227} y={196} />
          <text
            x="250"
            y="276"
            textAnchor="middle"
            fontFamily="'Josefin Sans Variable', sans-serif"
            fontWeight="700"
            fontSize="12"
            letterSpacing="3"
            fill="#fbf7f4"
          >
            NATI’S
          </text>
          <text
            x="250"
            y="294"
            textAnchor="middle"
            fontFamily="'Josefin Sans Variable', sans-serif"
            fontSize="8.5"
            letterSpacing="2.4"
            fill="#fbf7f4"
            opacity="0.85"
          >
            SIDE {side} · 33⅓
          </text>
          <circle cx="250" cy="250" r="5" fill="#1a1715" />
        </g>
        {/* tonearm */}
        <circle cx="452" cy="62" r="22" fill="#3b3430" />
        <circle cx="452" cy="62" r="11" fill="#5a524b" />
        <g className="tonearm" style={{ transform: `rotate(${arm}deg)` }}>
          <path d="M452 62 L452 300 L414 356" stroke="#cfc6bc" strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="398" y="348" width="30" height="20" rx="3" transform="rotate(-34 413 358)" fill="#cfc6bc" />
        </g>
        <rect x="430" y="420" width="34" height="34" rx="6" fill="#3b3430" />
        <circle cx="447" cy="437" r="6" fill={playing ? '#3fd07d' : '#5a524b'} />
      </svg>
    </div>
  )
}

export default function Story() {
  const [track, setTrack] = useState<number | null>(null)
  const playing = track !== null

  return (
    <>
      <section className="story-hero">
        <div className="wrap story-hero-grid">
          <div>
            <p className="eyebrow">Nati’s story</p>
            <h1 className="display">Italian food, reinvented</h1>
            <p className="lede" style={{ marginTop: 22 }}>
              Natale Algieri has cooked in London since 1986, ten years of it in the capital’s grand hotels. A gluten
              intolerance sent him looking for new ways to make the food he loved. The answer is a café full of fruit,
              grains, records and regulars on Fulham High Street.
            </p>
          </div>
          <Photo photo={photos.nati} eager sizes="(min-width: 960px) 520px, 100vw" />
        </div>
      </section>

      <section className="section">
        <div className="wrap deck">
          <Reveal>
            <Turntable playing={playing} track={track} />
          </Reveal>
          <div>
            <p className="eyebrow">Liner notes</p>
            <h2 className="title">Eight tracks, two sides</h2>
            <p className="lede" style={{ marginBottom: 24 }}>
              Put the needle down anywhere.
            </p>
            <ol className="tracklist">
              {tracks.map((t, i) => (
                <li key={t.n} className="track" data-on={track === i}>
                  {(i === 0 || tracks[i - 1].side !== t.side) && <p className="side-label">Side {t.side}</p>}
                  <button aria-expanded={track === i} onClick={() => setTrack(track === i ? null : i)}>
                    <span className="track-n">{String(t.n).padStart(2, '0')}</span>
                    <span className="track-title">{t.title}</span>
                    <span className="track-year">{t.year}</span>
                  </button>
                  <AnimatePresence initial={false}>
                    {track === i && (
                      <motion.div
                        className="track-body"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
                      >
                        <p>{t.body}</p>
                        {t.quote && <p className="track-quote">“{t.quote}”</p>}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              ))}
            </ol>
            <p className="small" style={{ marginTop: 18 }}>
              Quotes from Nati’s interview with Hammersmith & Fulham Council, November 2023.
            </p>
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
            <h2 className="title">A hub for all</h2>
            <p className="lede">{room.intro}</p>
            <p className="pull" style={{ color: '#fff', fontSize: 'clamp(1.2rem, 2vw, 1.6rem)', marginTop: 28 }}>
              {quotes.community}
            </p>
            <ul className="neighbours">
              {room.neighbours.map((n) => (
                <li key={n.name}>
                  <strong>{n.name}</strong>
                  <span>{n.note}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="wrap nati">
          <Reveal>
            <p className="eyebrow">What Nati believes</p>
            <p className="pull">{quotes.positive}</p>
            <div className="actions">
              <Link to="/menu" className="button">
                See the menu
              </Link>
              <Link to="/visit" className="button button-ghost">
                Come in
              </Link>
            </div>
          </Reveal>
          <Reveal>
            <Honours />
          </Reveal>
        </div>
      </section>
    </>
  )
}
