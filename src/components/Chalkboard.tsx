import { useState } from 'react'
import { Link } from 'react-router-dom'
import { boards, menu } from '../data/nati'
import { money } from '../lib/basket'
import { useTime } from '../lib/time'

type Key = keyof typeof boards

export function boardFor(part: string): Key {
  if (part === 'lunch') return 'lunch'
  if (part === 'afternoon') return 'afternoon'
  return 'morning'
}

// The chalkboard behind the counter, leading with what suits the time of day.
export default function Chalkboard() {
  const { status } = useTime()
  const now = boardFor(status.part)
  const [pick, setPick] = useState<Key | null>(null)
  const key = pick ?? now
  const board = boards[key]
  const sections = board.sections.map((id) => menu.find((s) => s.id === id)!)

  return (
    <div className="board">
      <div className="board-tabs" role="tablist" aria-label="Time of day">
        {(Object.keys(boards) as Key[]).map((k) => (
          <button key={k} role="tab" aria-selected={k === key} onClick={() => setPick(k)}>
            {boards[k].label}
            <span className="board-when">{k === now ? 'now' : boards[k].when}</span>
          </button>
        ))}
      </div>
      <div className="board-cols" role="tabpanel">
        {sections.map((s) => (
          <div key={s.id}>
            <h3>{s.board}</h3>
            <ul>
              {s.items.slice(0, 6).map((item) => (
                <li key={item.name}>
                  <span className="board-item">{item.name}</span>
                  {item.price !== undefined && <span className="board-price">{money(item.price)}</span>}
                  {item.desc && <span className="board-desc">{item.desc}</span>}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="board-foot">
        <span className="board-chalk">Brunch is served all day.</span>
        <Link className="link-arrow" to="/menu">
          The whole menu
        </Link>
      </div>
    </div>
  )
}
