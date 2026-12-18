// The pomegranate mark as plain SVG markup, for the favicon, icons and og.jpg.
// Same drawing as src/components/Mark.tsx.
const SEEDS = [[17.22,21,0],[14.54,22.34,138],[16.22,18.48,95],[17.81,23.36,53],[12.69,20.41,10],[19.13,19.01,148],[14.95,24.89,105],[14.01,17.16,63],[20.32,22.58,20],[11.51,22.85,158],[18.17,16.37,115],[17.6,26.1,73],[11.18,18.21,30],[21.65,19.76,168],[12.55,25.9,125],[15.2,14.85,83],[20.89,25.12,40],[9.42,21.27,178],[20.8,16.23,135],[15.68,27.94,93],[11.44,15.53,50],[23.23,21.97,8],[9.88,25.26,145],[17.67,13.56,103],[19.87,27.75,60],[8.44,18.59,18]]

export function markSvg({ x = 0, y = 0, size = 32, colour = '#fff', id = 'm' }) {
  const h = (size * 36) / 32
  const seeds = SEEDS.map(
    ([cx, cy, r]) => `<ellipse cx="${cx}" cy="${cy}" rx="0.78" ry="1.15" transform="rotate(${r} ${cx} ${cy})" fill="#000"/>`,
  ).join('')
  return `<svg x="${x}" y="${y}" width="${size}" height="${h}" viewBox="0 0 32 36">
  <defs><mask id="${id}"><rect width="32" height="36" fill="#fff"/>${seeds}</mask></defs>
  <path d="M12.4 8.6 11.6 3.2l2.7 2.3L16.3 1.4l1.8 4.1 2.8-2 -.9 5.3" fill="none" stroke="${colour}" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
  <circle cx="16" cy="21" r="13" fill="none" stroke="${colour}" stroke-width="1.8"/>
  <circle cx="16" cy="21" r="9.8" fill="${colour}" mask="url(#${id})"/>
</svg>`
}
