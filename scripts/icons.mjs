// One-off: favicon and apple-touch-icon, the pomegranate from the fascia in white on raspberry.
import sharp from 'sharp'
import { writeFile } from 'node:fs/promises'
import { markSvg } from './mark-svg.mjs'

const rasp = '#b5455a'

const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="${rasp}"/>${markSvg({ x: 14, y: 9, size: 36, colour: '#fff' })}</svg>`
await writeFile('public/favicon.svg', favicon)
await sharp(Buffer.from(favicon), { density: 300 }).resize(32, 32).png().toFile('public/favicon-32.png')

const touch = `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180"><rect width="180" height="180" fill="${rasp}"/>${markSvg({ x: 50, y: 34, size: 80, colour: '#fff' })}</svg>`
await sharp(Buffer.from(touch), { density: 300 }).resize(180, 180).png().toFile('public/apple-touch-icon.png')
console.log('icons written')
