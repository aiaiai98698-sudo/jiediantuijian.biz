import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '../..')
const docsDir = path.join(rootDir, 'docs')
const distDir = path.join(docsDir, '.vitepress', 'dist')
const SITE_URL = 'https://jiediantuijian.biz'

function walkHtml(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      if (entry.name === 'assets' || entry.name === 'pagefind' || entry.name === 'images' || entry.name === 'logos') continue
      walkHtml(full, out)
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      out.push(full)
    }
  }
  return out
}

function resolveSourceMarkdown(relHtml) {
  const candidates = []
  if (relHtml === 'index.html') {
    candidates.push(path.join(docsDir, 'index.md'))
  } else if (relHtml.endsWith('/index.html')) {
    candidates.push(path.join(docsDir, relHtml.replace(/\/index\.html$/, '/index.md')))
  } else {
    candidates.push(path.join(docsDir, relHtml.replace(/\.html$/, '.md')))
    candidates.push(path.join(docsDir, relHtml.replace(/\.html$/, '/index.md')))
  }
  return candidates.find((p) => fs.existsSync(p)) || null
}

function extractAuthenticLastmod(relHtml) {
  const mdPath = resolveSourceMarkdown(relHtml)
  if (mdPath) {
    const raw = fs.readFileSync(mdPath, 'utf8')
    const fmMatch = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/)
    if (fmMatch) {
      const fm = fmMatch[1]
      for (const field of ['updatedAt', 'verifiedAt', 'publishedAt']) {
        const m = fm.match(new RegExp(`^${field}:\\s*["']?(\\d{4}-\\d{2}-\\d{2})`, 'm'))
        if (m) return m[1]
      }
    }
    return fs.statSync(mdPath).mtime.toISOString().slice(0, 10)
  }
  return fs.statSync(path.join(distDir, relHtml)).mtime.toISOString().slice(0, 10)
}

const htmlFiles = walkHtml(distDir)
const entries = new Map()
let skippedNoindex = 0
let skippedCanonicalMismatch = 0

for (const file of htmlFiles) {
  const rel = path.relative(distDir, file).replace(/\\/g, '/')
  if (rel === '404.html') continue

  const html = fs.readFileSync(file, 'utf8')
  const robotsMatch = html.match(/<meta\s+name="robots"\s+content="([^"]*)"/i)
  if (robotsMatch && /noindex/i.test(robotsMatch[1])) {
    skippedNoindex++
    continue
  }

  let urlPath = '/' + rel
  if (urlPath === '/index.html') {
    urlPath = '/'
  } else if (urlPath.endsWith('/index.html')) {
    urlPath = urlPath.slice(0, -'index.html'.length)
  } else if (urlPath.endsWith('.html')) {
    urlPath = urlPath.slice(0, -'.html'.length)
  }

  const expectedLoc = `${SITE_URL}${urlPath}`
  const canonMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i)
  if (!canonMatch || canonMatch[1].trim() !== expectedLoc) {
    skippedCanonicalMismatch++
    continue
  }

  entries.set(expectedLoc, extractAuthenticLastmod(rel))
}

const sorted = [...entries.entries()].sort((a, b) => a[0].localeCompare(b[0]))
const dateDist = {}
for (const [, lastmod] of sorted) {
  dateDist[lastmod] = (dateDist[lastmod] || 0) + 1
}

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sorted
  .map(
    ([loc, lastmod]) => `  <url>
    <loc>${loc}</loc>
    <lastmod>${lastmod}</lastmod>
  </url>`,
  )
  .join('\n')}
</urlset>
`

fs.writeFileSync(path.join(distDir, 'sitemap.xml'), xml, 'utf8')
console.log(
  JSON.stringify(
    {
      generatedUrls: sorted.length,
      skippedNoindex,
      skippedCanonicalMismatch,
      lastmodDistribution: dateDist,
    },
    null,
    2,
  ),
)
