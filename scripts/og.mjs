// One-off: public/og.jpg (1200x630) for link previews. Nati at the chalkboard on the left,
// the fascia on the right: raspberry, the pomegranate, and the three lines from the sign.
import sharp from 'sharp'
import { execSync } from 'node:child_process'
import { mkdir, stat, writeFile } from 'node:fs/promises'
import { homedir } from 'node:os'
import { markSvg } from './mark-svg.mjs'

// librsvg (inside sharp) needs Josefin Sans as a system font. Fetch it once from Google Fonts.
const fontDir = `${homedir()}/.local/share/fonts`
const fontFile = `${fontDir}/JosefinSans-wght.ttf`
try {
  await stat(fontFile)
} catch {
  await mkdir(fontDir, { recursive: true })
  const res = await fetch('https://github.com/google/fonts/raw/main/ofl/josefinsans/JosefinSans%5Bwght%5D.ttf')
  if (!res.ok) throw new Error(`Couldn't download Josefin Sans (${res.status})`)
  await writeFile(fontFile, Buffer.from(await res.arrayBuffer()))
  try {
    execSync('fc-cache -f', { stdio: 'ignore' })
  } catch {
    /* fontconfig picks it up on next run */
  }
}

const W = 1200
const H = 630
const photoW = 640

const photo = await sharp('research/photos/nati-portrait-chalkboard.jpg')
  .extract({ left: 200, top: 0, width: 800, height: 787 })
  .resize(photoW, H, { fit: 'cover', position: 'centre' })
  .toBuffer()

const font = "Josefin Sans, Futura, 'Avenir Next', 'DejaVu Sans', sans-serif"
const panel = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <rect x="${photoW}" y="0" width="${W - photoW}" height="${H}" fill="#b5455a"/>
  ${markSvg({ x: photoW + 70, y: 84, size: 78, colour: '#fff' })}
  <line x1="${photoW + 176}" y1="92" x2="${photoW + 176}" y2="168" stroke="#fff" stroke-opacity="0.6" stroke-width="2" stroke-dasharray="2 5"/>
  <text x="${photoW + 200}" y="122" font-family="${font}" font-size="26" font-weight="700" letter-spacing="6" fill="#fff">NATI’S</text>
  <text x="${photoW + 200}" y="156" font-family="${font}" font-size="17" letter-spacing="5" fill="#fff">WHOLE FOODS</text>
  <g font-family="${font}" font-weight="700" font-size="44" letter-spacing="5" fill="#fff">
    <text x="${photoW + 70}" y="292">COFFEE</text>
    <text x="${photoW + 70}" y="350">PRESSED JUICES</text>
    <text x="${photoW + 70}" y="408">PROTEIN SHAKES</text>
  </g>
  <text x="${photoW + 70}" y="530" font-family="${font}" font-size="20" letter-spacing="3" fill="#fff" fill-opacity="0.9">2 FULHAM HIGH STREET, SW6</text>
  <rect x="0" y="${H - 10}" width="${W}" height="10" fill="#d4b37c"/>
</svg>`

await sharp({ create: { width: W, height: H, channels: 3, background: '#b5455a' } })
  .composite([
    { input: photo, left: 0, top: 0 },
    { input: Buffer.from(panel), left: 0, top: 0 },
  ])
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile('public/og.jpg')

const meta = await sharp('public/og.jpg').metadata()
const { size } = await stat('public/og.jpg')
console.log(`og.jpg ${meta.width}x${meta.height} ${meta.format} ${Math.round(size / 1024)}KB`)
