import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '../..')
const publicDir = path.join(rootDir, 'docs', 'public')
const testsDir = path.join(publicDir, 'images', 'tests')

function walkImages(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) walkImages(full, out)
    else if (/\.(png|jpe?g)$/i.test(entry.name)) out.push(full)
  }
  return out
}

const sourceImages = walkImages(testsDir)
let totalOldBytes = 0
let totalNewBytes = 0
const results = {}

for (const src of sourceImages) {
  const oldSize = fs.statSync(src).size
  totalOldBytes += oldSize
  const parsed = path.parse(src)
  const dest = path.join(parsed.dir, `${parsed.name}.webp`)

  await sharp(src)
    .webp({ quality: 86, effort: 5, smartSubsample: true })
    .toFile(dest)

  const newStat = fs.statSync(dest)
  if (!newStat.isFile() || newStat.size === 0) {
    throw new Error(`Failed to generate valid WebP for ${src}`)
  }
  const meta = await sharp(dest).metadata()
  totalNewBytes += newStat.size

  const relUrl = '/' + path.relative(publicDir, dest).split(path.sep).join('/')
  results[relUrl] = {
    width: meta.width,
    height: meta.height,
    oldKb: Math.round(oldSize / 1024),
    newKb: Math.round(newStat.size / 1024),
  }

  fs.unlinkSync(src)
}

// Generate 1200x630 Open Graph cover (docs/public/og-cover.png) with circular alpha-masked avatar
const avatarPath = path.join(publicDir, 'avatar.webp')
const circleMask = Buffer.from(
  `<svg width="240" height="240" xmlns="http://www.w3.org/2000/svg"><circle cx="120" cy="120" r="118" fill="#fff"/></svg>`
)
const avatarBuf = await sharp(avatarPath)
  .resize(240, 240)
  .ensureAlpha()
  .composite([{ input: circleMask, blend: 'dest-in' }])
  .png()
  .toBuffer()

const ogSvg = `
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0B192C"/>
      <stop offset="60%" stop-color="#102A43"/>
      <stop offset="100%" stop-color="#0D2235"/>
    </linearGradient>
    <linearGradient id="accentLine" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#39C5D8"/>
      <stop offset="100%" stop-color="#34B58A"/>
    </linearGradient>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M 48 0 L 0 0 0 48" fill="none" stroke="rgba(57, 197, 216, 0.08)" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#grid)"/>

  <!-- Decorative telemetry routes -->
  <path d="M 880 120 C 960 190, 1020 140, 1120 210" fill="none" stroke="rgba(57, 197, 216, 0.25)" stroke-width="2" stroke-dasharray="6 6"/>
  <path d="M 820 490 C 940 420, 1040 470, 1150 380" fill="none" stroke="rgba(52, 181, 138, 0.25)" stroke-width="2" stroke-dasharray="6 6"/>
  <circle cx="980" cy="315" r="145" fill="rgba(16, 42, 67, 0.72)" stroke="rgba(57, 197, 216, 0.38)" stroke-width="2"/>
  <circle cx="980" cy="315" r="165" fill="none" stroke="rgba(52, 181, 138, 0.16)" stroke-width="1.5"/>

  <!-- Eyebrow pill -->
  <rect x="84" y="108" width="380" height="38" rx="19" fill="rgba(57, 197, 216, 0.14)" stroke="rgba(57, 197, 216, 0.45)" stroke-width="1.2"/>
  <circle cx="110" cy="127" r="5" fill="#34B58A"/>
  <text x="128" y="133" font-family="Segoe UI, Arial, sans-serif" font-size="16" font-weight="700" letter-spacing="1.6" fill="#7DD3FC">MEASURED NETWORK OBSERVATORY</text>

  <!-- Main brand display -->
  <text x="84" y="232" font-family="Segoe UI, Arial, sans-serif" font-size="76" font-weight="800" letter-spacing="-1" fill="#FFFFFF">NODE ATLAS</text>
  <rect x="84" y="256" width="180" height="6" rx="3" fill="url(#accentLine)"/>

  <!-- Subtitle -->
  <text x="84" y="324" font-family="Segoe UI, Arial, sans-serif" font-size="28" font-weight="600" fill="#E2E8F0">jiediantuijian.biz</text>
  <text x="84" y="368" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="400" fill="#94A3B8">IEPL / IPLC Architecture · Multi-Carrier Speed Snapshots · Client Wiki</text>

  <!-- Telemetry stat chips -->
  <g transform="translate(84, 434)">
    <rect x="0" y="0" width="176" height="82" rx="12" fill="rgba(15, 31, 51, 0.88)" stroke="rgba(57, 197, 216, 0.3)"/>
    <text x="20" y="36" font-family="Segoe UI, Arial, sans-serif" font-size="28" font-weight="800" fill="#39C5D8">33</text>
    <text x="20" y="64" font-family="Segoe UI, Arial, sans-serif" font-size="14" font-weight="600" fill="#CBD5E1">BRAND DOSSIERS</text>

    <rect x="194" y="0" width="190" height="82" rx="12" fill="rgba(15, 31, 51, 0.88)" stroke="rgba(52, 181, 138, 0.3)"/>
    <text x="214" y="36" font-family="Segoe UI, Arial, sans-serif" font-size="28" font-weight="800" fill="#34B58A">24</text>
    <text x="214" y="64" font-family="Segoe UI, Arial, sans-serif" font-size="14" font-weight="600" fill="#CBD5E1">RAW SPEED SNAPSHOTS</text>

    <rect x="402" y="0" width="210" height="82" rx="12" fill="rgba(15, 31, 51, 0.88)" stroke="rgba(125, 211, 252, 0.3)"/>
    <text x="422" y="36" font-family="Segoe UI, Arial, sans-serif" font-size="28" font-weight="800" fill="#7DD3FC">140+</text>
    <text x="422" y="64" font-family="Segoe UI, Arial, sans-serif" font-size="14" font-weight="600" fill="#CBD5E1">VERIFIED GUIDES &amp; TOOLS</text>
  </g>
</svg>
`

const ogOutPath = path.join(publicDir, 'og-cover.png')
await sharp(Buffer.from(ogSvg))
  .composite([{ input: avatarBuf, top: 195, left: 860 }])
  .png({ compressionLevel: 9, palette: true })
  .toFile(ogOutPath)

const ogStat = fs.statSync(ogOutPath)
console.log(JSON.stringify({
  convertedCount: sourceImages.length,
  oldTotalMB: Number((totalOldBytes / 1024 / 1024).toFixed(2)),
  newTotalMB: Number((totalNewBytes / 1024 / 1024).toFixed(2)),
  reductionPct: Number(((1 - totalNewBytes / totalOldBytes) * 100).toFixed(1)),
  ogCoverKb: Math.round(ogStat.size / 1024),
  files: results,
}, null, 2))
