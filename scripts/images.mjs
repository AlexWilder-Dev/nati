// One-off: resize the photos picked in scripts/photo-list.json from research/photos into web sizes in public/photos.
// Each photo gets an 800w and a 1600w JPEG (smaller originals are never enlarged).
import sharp from 'sharp'
import { readFile, mkdir, rm } from 'node:fs/promises'
import path from 'node:path'

const src = 'research/photos'
const out = 'public/photos'
const widths = [800, 1600]
const list = JSON.parse(await readFile('scripts/photo-list.json', 'utf8'))

await rm(out, { recursive: true, force: true })
await mkdir(out, { recursive: true })

for (const { file, id, crop } of list) {
  let img = sharp(path.join(src, file)).rotate()
  if (crop) img = img.extract(crop)
  const buf = await img.toBuffer()
  for (const w of widths) {
    const info = await sharp(buf)
      .resize({ width: w, withoutEnlargement: true })
      .jpeg({ quality: 78, mozjpeg: true, progressive: true })
      .toFile(path.join(out, `${id}-${w}.jpg`))
    console.log(`${id}-${w}.jpg ${info.width}x${info.height} ${Math.round(info.size / 1024)}KB`)
  }
}
