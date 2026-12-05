import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const distDir = path.join(rootDir, 'docs', '.vitepress', 'dist')
const reportsDir = path.join(rootDir, 'reports')

function walkHtml(dir, base = '') {
  const entries = fs.readdirSync(dir, { withFileTypes: true })
  let files = []
  for (const e of entries) {
    const rel = path.posix.join(base, e.name)
    const full = path.join(dir, e.name)
    if (e.isDirectory()) {
      if (e.name === 'pagefind' || e.name === 'assets') continue
      files = files.concat(walkHtml(full, rel))
    } else if (e.isFile() && e.name.endsWith('.html')) {
      files.push({ rel, full })
    }
  }
  return files
}

function fileToUrl(rel) {
  if (rel === 'index.html') return '/'
  if (rel.endsWith('/index.html')) return '/' + rel.slice(0, -'index.html'.length)
  return '/' + rel.replace(/\.html$/, '')
}

function normalizeUrl(rawHref, sourceUrl) {
  if (!rawHref) return null
  const href = rawHref.trim()
  if (
    href.startsWith('http://') ||
    href.startsWith('https://') ||
    href.startsWith('mailto:') ||
    href.startsWith('tel:') ||
    href.startsWith('javascript:') ||
    href.startsWith('data:')
  ) {
    return { external: true, raw: href }
  }
  const hashIdx = href.indexOf('#')
  const pathPart = hashIdx >= 0 ? href.slice(0, hashIdx) : href
  const fragment = hashIdx >= 0 ? href.slice(hashIdx + 1) : ''
  const cleanPath = pathPart.split('?')[0]
  if (!cleanPath) {
    return { external: false, url: sourceUrl, fragment }
  }
  let resolved
  if (cleanPath.startsWith('/')) {
    resolved = cleanPath
  } else {
    const baseDir = sourceUrl.endsWith('/') ? sourceUrl : path.posix.dirname(sourceUrl)
    resolved = path.posix.resolve(baseDir, cleanPath)
  }
  // Normalize .html or trailing slash to match VitePress cleanUrls: false/true
  if (resolved.endsWith('/index.html')) resolved = resolved.slice(0, -'index.html'.length)
  else if (resolved.endsWith('.html')) resolved = resolved.slice(0, -'.html'.length)
  if (!resolved.startsWith('/')) resolved = '/' + resolved
  return { external: false, url: resolved, fragment }
}

const htmlFiles = walkHtml(distDir).filter((f) => f.rel !== '404.html')
const pages = new Map()

for (const f of htmlFiles) {
  const url = fileToUrl(f.rel)
  const html = fs.readFileSync(f.full, 'utf8')
  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i)
  const h1Match = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)
  const canonicalMatch = html.match(/<link[^>]*rel="canonical"[^>]*href="([^"]*)"/i)

  const ids = new Set()
  const idRegex = /\sid="([^"]+)"/gi
  let m
  while ((m = idRegex.exec(html)) !== null) {
    ids.add(m[1])
  }

  pages.set(url, {
    url,
    file: f.rel,
    title: titleMatch ? titleMatch[1].replace(/<[^>]+>/g, '').trim() : '',
    h1: h1Match ? h1Match[1].replace(/<[^>]+>/g, '').trim() : '',
    canonical: canonicalMatch ? canonicalMatch[1] : '',
    ids,
    html,
    inbound: new Set(),
    bodyInbound: new Set(),
    outbound: new Set(),
    depth: -1,
  })
}

// Resolve canonical lookup helper (handle /foo vs /foo/)
function resolveTargetUrl(u) {
  if (pages.has(u)) return u
  if (!u.endsWith('/') && pages.has(u + '/')) return u + '/'
  if (u.endsWith('/') && u.length > 1 && pages.has(u.slice(0, -1))) return u.slice(0, -1)
  return null
}

const edges = []
const brokenLinks = []
const brokenFragments = []

for (const [sourceUrl, page] of pages.entries()) {
  const aRegex = /<a\s+([^>]*?)href="([^"]*)"([^>]*)>([\s\S]*?)<\/a>/gi
  let m
  while ((m = aRegex.exec(page.html)) !== null) {
    const attrs = (m[1] + ' ' + m[3]).toLowerCase()
    const rawHref = m[2]
    const anchorText = m[4].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
    const norm = normalizeUrl(rawHref, sourceUrl)
    if (!norm) continue
    if (norm.external) {
      edges.push({
        sourceUrl,
        targetUrl: rawHref,
        fragment: '',
        anchorText,
        linkType: 'external',
        status: 'ok',
      })
      continue
    }
    const target = resolveTargetUrl(norm.url)
    if (!target) {
      // Check if it's a valid static asset in distDir (e.g. /images/tests/...)
      const assetPath = path.join(distDir, norm.url.replace(/^\/+/, ''))
      if (fs.existsSync(assetPath) && fs.statSync(assetPath).isFile()) {
        edges.push({
          sourceUrl,
          targetUrl: norm.url,
          fragment: '',
          anchorText,
          linkType: 'asset',
          status: 'ok',
        })
        continue
      }
      brokenLinks.push({ sourceUrl, rawHref, resolved: norm.url, anchorText })
      edges.push({
        sourceUrl,
        targetUrl: norm.url,
        fragment: norm.fragment,
        anchorText,
        linkType: 'internal',
        status: 'broken_target',
      })
      continue
    }
    let fragStatus = 'ok'
    if (norm.fragment) {
      const decoded = decodeURIComponent(norm.fragment)
      const targetPage = pages.get(target)
      if (!targetPage.ids.has(norm.fragment) && !targetPage.ids.has(decoded)) {
        fragStatus = 'broken_fragment'
        brokenFragments.push({ sourceUrl, targetUrl: target, fragment: norm.fragment, anchorText })
      }
    }
    page.outbound.add(target)
    pages.get(target).inbound.add(sourceUrl)
    edges.push({
      sourceUrl,
      targetUrl: target,
      fragment: norm.fragment,
      anchorText,
      linkType: 'internal',
      status: fragStatus,
    })
  }

  // Extract body-only links inside <div class="vp-doc...">...</div></main>
  const vpMatch = page.html.match(/<div class="vp-doc[^"]*"[^>]*>([\s\S]*?)<\/main>/i)
  const bodyHtml = vpMatch ? vpMatch[1] : page.html
  let bm
  const bodyRegex = /<a\s+([^>]*?)href="([^"]*)"([^>]*)>/gi
  while ((bm = bodyRegex.exec(bodyHtml)) !== null) {
    const norm = normalizeUrl(bm[2], sourceUrl)
    if (!norm || norm.external) continue
    const target = resolveTargetUrl(norm.url)
    if (target && target !== sourceUrl) {
      pages.get(target).bodyInbound.add(sourceUrl)
    }
  }
}

// BFS crawl depth from '/'
const queue = ['/']
if (pages.has('/')) {
  pages.get('/').depth = 0
}
while (queue.length > 0) {
  const curr = queue.shift()
  const currPage = pages.get(curr)
  for (const next of currPage.outbound) {
    const nextPage = pages.get(next)
    if (nextPage && nextPage.depth === -1) {
      nextPage.depth = currPage.depth + 1
      queue.push(next)
    }
  }
}

const allPages = Array.from(pages.values())
const orphans = allPages.filter((p) => p.url !== '/' && p.inbound.size === 0)
const bodyOrphans = allPages.filter((p) => p.url !== '/' && p.bodyInbound.size === 0)
const unreachable = allPages.filter((p) => p.depth === -1)
const depths = allPages.filter((p) => p.depth >= 0).map((p) => p.depth).sort((a, b) => a - b)
const maxDepth = depths.length ? depths[depths.length - 1] : -1
const p90Depth = depths.length ? depths[Math.floor(depths.length * 0.9)] : -1
const medianDepth = depths.length ? depths[Math.floor(depths.length * 0.5)] : -1

// Check duplicate titles / H1s & canonical mismatches
const titleMap = new Map()
const h1Map = new Map()
const canonicalMismatches = []
for (const p of allPages) {
  if (p.title) {
    if (!titleMap.has(p.title)) titleMap.set(p.title, [])
    titleMap.get(p.title).push(p.url)
  }
  if (p.h1) {
    if (!h1Map.has(p.h1)) h1Map.set(p.h1, [])
    h1Map.get(p.h1).push(p.url)
  }
  const expectedCanonical = `https://jiediantuijian.biz${p.url === '/' ? '/' : p.url}`
  const normCan = p.canonical.replace(/\.html$/, '')
  if (normCan !== expectedCanonical && normCan + '/' !== expectedCanonical) {
    canonicalMismatches.push({ url: p.url, canonical: p.canonical, expectedCanonical })
  }
}
const duplicateTitles = Array.from(titleMap.entries()).filter(([, urls]) => urls.length > 1)
const duplicateH1s = Array.from(h1Map.entries()).filter(([, urls]) => urls.length > 1)

// Write CSVs
fs.mkdirSync(reportsDir, { recursive: true })
const invHeader = 'url,file,title,h1,canonical,crawlDepth,inboundCount,outboundCount'
const invRows = allPages.map((p) =>
  [
    p.url,
    p.file,
    `"${p.title.replace(/"/g, '""')}"`,
    `"${p.h1.replace(/"/g, '""')}"`,
    p.canonical,
    p.depth,
    p.inbound.size,
    p.outbound.size,
  ].join(',')
)
fs.writeFileSync(path.join(reportsDir, 'site-url-inventory.csv'), [invHeader, ...invRows].join('\n'))

const edgeHeader = 'sourceUrl,targetUrl,fragment,linkType,status,anchorText'
const edgeRows = edges.map((e) =>
  [
    e.sourceUrl,
    e.targetUrl,
    e.fragment,
    e.linkType,
    e.status,
    `"${e.anchorText.replace(/"/g, '""').slice(0, 120)}"`,
  ].join(',')
)
fs.writeFileSync(path.join(reportsDir, 'internal-link-edges.csv'), [edgeHeader, ...edgeRows].join('\n'))

const summary = {
  totalPages: allPages.length,
  totalEdges: edges.length,
  internalEdges: edges.filter((e) => e.linkType === 'internal').length,
  externalEdges: edges.filter((e) => e.linkType === 'external').length,
  assetEdges: edges.filter((e) => e.linkType === 'asset').length,
  brokenLinksCount: brokenLinks.length,
  brokenFragmentsCount: brokenFragments.length,
  orphanPagesCount: orphans.length,
  bodyOrphanPagesCount: bodyOrphans.length,
  unreachablePagesCount: unreachable.length,
  duplicateTitlesCount: duplicateTitles.length,
  duplicateH1sCount: duplicateH1s.length,
  canonicalMismatchesCount: canonicalMismatches.length,
  depthStats: { median: medianDepth, p90: p90Depth, max: maxDepth },
  orphans: orphans.map((p) => p.url),
  bodyOrphans: bodyOrphans.map((p) => p.url),
  duplicateTitles,
  duplicateH1s,
  canonicalMismatches: canonicalMismatches.slice(0, 10),
  unreachable: unreachable.map((p) => p.url),
  brokenLinksSample: brokenLinks.slice(0, 20),
  brokenFragmentsSample: brokenFragments.slice(0, 20),
}

console.log(JSON.stringify(summary, null, 2))
