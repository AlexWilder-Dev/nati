import { useId } from 'react'

// Nati's mark, redrawn from the fascia sign: a pomegranate in outline, with a crown,
// and a disc of seeds cut out of the middle. One colour, so it prints on a jar, a cup or a favicon.
// Rendered as a nested <svg>, so it works inside other SVG drawings and on its own in HTML.

const SEEDS: [number, number, number][] = [[17.22,21,0],[14.54,22.34,138],[16.22,18.48,95],[17.81,23.36,53],[12.69,20.41,10],[19.13,19.01,148],[14.95,24.89,105],[14.01,17.16,63],[20.32,22.58,20],[11.51,22.85,158],[18.17,16.37,115],[17.6,26.1,73],[11.18,18.21,30],[21.65,19.76,168],[12.55,25.9,125],[15.2,14.85,83],[20.89,25.12,40],[9.42,21.27,178],[20.8,16.23,135],[15.68,27.94,93],[11.44,15.53,50],[23.23,21.97,8],[9.88,25.26,145],[17.67,13.56,103],[19.87,27.75,60],[8.44,18.59,18]]

export const MARK_VIEWBOX = '0 0 32 36'

type Props = { size?: number; colour?: string; x?: number; y?: number; className?: string; title?: string }

export function Mark({ size = 32, colour = 'currentColor', x, y, className, title }: Props) {
  const mask = `seeds-${useId().replace(/:/g, '')}`
  return (
    <svg
      x={x}
      y={y}
      width={size}
      height={(size * 36) / 32}
      viewBox={MARK_VIEWBOX}
      className={className}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
    >
      {title && <title>{title}</title>}
      <defs>
        <mask id={mask}>
          <rect width="32" height="36" fill="#fff" />
          {SEEDS.map(([cx, cy, r], i) => (
            <ellipse key={i} cx={cx} cy={cy} rx="0.78" ry="1.15" transform={`rotate(${r} ${cx} ${cy})`} fill="#000" />
          ))}
        </mask>
      </defs>
      <path
        d="M12.4 8.6 11.6 3.2l2.7 2.3L16.3 1.4l1.8 4.1 2.8-2 -.9 5.3"
        fill="none"
        stroke={colour}
        strokeWidth="1.7"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <circle cx="16" cy="21" r="13" fill="none" stroke={colour} strokeWidth="1.8" />
      <circle cx="16" cy="21" r="9.8" fill={colour} mask={`url(#${mask})`} />
    </svg>
  )
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={`wordmark ${className ?? ''}`}>
      <Mark size={26} className="wordmark-mark" />
      <span className="wordmark-text">
        <span className="wordmark-name">Nati’s</span>
        <span className="wordmark-sub">Whole Foods</span>
      </span>
    </span>
  )
}
