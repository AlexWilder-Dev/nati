import { useId } from 'react'
import type { Art } from '../data/nati'
import { Mark } from './Mark'

// Drawn packaging for the shop. Everything sits on a 200 × 240 board with a soft shadow,
// so a jar, a juice and a panettone line up on the same shelf. Labels follow the fascia:
// white capitals, wide tracking, and the pomegranate.

const PAPER = '#fbf7f4'
const INK = '#1e1c1a'
const SANS = "'Josefin Sans Variable', 'Josefin Sans', sans-serif"

function Shadow({ w = 120 }: { w?: number }) {
  return <ellipse cx="100" cy="226" rx={w / 2} ry="6" fill={INK} opacity="0.13" />
}

function Caps({ x = 100, y, text, colour, size = 9, spacing = 2, weight = 600, anchor = 'middle' }: {
  anchor?: 'middle' | 'start'
  x?: number
  y: number
  text?: string
  colour: string
  size?: number
  spacing?: number
  weight?: number
}) {
  if (!text) return null
  return (
    <text x={x} y={y} textAnchor={anchor} fontFamily={SANS} fontWeight={weight} fontSize={size} fill={colour} letterSpacing={spacing}>
      {text.toUpperCase()}
    </text>
  )
}

function Jar({ art }: { art: Art }) {
  return (
    <g>
      <Shadow w={128} />
      <rect x="58" y="36" width="84" height="22" rx="4" fill={art.lid ?? INK} />
      <path d="M62 40 h76" stroke="#fff" strokeOpacity="0.25" strokeWidth="2" />
      <path d="M56 60 h88 q10 0 10 12 v134 q0 16 -16 16 h-76 q-16 0 -16 -16 v-134 q0 -12 10 -12z" fill={art.fill} />
      <path d="M56 60 h88 q10 0 10 12 v14 h-108 v-14 q0 -12 10 -12z" fill="#000" opacity="0.2" />
      <path d="M58 100 q-6 50 4 106" stroke="#fff" strokeOpacity="0.28" strokeWidth="6" fill="none" strokeLinecap="round" />
      <rect x="50" y="108" width="100" height="80" fill={art.label} />
      <Mark size={16} colour={art.fill} x={92} y={115} />
      <Caps y={152} text={art.word} colour={INK} size={12} spacing={2.4} weight={700} />
      <Caps y={166} text={art.sub} colour={INK} size={6.5} spacing={1.6} />
      <Caps y={180} text="Nati’s · Fulham" colour={art.fill} size={6} spacing={1.6} />
    </g>
  )
}

function Bottle({ art }: { art: Art }) {
  return (
    <g>
      <Shadow w={92} />
      <rect x="86" y="14" width="28" height="20" rx="3" fill={art.lid ?? INK} />
      <path
        d="M88 34 h24 v18 q0 8 10 18 q12 12 12 30 v108 q0 14 -14 14 h-40 q-14 0 -14 -14 v-108 q0 -18 12 -30 q10 -10 10 -18z"
        fill={art.fill}
      />
      <path d="M80 104 q-4 50 2 104" stroke="#fff" strokeOpacity="0.32" strokeWidth="5" fill="none" strokeLinecap="round" />
      <rect x="66" y="122" width="68" height="70" rx="2" fill={art.label} />
      <Mark size={14} colour={art.fill} x={93} y={128} />
      <Caps y={163} text={art.word} colour={INK} size={10} spacing={1.8} weight={700} />
      <Caps y={177} text={art.sub} colour={INK} size={6} spacing={1.6} />
    </g>
  )
}

function Cup({ art }: { art: Art }) {
  return (
    <g>
      <Shadow w={100} />
      <path d="M58 54 h84 l-4 14 h-76z" fill={art.lid ?? INK} />
      <rect x="54" y="46" width="92" height="10" rx="5" fill={art.lid ?? INK} />
      <path d="M62 68 h76 l-12 152 h-52z" fill="#c8a27a" />
      <path d="M62 68 h76 l-1.6 20 h-72.8z" fill="#000" opacity="0.08" />
      <path d="M67 112 h66 l-4.6 58 h-56.8z" fill={art.fill} />
      <g transform="translate(100 141)">
        <circle r="17" fill={PAPER} />
        <Caps x={0} y={6} text={art.word} colour={INK} size={16} spacing={0} weight={700} />
      </g>
      <g stroke={INK} strokeOpacity="0.28" strokeWidth="3" fill="none" strokeLinecap="round" className="steam">
        <path d="M86 36 q-6 -8 0 -16 q6 -8 0 -16" />
        <path d="M100 32 q-6 -8 0 -16 q6 -8 0 -16" />
        <path d="M114 36 q-6 -8 0 -16 q6 -8 0 -16" />
      </g>
    </g>
  )
}

function Shake({ art }: { art: Art }) {
  return (
    <g>
      <Shadow w={96} />
      <path d="M124 8 l-14 72" stroke={art.lid ?? INK} strokeWidth="7" strokeLinecap="round" />
      <path d="M60 76 q40 -40 80 0z" fill="#ffffff" opacity="0.6" stroke={INK} strokeOpacity="0.16" />
      <rect x="54" y="74" width="92" height="9" rx="4.5" fill="#ffffff" stroke={INK} strokeOpacity="0.16" />
      <path d="M60 84 h80 l-10 136 h-60z" fill="#ffffff" opacity="0.5" stroke={INK} strokeOpacity="0.16" />
      <path d="M62.5 98 h75 l-8.9 119 h-57.2z" fill={art.fill} />
      <path d="M62.5 98 q37.5 10 75 0 v6 q-37.5 10 -75 0z" fill="#fff" opacity="0.22" />
      <path d="M70 112 l6 96" stroke="#fff" strokeOpacity="0.3" strokeWidth="5" strokeLinecap="round" />
      <circle cx="100" cy="160" r="19" fill={art.label} />
      <Mark size={18} colour={art.lid ?? INK} x={91} y={150} />
    </g>
  )
}

function Tub({ art }: { art: Art }) {
  return (
    <g>
      <Shadow w={150} />
      <path d="M34 108 h132 l-10 104 q-1 8 -9 8 h-94 q-8 0 -9 -8z" fill="#f4efe8" stroke={INK} strokeOpacity="0.14" />
      {/* the food, seen through the lid */}
      <ellipse cx="100" cy="106" rx="66" ry="18" fill={art.fill} />
      <g opacity="0.95">
        {[
          [70, 102, '#3f6d2a'], [88, 110, '#e9b23b'], [104, 100, '#7cae4b'], [122, 108, '#ef7a1a'],
          [138, 102, '#3f6d2a'], [80, 96, '#f2d27a'], [114, 113, '#e9b23b'], [96, 104, '#b8173a'],
          [130, 96, '#f2d27a'], [60, 108, '#7cae4b'], [146, 110, '#7cae4b'],
        ].map(([x, y, c], i) => (
          <circle key={i} cx={x as number} cy={y as number} r={i % 3 ? 4 : 5.5} fill={c as string} />
        ))}
      </g>
      <path d="M30 92 q70 -30 140 0 v10 q-70 -24 -140 0z" fill="#fff" opacity="0.55" stroke={INK} strokeOpacity="0.12" />
      <rect x="62" y="146" width="76" height="44" rx="3" fill={art.lid ?? INK} />
      <Caps y={166} text={art.word} colour={PAPER} size={9} spacing={2} weight={700} />
      <Caps y={180} text="Nati’s" colour={PAPER} size={6.5} spacing={2} />
    </g>
  )
}

function Shot({ art }: { art: Art }) {
  return (
    <g>
      <Shadow w={80} />
      <rect x="80" y="104" width="40" height="14" rx="3" fill={art.lid ?? INK} />
      <path d="M78 118 h44 l-4 98 q-1 6 -7 6 h-22 q-6 0 -7 -6z" fill="#fff" opacity="0.6" stroke={INK} strokeOpacity="0.16" />
      <path d="M80.5 134 h39 l-3.3 80 h-32.4z" fill={art.fill} />
      <path d="M86 140 l2 66" stroke="#fff" strokeOpacity="0.35" strokeWidth="4" strokeLinecap="round" />
      {/* a knob of ginger */}
      <g transform="translate(124 196) rotate(-12)" fill="#d9b673" stroke="#a9803f" strokeWidth="1.5">
        <path d="M0 10 q-4 -14 8 -16 q6 -10 16 -4 q12 -6 16 6 q8 6 0 14 q-8 6 -20 4 q-12 4 -20 -4z" />
      </g>
    </g>
  )
}

function Bag({ art }: { art: Art }) {
  return (
    <g>
      <Shadow w={128} />
      <path d="M52 34 h96 l4 184 q0 6 -6 6 h-92 q-6 0 -6 -6z" fill={art.fill} />
      <path d="M52 34 h96 v12 h-96z" fill="#000" opacity="0.14" />
      <path d="M52 54 h96" stroke="#fff" strokeOpacity="0.12" strokeDasharray="3 3" />
      <circle cx="100" cy="98" r="6" fill="#000" opacity="0.18" />
      <rect x="62" y="116" width="76" height="70" rx="3" fill={art.label} />
      <Caps y={146} text={art.word} colour={art.ink ?? INK} size={8.5} spacing={1} weight={700} />
      <Caps y={160} text={art.sub} colour={art.ink ?? INK} size={5.5} spacing={1} />
      <path d="M86 172 h28" stroke={art.ink ?? INK} strokeOpacity="0.4" />
    </g>
  )
}

function Panettone({ art }: { art: Art }) {
  // A tall striped carton with a domed top, like the Tre Marie boxes on the crate by the window.
  const stripes = [0, 1, 2, 3, 4, 5, 6]
  const clip = `pan-${useId().replace(/:/g, '')}`
  return (
    <g>
      <Shadow w={140} />
      <defs>
        <clipPath id={clip}>
          <path d="M44 74 h112 l-6 146 h-100z" />
        </clipPath>
      </defs>
      <path d="M44 74 l56 -44 l56 44z" fill={art.lid ?? '#c4361f'} />
      <path d="M58 74 l42 -32 l42 32z" fill={PAPER} opacity="0.9" />
      <g clipPath={`url(#${clip})`}>
        <rect x="40" y="70" width="120" height="160" fill={PAPER} />
        {stripes.map((i) => (
          <rect key={i} x={44 + i * 17} y="70" width="8.5" height="160" fill={art.fill} />
        ))}
      </g>
      <path d="M44 74 h112 l-6 146 h-100z" fill="none" stroke={INK} strokeOpacity="0.12" />
      <path d="M64 122 q36 -34 72 0 v48 h-72z" fill={PAPER} stroke={art.lid ?? '#c4361f'} strokeWidth="2" />
      <Caps y={150} text={art.word} colour={art.lid ?? '#c4361f'} size={7.4} spacing={0.8} weight={700} />
      <Caps y={162} text="Milanese" colour={INK} size={6} spacing={1.6} />
    </g>
  )
}

function Box({ art }: { art: Art }) {
  return (
    <g>
      <Shadow w={150} />
      <path d="M40 70 l60 -26 l60 26 l-60 26z" fill={art.lid ?? INK} />
      <path d="M40 70 l60 26 v126 l-60 -24z" fill={art.fill} />
      <path d="M160 70 l-60 26 v126 l60 -24z" fill={art.fill} />
      <path d="M160 70 l-60 26 v126 l60 -24z" fill="#000" opacity="0.18" />
      {/* ribbon */}
      <path d="M70 57 l60 26" stroke={PAPER} strokeWidth="6" opacity="0.9" />
      <path d="M70 83 v126" stroke={PAPER} strokeWidth="6" opacity="0.9" />
      <path d="M130 83 v126" stroke={PAPER} strokeWidth="6" opacity="0.6" />
      <g transform="translate(100 64)">
        <path d="M0 0 q-16 -14 -20 -2 q4 8 20 2 q16 6 20 -2 q-4 -12 -20 2z" fill={PAPER} />
      </g>
      <g transform="translate(130 150) skewY(-23)">
        <Mark size={18} colour={PAPER} x={-9} y={-30} />
        <Caps x={0} y={6} text={art.word} colour={PAPER} size={8} spacing={1.6} weight={700} />
      </g>
    </g>
  )
}

function Card({ art }: { art: Art }) {
  return (
    <g>
      <Shadow w={150} />
      <g transform="rotate(-7 100 130)">
        <rect x="26" y="70" width="148" height="94" rx="8" fill={art.fill} />
        <Mark size={44} colour={art.ink ?? PAPER} x={118} y={90} />
        <Caps anchor="start" x={40} y={104} text="Nati’s" colour={art.ink ?? PAPER} size={16} spacing={2.4} weight={700} />
        <Caps anchor="start" x={40} y={120} text="Whole Foods" colour={art.ink ?? PAPER} size={7} spacing={2} />
        <Caps anchor="start" x={40} y={148} text="Gift card" colour={art.ink ?? PAPER} size={7} spacing={2} />
      </g>
    </g>
  )
}

export default function ProductArt({ art, className, title }: { art: Art; className?: string; title?: string }) {
  const Shape = {
    jar: Jar,
    bottle: Bottle,
    cup: Cup,
    shake: Shake,
    tub: Tub,
    shot: Shot,
    bag: Bag,
    box: Box,
    card: Card,
    panettone: Panettone,
  }[art.kind]
  return (
    <svg className={className} viewBox="0 0 200 240" role={title ? 'img' : undefined} aria-hidden={title ? undefined : true}>
      {title && <title>{title}</title>}
      <Shape art={art} />
    </svg>
  )
}
