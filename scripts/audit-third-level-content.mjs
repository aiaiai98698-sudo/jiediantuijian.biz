import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const distDir = path.join(rootDir, 'docs', '.vitepress', 'dist')

export const THIRD_LEVEL_TARGETS = [
  // Priority S: Primary Brand Review & Flagship Comparison
  { id: 'rev-guangsuyun', url: '/reviews/guangsuyun', file: 'reviews/guangsuyun.html', type: 'primary-brand-review', priority: 'S', minHan: 10000, exempt: false },
  { id: 'cmp-gsy-vs', url: '/reviews/guangsuyun-vs-competitors', file: 'reviews/guangsuyun-vs-competitors.html', type: 'brand-comparison', priority: 'S', minHan: 10000, exempt: false },

  // Priority A: Other Full-Evidence Brand Reviews
  { id: 'rev-xingdaomeng', url: '/reviews/xingdaomeng', file: 'reviews/xingdaomeng.html', type: 'brand-review', priority: 'A', minHan: 10000, exempt: false },
  { id: 'rev-twilight', url: '/reviews/twilight', file: 'reviews/twilight.html', type: 'brand-review', priority: 'A', minHan: 10000, exempt: false },
  { id: 'rev-flycat', url: '/reviews/flycat', file: 'reviews/flycat.html', type: 'brand-review', priority: 'A', minHan: 10000, exempt: false },
  { id: 'rev-weituyun', url: '/reviews/weituyun', file: 'reviews/weituyun.html', type: 'brand-review', priority: 'A', minHan: 10000, exempt: false },
  { id: 'rev-breezenet', url: '/reviews/breezenet', file: 'reviews/breezenet.html', type: 'brand-review', priority: 'A', minHan: 10000, exempt: false },

  // Exempt Conversion / Pricing Detail Page (Section 21)
  { id: 'conv-gsy-plans', url: '/pricing/guangsuyun-plans', file: 'pricing/guangsuyun-plans.html', type: 'conversion-detail', priority: 'S', minHan: 0, exempt: true, reason: '纯交易与套餐价格详情页（第21节按实际购买任务定篇幅，不重复评测）' },
]

function extractMainContent(html) {
  const bodyMatch = html.match(/<div[^>]*data-content-body[^>]*>([\s\S]*?)<span[^>]*data-content-end[^>]*><\/span>/i)
  let raw = ''
  let mode = 'vp-doc-fallback'
  if (bodyMatch) {
    raw = bodyMatch[1]
    mode = 'data-content-body'
  } else {
    const vpDocMatch = html.match(/<div class="vp-doc[^"]*"[^>]*>([\s\S]*?)<\/main>/i)
    raw = vpDocMatch ? vpDocMatch[1] : html
  }

  raw = raw
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
    .replace(/<table[\s\S]*?<\/table>/gi, ' ')
    .replace(/<pre[\s\S]*?<\/pre>/gi, ' ')
    .replace(/<code[\s\S]*?<\/code>/gi, ' ')
    .replace(/<button[\s\S]*?<\/button>/gi, ' ')
    .replace(/<nav[\s\S]*?<\/nav>/gi, ' ')
    .replace(/<h1[\s\S]*?<\/h1>/gi, ' ')
    .replace(/<section class="na-gsy-spotlight[\s\S]*?<\/section>/gi, ' ')
    .replace(/<div class="na-observatory-panel[\s\S]*?<\/div>\s*<\/div>/gi, ' ')
    .replace(/<[^>]+>/g, '\n')

  const seen = new Set()
  const uniqueLines = []
  let duplicateLines = 0
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim()
    if (!trimmed) continue
    const hanOnly = (trimmed.match(/\p{Script=Han}/gu) || []).join('')
    if (hanOnly.length >= 12) {
      if (seen.has(hanOnly)) {
        duplicateLines++
        continue
      }
      seen.add(hanOnly)
    }
    uniqueLines.push(trimmed)
  }

  const text = uniqueLines.join('\n')
  const hanMatches = text.match(/\p{Script=Han}/gu) || []
  return { mode, hanCount: hanMatches.length, duplicateLines }
}

const results = []
for (const t of THIRD_LEVEL_TARGETS) {
  const fullPath = path.join(distDir, t.file)
  if (!fs.existsSync(fullPath)) {
    results.push({ ...t, exists: false, hanCount: 0, deficit: t.minHan, duplicateLines: 0, pass: false })
    continue
  }
  const html = fs.readFileSync(fullPath, 'utf8')
  const stats = extractMainContent(html)
  const pass = t.exempt ? true : stats.hanCount >= t.minHan
  results.push({
    id: t.id,
    url: t.url,
    type: t.type,
    priority: t.priority,
    exempt: t.exempt,
    reason: t.reason || null,
    mode: stats.mode,
    hanCount: stats.hanCount,
    minHan: t.minHan,
    deficit: t.exempt ? 0 : Math.max(0, t.minHan - stats.hanCount),
    duplicateLines: stats.duplicateLines,
    pass,
  })
}

const passed = results.filter((r) => r.pass)
const summary = {
  generatedAt: new Date().toISOString(),
  totalTargets: results.length,
  passedCount: passed.length,
  pendingCount: results.length - passed.length,
  results,
}

fs.mkdirSync(path.join(rootDir, 'reports'), { recursive: true })
fs.writeFileSync(path.join(rootDir, 'reports', 'third-level-content-audit.json'), JSON.stringify(summary, null, 2))

const csvLines = ['id,url,type,priority,exempt,hanCount,minHan,deficit,duplicateLines,pass']
for (const r of results) {
  csvLines.push(`${r.id},${r.url},${r.type},${r.priority},${r.exempt},${r.hanCount},${r.minHan},${r.deficit},${r.duplicateLines},${r.pass}`)
}
fs.writeFileSync(path.join(rootDir, 'reports', 'third-level-content-length.csv'), csvLines.join('\n'))

console.table(results.map((r) => ({ id: r.id, url: r.url, priority: r.priority, exempt: r.exempt, hanCount: r.hanCount, deficit: r.deficit, pass: r.pass })))

if (process.argv.includes('--strict')) {
  const failed = results.filter((r) => !r.pass)
  if (failed.length > 0) {
    console.error(`Failed ${failed.length} third-level/review page(s) below threshold.`)
    process.exit(1)
  }
}
