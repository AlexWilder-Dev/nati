import { week, type Day } from '../data/nati'

export type Moment = { day: number; minutes: number } // day 0 = Sunday, London time

export function londonNow(date = new Date()): Moment {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/London',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date)
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? ''
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'))
  return { day, minutes: Number(get('hour')) * 60 + Number(get('minute')) }
}

export const hhmm = (m: number) =>
  `${String(Math.floor(m / 60) % 24).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`

/** 7.30am style, the way a café chalkboard writes it. */
export const clock = (m: number) => {
  const h = Math.floor(m / 60) % 24
  const min = m % 60
  const h12 = h % 12 === 0 ? 12 : h % 12
  return `${h12}${min ? `.${String(min).padStart(2, '0')}` : ''}${h < 12 ? 'am' : 'pm'}`
}

/** What the counter leads with: morning until 11.30, lunch until 3, then after-class shakes. */
export type Part = 'before' | 'breakfast' | 'lunch' | 'afternoon' | 'closed'

export type Status = {
  open: boolean
  part: Part
  headline: string
  detail: string
}

export const LUNCH_FROM = 11 * 60 + 30
export const AFTERNOON_FROM = 15 * 60

function nextOpen(from: number): Day {
  for (let i = 1; i <= 7; i++) {
    const d = week[(from + i) % 7]
    if (d.open) return d
  }
  return week[1]
}

function backLine(dayIndex: number) {
  const next = nextOpen(dayIndex)
  const when = next === week[(dayIndex + 1) % 7] ? 'tomorrow' : next.name
  return `Back ${when} at ${clock(next.open!.from)}.`
}

export function partAt(minutes: number): Exclude<Part, 'before' | 'closed'> {
  if (minutes < LUNCH_FROM) return 'breakfast'
  if (minutes < AFTERNOON_FROM) return 'lunch'
  return 'afternoon'
}

export function statusAt({ day, minutes }: Moment): Status {
  const today = week[day]
  if (!today.open) {
    return { open: false, part: 'closed', headline: 'Closed today', detail: backLine(day) }
  }
  const { from, to } = today.open
  if (minutes < from) {
    return {
      open: false,
      part: 'before',
      headline: `Open at ${clock(from)}`,
      detail: 'The juicer goes on first thing.',
    }
  }
  if (minutes >= to) {
    return { open: false, part: 'closed', headline: 'Closed for today', detail: backLine(day) }
  }
  const part = partAt(minutes)
  const left = to - minutes
  const detail =
    left <= 45
      ? `Last orders soon: we close at ${clock(to)}.`
      : part === 'breakfast'
        ? `Coffee’s on and brunch is all day. Open until ${clock(to)}.`
        : part === 'lunch'
          ? `Lunch boxes are ready. Open until ${clock(to)}.`
          : `Juices, shakes and coffee until ${clock(to)}.`
  return { open: true, part, headline: 'Open now', detail }
}

/** Collection slots: every 15 minutes, from 20 minutes ahead until 15 minutes before close. */
export type SlotDay = { key: string; label: string; dayIndex: number; slots: number[] }

export function collectionDays(now: Moment, howMany = 4): SlotDay[] {
  const out: SlotDay[] = []
  for (let i = 0; i < 8 && out.length < howMany; i++) {
    const dayIndex = (now.day + i) % 7
    const d = week[dayIndex]
    if (!d.open) continue
    const earliest = i === 0 ? Math.ceil((now.minutes + 20) / 15) * 15 : d.open.from
    const slots: number[] = []
    for (let m = Math.max(earliest, d.open.from); m <= d.open.to - 15; m += 15) slots.push(m)
    if (!slots.length) continue
    const label = i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : d.name
    out.push({ key: `${i}`, label, dayIndex, slots })
  }
  return out
}
