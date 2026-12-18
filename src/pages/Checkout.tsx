import { useMemo, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { BasketLines } from '../components/Basket'
import { useBasket, money, type Line } from '../lib/basket'
import { clock, collectionDays } from '../lib/clock'
import { useTime } from '../lib/time'
import { contact } from '../data/nati'

type Placed = { ref: string; when: string; name: string; lines: Line[]; total: number; afterClass: boolean }

const phoneOk = (v: string) => v.replace(/[^\d+]/g, '').replace(/^\+44/, '0').length >= 10

export default function Checkout() {
  const { lines, total, count, clear } = useBasket()
  const { now } = useTime()
  const days = useMemo(() => collectionDays(now), [now])
  const [dayKey, setDayKey] = useState(days[0]?.key ?? '')
  const day = days.find((d) => d.key === dayKey) ?? days[0]
  const [slot, setSlot] = useState<number | null>(null)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [afterClass, setAfterClass] = useState(false)
  const [note, setNote] = useState('')
  const [tried, setTried] = useState(false)
  const [placed, setPlaced] = useState<Placed | null>(null)

  const chosenSlot = slot !== null && day?.slots.includes(slot) ? slot : null
  const errors = {
    slot: chosenSlot === null ? 'Choose a time to collect.' : '',
    name: name.trim().length < 2 ? 'Tell us who to look out for.' : '',
    phone: !phoneOk(phone) ? 'A UK phone number, in case we need to reach you.' : '',
    email: email && !/^\S+@\S+\.\S+$/.test(email) ? 'That email doesn’t look right.' : '',
  }
  const valid = !Object.values(errors).some(Boolean)

  const submit = (e: FormEvent) => {
    e.preventDefault()
    setTried(true)
    if (!valid || !day || chosenSlot === null) {
      const target = errors.slot ? '.slots' : errors.name ? '#name' : errors.phone ? '#phone' : '#email'
      requestAnimationFrame(() => document.querySelector<HTMLElement>(target)?.focus())
      return
    }
    setPlaced({
      ref: `N${Math.floor(1000 + Math.random() * 9000)}`,
      when: `${day.label}, ${clock(chosenSlot)}`,
      name: name.trim().split(' ')[0],
      lines,
      total,
      afterClass,
    })
    clear()
    window.scrollTo({ top: 0 })
  }

  if (placed) {
    return (
      <div className="wrap">
        <motion.div className="confirm" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          <p className="eyebrow" style={{ justifyContent: 'center' }}>
            Order placed
          </p>
          <h1 className="display" style={{ fontSize: 'clamp(2.2rem, 5vw, 3.6rem)' }}>
            Grazie, {placed.name}
          </h1>
          <p className="lede" style={{ margin: '14px auto 0' }}>
            {placed.afterClass
              ? 'We’ll have it ready for the end of your class. Come straight through.'
              : 'It’ll be ready at the counter. Give your name and pay when you collect.'}
          </p>
          <div className="confirm-ticket">
            <p className="ticket-ref">{placed.ref}</p>
            <p className="small" style={{ textAlign: 'center' }}>
              Collect {placed.when}
            </p>
            {placed.lines.map((l) => (
              <div className="ticket-row" key={l.key}>
                <span>
                  {l.qty} × {l.name}
                  {l.detail ? ` (${l.detail})` : ''}
                </span>
                <span>{money(l.unit * l.qty)}</span>
              </div>
            ))}
            <div className="ticket-row" style={{ fontWeight: 700, borderBottom: 0 }}>
              <span>To pay at the counter</span>
              <span>{money(placed.total)}</span>
            </div>
            <p className="small" style={{ marginTop: 12 }}>
              {contact.street}, {contact.postcode}
            </p>
          </div>
          <p className="demo-note">
            This is a demo: no order has been sent to Nati’s and nothing has been charged.
          </p>
          <div className="actions" style={{ justifyContent: 'center' }}>
            <Link to="/" className="button">
              Back home
            </Link>
          </div>
        </motion.div>
      </div>
    )
  }

  if (!count) {
    return (
      <div className="wrap confirm">
        <h1 className="display" style={{ fontSize: 'clamp(2.2rem, 5vw, 3.6rem)' }}>
          Your basket’s empty
        </h1>
        <p className="lede" style={{ margin: '0 auto' }}>
          Press a juice, pick a shake, or take home a jar of Nonna’s sauce.
        </p>
        <div className="actions" style={{ justifyContent: 'center' }}>
          <Link to="/shop" className="button button-rasp">
            Go to the shop
          </Link>
          <Link to="/juice" className="button button-ghost">
            Press your own
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="wrap">
      <header className="page-head">
        <p className="eyebrow">Checkout</p>
        <h1 className="display" style={{ fontSize: 'clamp(2.2rem, 5vw, 3.8rem)' }}>
          When are you coming?
        </h1>
        <p className="lede">Choose a time and we’ll have it ready. Pay at the counter when you collect.</p>
      </header>

      <form className="checkout" onSubmit={submit} noValidate>
        <div style={{ display: 'grid', gap: 20 }}>
          <section className="panel">
            <h2>Collection</h2>
            {days.length === 0 ? (
              <p>No collection times this week.</p>
            ) : (
              <>
                <div className="chips" role="radiogroup" aria-label="Day">
                  {days.map((d) => (
                    <button
                      key={d.key}
                      type="button"
                      role="radio"
                      className="chip"
                      aria-checked={d.key === day?.key}
                      onClick={() => {
                        setDayKey(d.key)
                        setSlot(null)
                      }}
                    >
                      {d.label}
                    </button>
                  ))}
                </div>
                <p className="field-label" style={{ margin: '18px 0 10px' }}>
                  Time
                </p>
                <div className="slots" role="radiogroup" aria-label="Collection time" tabIndex={-1}>
                  {day?.slots.map((m) => (
                    <button
                      key={m}
                      type="button"
                      role="radio"
                      className="chip"
                      aria-checked={chosenSlot === m}
                      onClick={() => setSlot(m)}
                    >
                      {clock(m)}
                    </button>
                  ))}
                </div>
                {tried && errors.slot && <p className="field-error">{errors.slot}</p>}
              </>
            )}
            <label className="check">
              <input type="checkbox" checked={afterClass} onChange={(e) => setAfterClass(e.target.checked)} />
              <span>I’m in a class at Pilates Circuit or Body Barre next door. Have it ready for when I come out.</span>
            </label>
          </section>

          <section className="panel">
            <h2>Your details</h2>
            <div className="field">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                aria-invalid={tried && !!errors.name}
                aria-describedby={tried && errors.name ? 'name-err' : undefined}
              />
              {tried && errors.name && (
                <p className="field-error" id="name-err">
                  {errors.name}
                </p>
              )}
            </div>
            <div className="field">
              <label htmlFor="phone">Phone</label>
              <input
                id="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                aria-invalid={tried && !!errors.phone}
                aria-describedby={tried && errors.phone ? 'phone-err' : undefined}
              />
              {tried && errors.phone && (
                <p className="field-error" id="phone-err">
                  {errors.phone}
                </p>
              )}
            </div>
            <div className="field">
              <label htmlFor="email">
                Email <span className="small">(optional, for a receipt)</span>
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-invalid={tried && !!errors.email}
              />
              {tried && errors.email && <p className="field-error">{errors.email}</p>}
            </div>
            <div className="field">
              <label htmlFor="note">Anything we should know?</label>
              <textarea
                id="note"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Allergies, no ice, extra ginger…"
              />
            </div>
          </section>
        </div>

        <aside className="panel summary">
          <h2>Your order</h2>
          <BasketLines />
          <p className="drawer-total">
            <span>To pay at the counter</span>
            <strong>{money(total)}</strong>
          </p>
          <button type="submit" className="button button-rasp button-full" style={{ marginTop: 16 }}>
            Place order{chosenSlot !== null && day ? ` for ${clock(chosenSlot)}` : ''}
          </button>
          <p className="demo-note">Demo site: placing an order shows a confirmation. Nothing is sent or charged.</p>
        </aside>
      </form>
    </div>
  )
}
