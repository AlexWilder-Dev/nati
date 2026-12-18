import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate, useOutlet } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Wordmark, Mark } from './Mark'
import OpenStatus from './OpenStatus'
import Basket from './Basket'
import { useBasket, money } from '../lib/basket'
import { contact, week } from '../data/nati'
import { clock } from '../lib/clock'
import { useTime } from '../lib/time'

const links = [
  { to: '/menu', label: 'Menu' },
  { to: '/juice', label: 'Juice bar' },
  { to: '/shop', label: 'Shop' },
  { to: '/story', label: 'Story' },
  { to: '/visit', label: 'Visit' },
]

// Each page keeps the route it was mounted with, so while it fades out it doesn't
// briefly show the page you're going to.
function FrozenOutlet() {
  const outlet = useOutlet()
  const [frozen] = useState(outlet)
  return frozen
}

function BasketButton() {
  const { count, setOpen } = useBasket()
  return (
    <button className="basket-button" onClick={() => setOpen(true)} aria-label={`Basket, ${count} item${count === 1 ? '' : 's'}`}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 8h14l-1.3 11.2a2 2 0 0 1-2 1.8H8.3a2 2 0 0 1-2-1.8z" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path d="M9 8V6.5a3 3 0 0 1 6 0V8" fill="none" stroke="currentColor" strokeWidth="1.6" />
      </svg>
      <span className="basket-label">Basket</span>
      <AnimatePresence initial={false}>
        {count > 0 && (
          <motion.span
            key={count}
            className="basket-count"
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.4, opacity: 0 }}
          >
            {count}
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  )
}

function Toast() {
  const { lastAdded, setOpen } = useBasket()
  return (
    <div className="toast-wrap" aria-live="polite">
      <AnimatePresence>
        {lastAdded && (
          <motion.button
            key={lastAdded.key + lastAdded.qty}
            className="toast"
            onClick={() => setOpen(true)}
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 12, opacity: 0 }}
          >
            <span>
              Added <strong>{lastAdded.name}</strong>
              {lastAdded.qty > 1 ? ` × ${lastAdded.qty}` : ''}
            </span>
            <span className="toast-link">View basket</span>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  )
}

function Footer() {
  const { now } = useTime()
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Mark size={56} />
          <p className="footer-name">Nati’s Whole Foods</p>
          <p>
            Wholefoods café and juice bar.
            <br />
            {contact.street}, {contact.postcode}
          </p>
        </div>
        <div>
          <p className="eyebrow">Hours</p>
          <ul className="footer-hours">
            {[1, 2, 3, 4, 5, 6, 0].map((i) => {
              const d = week[i]
              return (
                <li key={d.name} className={i === now.day ? 'is-today' : undefined}>
                  <span>{d.short}</span>
                  <span>{d.open ? `${clock(d.open.from)}–${clock(d.open.to)}` : 'Closed'}</span>
                </li>
              )
            })}
          </ul>
        </div>
        <div>
          <p className="eyebrow">Around here</p>
          <ul className="footer-links">
            {links.map((l) => (
              <li key={l.to}>
                <Link to={l.to}>{l.label}</Link>
              </li>
            ))}
            <li>
              <a href={contact.maps} target="_blank" rel="noopener">
                Google Maps
              </a>
            </li>
            {contact.instagram && (
              <li>
                <a href={contact.instagram} target="_blank" rel="noopener">
                  Instagram
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>
      <p className="footer-small">
        A demo website made to show Nati’s. The shop takes no payment and sends no orders. Site by AlexWilder-Dev.
      </p>
    </footer>
  )
}

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const reduce = useReducedMotion()
  const { count, total } = useBasket()
  const firstRender = useRef(true)

  useEffect(() => {
    setMenuOpen(false)
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [location.pathname])

  useEffect(() => {
    document.documentElement.classList.toggle('no-scroll', menuOpen)
  }, [menuOpen])

  const onCheckout = location.pathname.startsWith('/checkout')

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="topbar">
        <div className="topbar-inner">
          <Link to="/" className="topbar-logo" aria-label="Nati’s Whole Foods, home">
            <Wordmark />
          </Link>
          <nav className="topnav" aria-label="Main">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to}>
                {l.label}
              </NavLink>
            ))}
          </nav>
          <div className="topbar-end">
            <OpenStatus compact />
            <BasketButton />
            <button
              className="burger"
              aria-expanded={menuOpen}
              aria-controls="phone-nav"
              onClick={() => setMenuOpen((o) => !o)}
            >
              <span className="visually-hidden">{menuOpen ? 'Close menu' : 'Open menu'}</span>
              <span className="burger-lines" data-open={menuOpen} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="phone-nav"
            className="phone-nav"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <nav aria-label="Main">
              {[{ to: '/', label: 'Home' }, ...links].map((l, i) => (
                <motion.div
                  key={l.to}
                  initial={{ y: reduce ? 0 : 18, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.03 * i, duration: 0.3 }}
                >
                  <NavLink to={l.to} end={l.to === '/'}>
                    {l.label}
                  </NavLink>
                </motion.div>
              ))}
            </nav>
            <div className="phone-nav-foot">
              <OpenStatus />
              <p>
                {contact.street}, {contact.postcode}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main id="main">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={location.pathname}
            className="page"
            initial={{ opacity: 0, y: reduce ? 0 : 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.2, 0.7, 0.2, 1] }}
          >
            <FrozenOutlet />
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
      <Basket />
      <Toast />

      {count > 0 && !onCheckout && (
        <button className="phone-basket-bar" onClick={() => navigate('/checkout')}>
          <span>
            {count} item{count === 1 ? '' : 's'} · {money(total)}
          </span>
          <span>Choose a time →</span>
        </button>
      )}
    </>
  )
}
