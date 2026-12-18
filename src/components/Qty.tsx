type Props = { value: number; onChange: (n: number) => void; label: string; allowZero?: boolean; max?: number }

export default function Qty({ value, onChange, label, allowZero = false, max = 24 }: Props) {
  const min = allowZero ? 0 : 1
  return (
    <div className="qty" role="group" aria-label={`Quantity of ${label}`}>
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label={value === 1 && allowZero ? `Remove ${label}` : `One fewer ${label}`}
      >
        {value === 1 && allowZero ? '×' : '−'}
      </button>
      <span aria-live="polite">{value}</span>
      <button type="button" onClick={() => onChange(Math.min(max, value + 1))} disabled={value >= max} aria-label={`One more ${label}`}>
        +
      </button>
    </div>
  )
}
