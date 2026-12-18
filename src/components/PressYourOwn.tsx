import { useMemo, useState } from 'react'
import { crate, menu, JUICE_MAX, JUICE_PRICE } from '../data/nati'
import { useBasket, money } from '../lib/basket'
import JuiceGlass from './JuiceGlass'

const house = menu.find((s) => s.id === 'juices')!.items

const byName = (n: string) => crate.find((p) => p.name.toLowerCase() === n.trim().toLowerCase())

/** Nati's own combinations, as crate ids. "Chia seeds" isn't pressed, so it's left off the glass. */
const houseCombos = house.map((h) => ({
  name: h.name,
  ids: h.name
    .split(',')
    .map((n) => byName(n)?.id)
    .filter((x): x is string => !!x),
}))

const listName = (names: string[]) =>
  names.length <= 1 ? names.join('') : `${names.slice(0, -1).join(', ')} & ${names[names.length - 1]}`

export default function PressYourOwn({ showHouse = true }: { showHouse?: boolean }) {
  const [picks, setPicks] = useState<string[]>(['apple', 'carrot', 'ginger'])
  const [pressed, setPressed] = useState(true)
  const { add } = useBasket()

  const names = picks.map((id) => crate.find((p) => p.id === id)!.name)
  const match = useMemo(
    () =>
      houseCombos.find(
        (c) => c.ids.length === picks.length && c.ids.every((id) => picks.includes(id)),
      ),
    [picks],
  )

  const toggle = (id: string) => {
    setPressed(false)
    setPicks((p) => (p.includes(id) ? p.filter((x) => x !== id) : p.length >= JUICE_MAX ? p : [...p, id]))
  }

  const loadHouse = (c: (typeof houseCombos)[number]) => {
    setPicks(c.ids)
    setPressed(false)
    window.setTimeout(() => setPressed(true), 450)
  }

  const addToBasket = () => {
    if (match) {
      add({ key: `pressed-juice|${match.name}`, productId: 'pressed-juice', name: 'Pressed juice', unit: JUICE_PRICE, detail: match.name })
    } else {
      const sorted = [...picks].sort()
      add({
        key: `custom-juice|${sorted.join('+')}`,
        productId: 'custom-juice',
        name: 'Press your own',
        unit: JUICE_PRICE,
        detail: names.join(', '),
      })
    }
  }

  return (
    <div className="press-grid">
      <div className="press-glass">
        <JuiceGlass ids={picks} blended={pressed} />
        <p className="press-name" aria-live="polite">
          {picks.length ? (match ? 'One of Nati’s' : listName(names)) : 'Pick up to four'}
        </p>
        <p className="press-count">
          {match ? listName(names) : `${picks.length} of ${JUICE_MAX}`} · {money(JUICE_PRICE)}
        </p>
      </div>

      <div>
        <ul className="crate" aria-label="Fruit and veg on the counter">
          {crate.map((p) => {
            const on = picks.includes(p.id)
            return (
              <li key={p.id}>
                <button
                  type="button"
                  aria-pressed={on}
                  disabled={!on && picks.length >= JUICE_MAX}
                  onClick={() => toggle(p.id)}
                >
                  <span className="crate-dot" style={{ background: p.colour }} />
                  {p.name}
                </button>
              </li>
            )
          })}
        </ul>

        <div className="press-actions">
          <button
            className={`button ${pressed ? 'button-rasp' : ''}`}
            disabled={picks.length < 1}
            onClick={pressed ? addToBasket : () => setPressed(true)}
          >
            {pressed ? `Add to basket · ${money(JUICE_PRICE)}` : 'Press it'}
          </button>
          <p className="small">Pressed when you arrive. Collect from the counter.</p>
        </div>

        {showHouse && (
          <div className="house-juices">
            <h3>Or one of Nati’s</h3>
            <div className="chips">
              {houseCombos.map((c) => (
                <button key={c.name} className="chip" aria-pressed={match?.name === c.name} onClick={() => loadHouse(c)}>
                  {c.name}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
