import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { londonNow, statusAt, type Moment, type Status } from './clock'

type TimeState = { now: Moment; status: Status }

const TimeContext = createContext<TimeState | null>(null)

export function TimeProvider({ children }: { children: ReactNode }) {
  const [now, setNow] = useState<Moment>(() => londonNow())

  useEffect(() => {
    const id = window.setInterval(() => setNow(londonNow()), 20_000)
    return () => window.clearInterval(id)
  }, [])

  const status = useMemo(() => statusAt(now), [now])
  return <TimeContext.Provider value={{ now, status }}>{children}</TimeContext.Provider>
}

export function useTime() {
  const ctx = useContext(TimeContext)
  if (!ctx) throw new Error('useTime outside TimeProvider')
  return ctx
}
