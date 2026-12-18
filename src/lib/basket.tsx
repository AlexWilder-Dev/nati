import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

/** One line in the basket. `key` keeps a custom juice separate from another with different fruit. */
export type Line = {
  key: string
  productId: string
  name: string
  unit: number // pence
  qty: number
  detail?: string
}

type BasketState = {
  lines: Line[]
  count: number
  total: number
  open: boolean
  setOpen: (o: boolean) => void
  add: (line: Omit<Line, 'qty'>, qty?: number) => void
  setQty: (key: string, qty: number) => void
  clear: () => void
  lastAdded: Line | null
}

const STORE = 'natis-basket'
const BasketContext = createContext<BasketState | null>(null)

function read(): Line[] {
  try {
    const v = JSON.parse(localStorage.getItem(STORE) || '[]')
    return Array.isArray(v) ? v.filter((l) => l && typeof l.key === 'string' && l.qty > 0) : []
  } catch {
    return []
  }
}

export function BasketProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<Line[]>(read)
  const [open, setOpen] = useState(false)
  const [lastAdded, setLastAdded] = useState<Line | null>(null)

  useEffect(() => {
    try {
      localStorage.setItem(STORE, JSON.stringify(lines))
    } catch {
      /* storage unavailable */
    }
  }, [lines])

  const add = useCallback((line: Omit<Line, 'qty'>, qty = 1) => {
    setLines((ls) => {
      const found = ls.find((l) => l.key === line.key)
      if (found) return ls.map((l) => (l.key === line.key ? { ...l, qty: Math.min(l.qty + qty, 24) } : l))
      return [...ls, { ...line, qty }]
    })
    setLastAdded({ ...line, qty })
  }, [])

  const setQty = useCallback((key: string, qty: number) => {
    setLines((ls) =>
      qty <= 0 ? ls.filter((l) => l.key !== key) : ls.map((l) => (l.key === key ? { ...l, qty: Math.min(qty, 24) } : l)),
    )
  }, [])

  const clear = useCallback(() => setLines([]), [])

  useEffect(() => {
    if (!lastAdded) return
    const id = window.setTimeout(() => setLastAdded(null), 2600)
    return () => window.clearTimeout(id)
  }, [lastAdded])

  const value = useMemo<BasketState>(
    () => ({
      lines,
      count: lines.reduce((n, l) => n + l.qty, 0),
      total: lines.reduce((n, l) => n + l.qty * l.unit, 0),
      open,
      setOpen,
      add,
      setQty,
      clear,
      lastAdded,
    }),
    [lines, open, add, setQty, clear, lastAdded],
  )
  return <BasketContext.Provider value={value}>{children}</BasketContext.Provider>
}

export function useBasket() {
  const ctx = useContext(BasketContext)
  if (!ctx) throw new Error('useBasket outside BasketProvider')
  return ctx
}

export const money = (pence: number) =>
  `£${(pence / 100).toFixed(pence % 100 === 0 ? 0 : 2)}`
