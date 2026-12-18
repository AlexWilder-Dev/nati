import { crate } from '../data/nati'
import { mix } from '../lib/colour'

type Props = { ids: string[]; blended?: boolean; small?: boolean; className?: string }

const find = (key: string) => crate.find((p) => p.id === key || p.name.toLowerCase() === key.toLowerCase())

// A tall juice glass. Unblended, each pick sits in its own layer; blended, it's one colour.
export default function JuiceGlass({ ids, blended = true, small = false, className }: Props) {
  const picks = ids.map(find).filter((p): p is NonNullable<typeof p> => !!p)
  const colour = mix(picks)
  const top = 46
  const bottom = 226
  const fill = picks.length ? (bottom - top) * Math.min(1, 0.34 + picks.length * 0.165) : 0
  const band = picks.length ? fill / picks.length : 0
  const clip = `glass-${small ? 's' : 'l'}-${ids.join('-') || 'empty'}`
  return (
    <svg viewBox="0 0 160 240" className={`juice-glass ${className ?? ''}`} aria-hidden="true">
      <defs>
        <clipPath id={clip}>
          <path d="M28 40 h104 l-12 186 q-1 8 -9 8 h-62 q-8 0 -9 -8z" />
        </clipPath>
      </defs>
      <ellipse cx="80" cy="234" rx="50" ry="5" fill="#1e2a1e" opacity="0.12" />
      <g clipPath={`url(#${clip})`}>
        {blended || picks.length < 2 ? (
          <rect className="juice-fill" x="0" width="160" y={bottom - fill} height={fill + 20} fill={colour} />
        ) : (
          picks.map((p, i) => (
            <rect
              key={`${p.id}-${i}`}
              className="juice-fill"
              x="0"
              width="160"
              y={bottom - band * (i + 1)}
              height={band + 0.5}
              fill={p.colour}
            />
          ))
        )}
        {picks.length > 0 && (
          <path
            className="juice-fill"
            d={`M0 ${bottom - fill} q40 -6 80 0 t80 0 v6 h-160z`}
            fill="#fff"
            opacity="0.25"
            style={{ transform: `translateY(0)` }}
          />
        )}
        <rect x="36" y="56" width="7" height="150" rx="3.5" fill="#fff" opacity="0.28" />
      </g>
      <path
        d="M28 40 h104 l-12 186 q-1 8 -9 8 h-62 q-8 0 -9 -8z"
        fill="none"
        stroke="#1e2a1e"
        strokeOpacity="0.55"
        strokeWidth={small ? 4 : 2.5}
      />
      {!small && picks.length > 0 && (
        <path d="M104 4 l-18 150" stroke="#1e2a1e" strokeWidth="6" strokeLinecap="round" opacity="0.9" />
      )}
    </svg>
  )
}
