import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const distDir = path.join(rootDir, 'docs', '.vitepress', 'dist')

export const PILLAR_TARGETS = [
  { url: '/nodes/', file: 'nodes/index.html', priority: 'S', minHan: 10000, exempt: false },
  { url: '/recommend/', file: 'recommend/index.html', priority: 'S', minHan: 10000, exempt: false },
  { url: '/routes/', file: 'routes/index.html', priority: 'S', minHan: 10000, exempt: false },
  { url: '/regions/', file: 'regions/index.html', priority: 'A', minHan: 10000, exempt: false },
  { url: '/brands/', file: 'brands/index.html', priority: 'A', minHan: 10000, exempt: false },
  { url: '/performance/', file: 'performance/index.html', priority: 'A', minHan: 10000, exempt: false },
  { url: '/clients/', file: 'clients/index.html', priority: 'A', minHan: 10000, exempt: false },
  { url: '/tutorials/', file: 'tutorials/index.html', priority: 'B', minHan: 10000, exempt: false },
  { url: '/troubleshooting/', file: 'troubleshooting/index.html', priority: 'B', minHan: 10000, exempt: false },
  { url: '/protocols/', file: 'protocols/index.html', priority: 'B', minHan: 10000, exempt: false },
  { url: '/streaming/', file: 'streaming/index.html', priority: 'A', minHan: 10000, exempt: false },
  { url: '/reviews/', file: 'reviews/index.html', priority: 'A', minHan: 10000, exempt: false },
  { url: '/tools/', file: 'tools/index.html', priority: 'C', minHan: 0, exempt: true, reason: '纯交互工具工作台目录（第07.1节豁免）' },
  { url: '/about/', file: 'about/index.html', priority: 'C', minHan: 0, exempt: true, reason: '站务与披露说明页（第07.1节豁免）' },
]

function extractMainContent(html) {
  // 优先提取明确标记的 data-pillar-body 区域（若存在），否则提取 VitePress 正文区 .vp-doc
  const pillarMatch = html.match(/<div[^>]*data-pillar-body[^>]*>([\s\S]*?)<span[^>]*data-pillar-end[^>]*><\/span>/i)
  let raw = ''
  let mode = 'vp-doc-fallback'
  if (pillarMatch) {
    raw = pillarMatch[1]
    mode = 'data-pillar-body'
  } else {
    const vpDocMatch = html.match(/<div class="vp-doc[^"]*"[^>]*>([\s\S]*?)<\/main>/i)
    raw = vpDocMatch ? vpDocMatch[1] : html
  }

  // 排除非有效正文区域：script, style, svg, table(原始数据单元格), pre, code, button, nav, custom components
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

  // 段落去重（防止重复段落计入有效正文）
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
  return {
    mode,
    hanCount: hanMatches.length,
    duplicateLines,
  }
}

const results = []
for (const t of PILLAR_TARGETS) {
  const fullPath = path.join(distDir, t.file)
  if (!fs.existsSync(fullPath)) {
    results.push({ ...t, exists: false, hanCount: 0, pass: false })
    continue
  }
  const html = fs.readFileSync(fullPath, 'utf8')
  const stats = extractMainContent(html)
  const pass = t.exempt ? true : stats.hanCount >= t.minHan
  results.push({
    url: t.url,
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

console.log(JSON.stringify(results, null, 2))
if (process.argv.includes('--strict')) {
  const failed = results.filter((r) => !r.pass)
  if (failed.length > 0) {
    console.error(`Failed ${failed.length} pillar page(s) below 10,000 Han characters.`)
    process.exit(1)
  }
}
