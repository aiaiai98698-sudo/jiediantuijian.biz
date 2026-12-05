import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '../..')
const distDir = path.join(rootDir, 'docs', '.vitepress', 'dist')

function walkHtml(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      if (entry.name === 'assets' || entry.name === 'pagefind' || entry.name === 'images') continue
      walkHtml(full, out)
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      out.push(full)
    }
  }
  return out
}

const files = walkHtml(distDir)
const titles = new Map()
const descriptions = new Map()
const errors = []
const warnings = []
let affiliateLinksChecked = 0
let internalLinksChecked = 0
let imagesChecked = 0

function resolveTarget(href, currentFile) {
  let clean = href.split('#')[0].split('?')[0]
  if (!clean) return true
  if (clean.startsWith('/')) {
    const rel = clean.slice(1)
    if (!rel) return fs.existsSync(path.join(distDir, 'index.html'))
    const candidates = [
      path.join(distDir, rel),
      path.join(distDir, `${rel}.html`),
      path.join(distDir, rel, 'index.html'),
    ]
    return candidates.some((c) => fs.existsSync(c))
  }
  const base = path.dirname(currentFile)
  const candidates = [
    path.join(base, clean),
    path.join(base, `${clean}.html`),
    path.join(base, clean, 'index.html'),
  ]
  return candidates.some((c) => fs.existsSync(c))
}

for (const file of files) {
  const rel = path.relative(distDir, file).replace(/\\/g, '/')
  const html = fs.readFileSync(file, 'utf8')
  const is404 = rel === '404.html'

  // 1. Title 唯一检查
  const titleMatch = html.match(/<title>([^<]+)<\/title>/i)
  if (!titleMatch) {
    errors.push(`Missing <title> in ${rel}`)
  } else if (!is404) {
    const t = titleMatch[1].trim()
    if (titles.has(t)) {
      warnings.push(`Duplicate title "${t}" in ${rel} and ${titles.get(t)}`)
    } else {
      titles.set(t, rel)
    }
  }

  // 2. Description 检查
  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i)
  if (!descMatch || !descMatch[1].trim()) {
    errors.push(`Missing meta description in ${rel}`)
  } else if (!is404) {
    const d = descMatch[1].trim()
    if (descriptions.has(d)) {
      warnings.push(`Duplicate description in ${rel} and ${descriptions.get(d)}`)
    } else {
      descriptions.set(d, rel)
    }
  }

  // 3. Canonical 检查
  const canonMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i)
  if (!canonMatch || !canonMatch[1].startsWith('https://jiediantuijian.biz')) {
    errors.push(`Missing or non-production canonical in ${rel}`)
  }

  // 4. H1 检查
  const h1Matches = html.match(/<h1[\s>]/gi) || []
  if (!is404 && h1Matches.length !== 1) {
    warnings.push(`Expected 1 <h1>, got ${h1Matches.length} in ${rel}`)
  }

  // 5. JSON-LD 语法校验
  const ldMatches = [...html.matchAll(/<script\s+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)]
  for (const m of ldMatches) {
    try {
      JSON.parse(m[1])
    } catch (e) {
      errors.push(`Invalid JSON-LD in ${rel}: ${e.message}`)
    }
  }

  // 6. 站内链接与图片检查 + 推广链接 rel 属性检查
  const hrefMatches = [...html.matchAll(/<a\s+[^>]*href="([^"]+)"[^>]*>/gi)]
  for (const m of hrefMatches) {
    const tag = m[0]
    const href = m[1]
    if (href.startsWith('http://') || href.startsWith('https://')) {
      if (/aff\.|gsyvipaff|xiaomingtg|xingdaomeng|civetnet|yuzoucloud|kuailicloud|ladderaff/.test(href)) {
        affiliateLinksChecked++
        if (!/rel="[^"]*nofollow[^"]*sponsored[^"]*noopener/.test(tag) && !/rel="[^"]*sponsored/.test(tag)) {
          errors.push(`Affiliate link missing sponsored rel in ${rel}: ${href}`)
        }
      }
      continue
    }
    if (href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('javascript:') || href.startsWith('#')) {
      continue
    }
    internalLinksChecked++
    if (!resolveTarget(href, file)) {
      errors.push(`Broken internal link "${href}" in ${rel}`)
    }
  }

  const imgMatches = [...html.matchAll(/<img\s+[^>]*src="([^"]+)"[^>]*>/gi)]
  for (const m of imgMatches) {
    const src = m[1]
    if (src.startsWith('http') || src.startsWith('data:')) continue
    imagesChecked++
    if (!resolveTarget(src, file)) {
      errors.push(`Missing image "${src}" in ${rel}`)
    }
  }
}

const report = {
  htmlPagesCount: files.length,
  uniqueTitlesCount: titles.size,
  uniqueDescriptionsCount: descriptions.size,
  internalLinksChecked,
  imagesChecked,
  affiliateLinksChecked,
  sitemapExists: fs.existsSync(path.join(distDir, 'sitemap.xml')),
  robotsExists: fs.existsSync(path.join(distDir, 'robots.txt')),
  htaccessExists: fs.existsSync(path.join(distDir, '.htaccess')),
  pagefindExists: fs.existsSync(path.join(distDir, 'pagefind', 'pagefind.js')),
  errors,
  warningsCount: warnings.length,
  warningsSample: warnings.slice(0, 10),
}

console.log(JSON.stringify(report, null, 2))
if (errors.length > 0) {
  process.exit(1)
}
