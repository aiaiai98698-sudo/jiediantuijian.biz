import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const docsDir = path.join(rootDir, 'docs')
const distDir = path.join(docsDir, '.vitepress', 'dist')
const reportsDir = path.join(rootDir, 'reports')
const SITE_URL = 'https://jiediantuijian.biz'

fs.mkdirSync(reportsDir, { recursive: true })

function walkHtml(dir, base = '') {
  const out = []
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const rel = path.posix.join(base, e.name)
    const full = path.join(dir, e.name)
    if (e.isDirectory()) {
      if (['assets', 'pagefind', 'images', 'logos'].includes(e.name)) continue
      out.push(...walkHtml(full, rel))
    } else if (e.isFile() && e.name.endsWith('.html')) {
      out.push({ rel, full })
    }
  }
  return out
}

function fileToUrlPath(rel) {
  if (rel === 'index.html') return '/'
  if (rel.endsWith('/index.html')) return '/' + rel.slice(0, -'index.html'.length)
  return '/' + rel.replace(/\.html$/, '')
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

function countSourceHan(mdPath) {
  if (!mdPath || !fs.existsSync(mdPath)) return 0
  let raw = fs.readFileSync(mdPath, 'utf8')
  raw = raw
    .replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/<[^>]+>/g, ' ')
  return (raw.match(/\p{Script=Han}/gu) || []).length
}

function extractRenderedProseHan(html) {
  const docStart = html.indexOf('<main')
  const globalFooterStart = html.indexOf('<footer class="na-global-footer"')
  let raw =
    docStart > -1
      ? html.slice(docStart, globalFooterStart > docStart ? globalFooterStart : undefined)
      : html

  raw = raw
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
    .replace(/<pre[\s\S]*?<\/pre>/gi, ' ')
    .replace(/<code[\s\S]*?<\/code>/gi, ' ')
    .replace(/<button[\s\S]*?<\/button>/gi, ' ')
    .replace(/<nav[\s\S]*?<\/nav>/gi, ' ')
    .replace(/<h1[\s\S]*?<\/h1>/gi, ' ')
    .replace(/<[^>]+>/g, '\n')

  const seen = new Set()
  const lines = []
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim()
    if (!trimmed) continue
    const hanOnly = (trimmed.match(/\p{Script=Han}/gu) || []).join('')
    if (hanOnly.length >= 12) {
      if (seen.has(hanOnly)) continue
      seen.add(hanOnly)
    }
    lines.push(trimmed)
  }
  return (lines.join('\n').match(/\p{Script=Han}/gu) || []).length
}

function extractVisibleDocText(html) {
  const docStart = html.indexOf('<main')
  const globalFooterStart = html.indexOf('<footer class="na-global-footer"')
  const chunk =
    docStart > -1
      ? html.slice(docStart, globalFooterStart > docStart ? globalFooterStart : undefined)
      : html
  return chunk
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
}

function readJsonSafe(filePath) {
  if (!fs.existsSync(filePath)) return null
  return JSON.parse(fs.readFileSync(filePath, 'utf8'))
}

function csvEsc(val) {
  return `"${String(val ?? '').replace(/"/g, '""')}"`
}

const blockersS = []
const blockersA = []
const warningsB = []
const notesC = []

if (!fs.existsSync(distDir)) {
  console.error('dist directory missing:', distDir)
  process.exit(1)
}

const allHtmlFiles = walkHtml(distDir)
const indexableFiles = allHtmlFiles.filter((f) => f.rel !== '404.html')
const has404 = allHtmlFiles.some((f) => f.rel === '404.html')
if (!has404) {
  blockersS.push({ code: 'MISSING_404', message: 'Missing docs/.vitepress/dist/404.html' })
} else {
  const html404 = fs.readFileSync(path.join(distDir, '404.html'), 'utf8')
  const rob404 = html404.match(/<meta\s+name="robots"\s+content="([^"]*)"/i)
  if (!rob404 || !/noindex/i.test(rob404[1])) {
    blockersA.push({ code: '404_INDEXABLE', message: '404.html lacks noindex meta directive' })
  }
}

const rawSlugs = new Set([
  'nodes', 'regions', 'routes', 'recommend', 'brands', 'reviews', 'pricing',
  'performance', 'streaming', 'clients', 'protocols', 'tutorials', 'troubleshooting', 'tools', 'about',
])

const affiliateHostRe =
  /(?:aff\.|gsyvipaff|xiaomingtg|xingdaomeng|civetnet|yuzoucloud|kuailicloud|ladderaff|twilightaff|speedworldaff|breezenetaff|dalaoyunaff|edgenovaaff|2maoyunaff|fireflyaff|flycataff|huanqiutiaff|invisibleaff|v2yunvipaff|worryfreeaff|1flyunaff|sogoyunaff|kosingaff|flashleapaff|gcvipaff|shandianshuaff|yunjiexianaff|liulianyunaff|shenxingaff|lingdongaff|wavenetaff)/i

const forbiddenHostRe = /(?:jichangvpn\.club|\.pages\.dev|\.vercel\.app|localhost:\d+|127\.0\.0\.1:\d+)/i

const seenTitles = new Map()
const seenDescs = new Map()
const urlValidationRows = []
const contentDepthRows = []
const contentRepairQueue = []
const canonicalSet = new Set()

// Cross-check V5.0 depth reports
const secondaryReport = readJsonSafe(path.join(reportsDir, 'secondary-content-count.json'))
const thirdLevelReport = readJsonSafe(path.join(reportsDir, 'third-level-content-audit.json'))
const siteGatesReport = readJsonSafe(path.join(reportsDir, 'site-quality-gates.json'))

const exemptUrls = new Set([
  '/',
  '/tools/',
  '/about/',
  '/about/methodology',
  '/about/affiliate-disclosure',
  '/about/sitemap',
  '/pricing/',
  '/pricing/guangsuyun-plans',
])

for (const f of indexableFiles) {
  const urlPath = fileToUrlPath(f.rel)
  const expectedCanonical = `${SITE_URL}${urlPath}`
  const html = fs.readFileSync(f.full, 'utf8')
  const headMatch = html.match(/<head[^>]*>([\s\S]*?)<\/head>/i)
  const headHtml = headMatch ? headMatch[1] : ''
  const visibleDocText = extractVisibleDocText(html)
  const mdPath = resolveSourceMarkdown(f.rel)
  const sourceHan = countSourceHan(mdPath)
  const renderedHan = extractRenderedProseHan(html)

  // Head checks
  const titleMatches = [...headHtml.matchAll(/<title>([\s\S]*?)<\/title>/gi)]
  const title = titleMatches[0] ? titleMatches[0][1].trim() : ''
  if (titleMatches.length !== 1 || !title) {
    blockersA.push({ code: 'INVALID_TITLE', url: urlPath, count: titleMatches.length })
  } else {
    if (seenTitles.has(title)) {
      blockersA.push({ code: 'DUPLICATE_TITLE', url: urlPath, dupWith: seenTitles.get(title), title })
    } else {
      seenTitles.set(title, urlPath)
    }
    if (title.includes('|') && title.includes('｜')) {
      warningsB.push({ code: 'MIXED_TITLE_SEPARATOR', url: urlPath, title })
    }
  }

  const descMatches = [...headHtml.matchAll(/<meta\s+name="description"\s+content="([^"]*)"/gi)]
  const desc = descMatches[0] ? descMatches[0][1].trim() : ''
  if (descMatches.length !== 1 || !desc) {
    blockersA.push({ code: 'INVALID_DESC', url: urlPath })
  } else {
    if (seenDescs.has(desc)) {
      blockersA.push({ code: 'DUPLICATE_DESC', url: urlPath, dupWith: seenDescs.get(desc) })
    } else {
      seenDescs.set(desc, urlPath)
    }
  }

  const canonMatches = [...headHtml.matchAll(/<link\s+rel="canonical"\s+href="([^"]*)"/gi)]
  const canonical = canonMatches[0] ? canonMatches[0][1].trim() : ''
  if (canonMatches.length !== 1 || canonical !== expectedCanonical) {
    blockersS.push({ code: 'CANONICAL_MISMATCH', url: urlPath, expectedCanonical, actual: canonical })
  } else {
    canonicalSet.add(canonical)
  }

  const robotsMatches = [...headHtml.matchAll(/<meta\s+name="robots"\s+content="([^"]*)"/gi)]
  const hasNoindex = robotsMatches.some((m) => /noindex/i.test(m[1]))
  if (hasNoindex) {
    blockersS.push({ code: 'UNINTENDED_NOINDEX', url: urlPath })
  }

  // Verification meta placeholder / empty token check
  const verifyMetas = [
    ...headHtml.matchAll(
      /<meta\s+name="(google-site-verification|msvalidate\.01|baidu-site-verification|shenma-site-verification)"\s+content="([^"]*)"/gi,
    ),
  ]
  for (const vm of verifyMetas) {
    if (!vm[2].trim() || /your[-_]?code|placeholder|example/i.test(vm[2])) {
      blockersS.push({ code: 'PLACEHOLDER_VERIFICATION_META', url: urlPath, name: vm[1] })
    }
  }

  // Forbidden domain leaks in Head
  if (forbiddenHostRe.test(headHtml)) {
    blockersS.push({ code: 'FORBIDDEN_HOST_IN_HEAD', url: urlPath })
  }

  // OG checks
  const hasOgTitle = /<meta\s+property="og:title"\s+content="[^"]+"/i.test(headHtml)
  const hasOgUrl = /<meta\s+property="og:url"\s+content="https:\/\/jiediantuijian\.biz[^"]*"/i.test(headHtml)
  const hasOgImage = /<meta\s+property="og:image"\s+content="https:\/\/jiediantuijian\.biz\/[^"]+"/i.test(headHtml)
  if (!hasOgTitle || !hasOgUrl || !hasOgImage) {
    blockersA.push({ code: 'MISSING_OG_TAGS', url: urlPath, hasOgTitle, hasOgUrl, hasOgImage })
  }

  // H1 check
  const h1Matches = html.match(/<h1[\s>]/gi) || []
  if (h1Matches.length !== 1) {
    warningsB.push({ code: 'H1_COUNT_NOT_1', url: urlPath, count: h1Matches.length })
  }

  // JSON-LD checks
  const ldMatches = [...headHtml.matchAll(/<script\s+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)]
  const schemaTypes = []
  let hiddenFaqCount = 0
  let breadcrumbErrors = 0
  let softwareOfferError = false

  for (const m of ldMatches) {
    let obj
    try {
      obj = JSON.parse(m[1])
    } catch (e) {
      blockersA.push({ code: 'INVALID_JSON_LD', url: urlPath, error: e.message })
      continue
    }
    schemaTypes.push(obj['@type'])

    if (obj['@type'] === 'FAQPage' && Array.isArray(obj.mainEntity)) {
      for (const item of obj.mainEntity) {
        const q = (item.name || '').trim()
        const a = (item.acceptedAnswer?.text || '').trim()
        const qFound = q && visibleDocText.includes(q.slice(0, Math.min(10, q.length)))
        const aFound = a && visibleDocText.includes(a.slice(0, Math.min(12, a.length)))
        if (!qFound || !aFound) {
          hiddenFaqCount++
        }
      }
      if (hiddenFaqCount > 0) {
        blockersA.push({ code: 'HIDDEN_FAQ_SCHEMA', url: urlPath, hiddenFaqCount })
      }
    }

    if (obj['@type'] === 'BreadcrumbList' && Array.isArray(obj.itemListElement)) {
      const items = obj.itemListElement
      for (let i = 0; i < items.length; i++) {
        if (i < items.length - 1 && rawSlugs.has(items[i].name)) breadcrumbErrors++
        if (i === items.length - 1 && items[i].item !== expectedCanonical) breadcrumbErrors++
      }
      if (breadcrumbErrors > 0) {
        blockersA.push({ code: 'BREADCRUMB_SCHEMA_MISMATCH', url: urlPath, breadcrumbErrors })
      }
    }

    if (obj['@type'] === 'SoftwareApplication' && obj.offers) {
      if (!/^\d+(?:\.\d+)?$/.test(String(obj.offers.price))) {
        softwareOfferError = true
        blockersA.push({ code: 'SOFTWARE_OFFER_NON_NUMERIC', url: urlPath, price: obj.offers.price })
      }
    }

    if (obj['@type'] === 'ItemList' && urlPath === '/brands/') {
      if (obj.numberOfItems !== 33 || !Array.isArray(obj.itemListElement) || obj.itemListElement.length !== 33) {
        blockersA.push({ code: 'BRANDS_ITEMLIST_INCOMPLETE', url: urlPath, numberOfItems: obj.numberOfItems })
      }
    }
  }

  // Image & External link checks
  const imgs = [...html.matchAll(/<img\s+([^>]+)>/gi)]
  let missingAlt = 0
  let missingLocalImg = 0
  for (const im of imgs) {
    const attrs = im[1]
    if (!/\balt="/i.test(attrs)) missingAlt++
    const srcM = attrs.match(/\bsrc="([^"]+)"/i)
    if (srcM && srcM[1].startsWith('/')) {
      const p = path.join(distDir, srcM[1].slice(1).split('?')[0])
      if (!fs.existsSync(p)) missingLocalImg++
    }
  }
  if (missingAlt > 0 || missingLocalImg > 0) {
    blockersA.push({ code: 'IMAGE_DEFECT', url: urlPath, missingAlt, missingLocalImg })
  }

  const extLinks = [...html.matchAll(/<a\s+[^>]*href="(https?:\/\/[^"]+)"[^>]*>/gi)]
  let extMissingNofollow = 0
  let affMissingSponsored = 0
  for (const lm of extLinks) {
    const tag = lm[0]
    const href = lm[1]
    if (/^https?:\/\/(?:www\.)?jiediantuijian\.biz/i.test(href)) continue
    const relM = tag.match(/rel="([^"]*)"/i)
    const tokens = new Set((relM ? relM[1] : '').split(/\s+/).filter(Boolean))
    if (!tokens.has('nofollow') || !tokens.has('noopener')) extMissingNofollow++
    if (affiliateHostRe.test(href) && (!tokens.has('nofollow') || !tokens.has('sponsored') || !tokens.has('noopener'))) {
      affMissingSponsored++
    }
  }
  if (affMissingSponsored > 0) {
    blockersS.push({ code: 'AFFILIATE_MISSING_REL', url: urlPath, affMissingSponsored })
  }
  if (extMissingNofollow > 0) {
    blockersA.push({ code: 'EXTERNAL_MISSING_NOFOLLOW', url: urlPath, extMissingNofollow })
  }

  const section = urlPath === '/' ? 'root' : urlPath.split('/')[1]
  const isExempt = exemptUrls.has(urlPath) || section === 'brands' || section === 'tools'
  contentDepthRows.push({
    url: urlPath,
    file: f.rel,
    section,
    sourceHan,
    renderedHan,
    delta: renderedHan - sourceHan,
    exempt: isExempt,
    status: renderedHan >= 100 || urlPath === '/' || section === 'tools' ? 'pass' : 'check',
  })

  urlValidationRows.push({
    url: urlPath,
    file: f.rel,
    canonical,
    titleLen: title.length,
    descLen: desc.length,
    h1Count: h1Matches.length,
    schemas: schemaTypes,
    hiddenFaqCount,
    breadcrumbErrors,
    softwareOfferError,
    extMissingNofollow,
    affMissingSponsored,
    missingAlt,
    renderedHan,
    indexPolicy: 'index, follow',
  })
}

// Sitemap.xml checks
const sitemapPath = path.join(distDir, 'sitemap.xml')
let sitemapUrls = []
let sitemapDateSet = new Set()
if (!fs.existsSync(sitemapPath)) {
  blockersS.push({ code: 'MISSING_SITEMAP_XML', message: 'sitemap.xml missing in dist' })
} else {
  const xml = fs.readFileSync(sitemapPath, 'utf8')
  const urlBlocks = [...xml.matchAll(/<url>\s*<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>\s*<\/url>/gi)]
  sitemapUrls = urlBlocks.map((b) => b[1].trim())
  for (const b of urlBlocks) sitemapDateSet.add(b[2].trim())
  const uniqueSitemap = new Set(sitemapUrls)
  if (uniqueSitemap.size !== sitemapUrls.length) {
    blockersS.push({ code: 'DUPLICATE_SITEMAP_URLS', total: sitemapUrls.length, unique: uniqueSitemap.size })
  }
  if (uniqueSitemap.size !== canonicalSet.size) {
    blockersS.push({ code: 'SITEMAP_COUNT_MISMATCH', sitemapCount: uniqueSitemap.size, canonicalCount: canonicalSet.size })
  }
  for (const u of canonicalSet) {
    if (!uniqueSitemap.has(u)) {
      blockersS.push({ code: 'MISSING_FROM_SITEMAP', url: u })
    }
  }
  if (forbiddenHostRe.test(xml)) {
    blockersS.push({ code: 'FORBIDDEN_HOST_IN_SITEMAP' })
  }
}

// HTML Sitemap coverage check (/about/sitemap)
const htmlSitemapPath = path.join(distDir, 'about', 'sitemap.html')
let htmlSitemapMissingUrls = []
if (!fs.existsSync(htmlSitemapPath)) {
  blockersA.push({ code: 'MISSING_HTML_SITEMAP' })
} else {
  const smHtml = fs.readFileSync(htmlSitemapPath, 'utf8')
  const hrefSet = new Set()
  for (const hm of smHtml.matchAll(/<a\s+[^>]*href="([^"]+)"/gi)) {
    let h = hm[1].split('#')[0].split('?')[0]
    if (h.startsWith('/')) hrefSet.add(`${SITE_URL}${h}`)
    else if (h.startsWith(SITE_URL)) hrefSet.add(h)
  }
  for (const u of canonicalSet) {
    if (!hrefSet.has(u)) htmlSitemapMissingUrls.push(u)
  }
  if (htmlSitemapMissingUrls.length > 0) {
    blockersA.push({ code: 'HTML_SITEMAP_INCOMPLETE', missingCount: htmlSitemapMissingUrls.length, sample: htmlSitemapMissingUrls.slice(0, 10) })
  }
}

// Robots.txt checks
const robotsPath = path.join(distDir, 'robots.txt')
let robotsContent = ''
if (!fs.existsSync(robotsPath)) {
  blockersS.push({ code: 'MISSING_ROBOTS_TXT' })
} else {
  robotsContent = fs.readFileSync(robotsPath, 'utf8')
  if (!/Sitemap:\s*https:\/\/jiediantuijian\.biz\/sitemap\.xml/i.test(robotsContent)) {
    blockersS.push({ code: 'ROBOTS_SITEMAP_MISMATCH' })
  }
  if (/User-agent:\s*\*\s*[\r\n]+\s*Disallow:\s*\/\s*$/im.test(robotsContent)) {
    blockersS.push({ code: 'ROBOTS_DISALLOW_ALL' })
  }
}

// Deployment & static asset checks
const requiredDistFiles = [
  '_headers',
  '_redirects',
  '.htaccess',
  'robots.txt',
  'sitemap.xml',
  '404.html',
  'og-cover.png',
  path.join('pagefind', 'pagefind.js'),
]
const missingDistFiles = requiredDistFiles.filter((rel) => !fs.existsSync(path.join(distDir, rel)))
if (missingDistFiles.length > 0) {
  blockersS.push({ code: 'MISSING_DEPLOY_ARTIFACTS', missingDistFiles })
}

const leakedInternalDirs = ['project-audit', 'seo', 'reports'].filter((d) => fs.existsSync(path.join(distDir, d)))
if (leakedInternalDirs.length > 0) {
  blockersS.push({ code: 'LEAKED_INTERNAL_DIRS_IN_DIST', leakedInternalDirs })
}

// Existing V5.0 depth verification checks
const pillarAllPass =
  siteGatesReport?.gates?.A_content_depth?.pillarPages?.status === 'pass' &&
  siteGatesReport.gates.A_content_depth.pillarPages.passed ===
    siteGatesReport.gates.A_content_depth.pillarPages.applicable
const secondaryAllPass = Boolean(secondaryReport && secondaryReport.pendingCount === 0 && secondaryReport.passedCount >= 77)
const thirdAllPass = Boolean(thirdLevelReport && thirdLevelReport.pendingCount === 0 && thirdLevelReport.passedCount >= 8)
const graphPass =
  siteGatesReport &&
  siteGatesReport.gates &&
  siteGatesReport.gates.C_internal_links_and_graph &&
  siteGatesReport.gates.C_internal_links_and_graph.brokenLinks === 0 &&
  siteGatesReport.gates.C_internal_links_and_graph.orphanPages === 0

if (!pillarAllPass) blockersA.push({ code: 'PILLAR_DEPTH_GATE_FAILED' })
if (!secondaryAllPass) blockersA.push({ code: 'SECONDARY_DEPTH_GATE_FAILED' })
if (!thirdAllPass) blockersA.push({ code: 'THIRD_LEVEL_DEPTH_GATE_FAILED' })
if (!graphPass) blockersA.push({ code: 'INTERNAL_LINK_GRAPH_GATE_FAILED' })

const verificationStatus = {
  google: process.env.SITE_VERIFY_GOOGLE?.trim() ? 'configured' : 'unconfigured',
  bing: process.env.SITE_VERIFY_BING?.trim() ? 'configured' : 'unconfigured',
  baidu: process.env.SITE_VERIFY_BAIDU?.trim() ? 'configured' : 'unconfigured',
  shenma: process.env.SITE_VERIFY_SHENMA?.trim() ? 'configured' : 'unconfigured',
}

// Write CSV: reports/site-content-depth-audit.csv
const csvHeader = ['url', 'file', 'section', 'sourceHan', 'renderedHan', 'delta', 'exempt', 'status'].join(',')
const csvBody = contentDepthRows
  .sort((a, b) => a.url.localeCompare(b.url))
  .map((r) => [r.url, r.file, r.section, r.sourceHan, r.renderedHan, r.delta, r.exempt, r.status].map(csvEsc).join(','))
fs.writeFileSync(path.join(reportsDir, 'site-content-depth-audit.csv'), '\uFEFF' + [csvHeader, ...csvBody].join('\n'), 'utf8')

// Write JSON: reports/content-repair-queue.json
fs.writeFileSync(
  path.join(reportsDir, 'content-repair-queue.json'),
  JSON.stringify(
    {
      generatedAt: new Date().toISOString(),
      queue: contentRepairQueue,
      summary: {
        pillarPassed: siteGatesReport?.gates?.A_content_depth?.pillarPages?.passed ?? null,
        pillarExempt: siteGatesReport?.gates?.A_content_depth?.pillarPages?.exempt ?? null,
        secondaryPassed: secondaryReport?.passedCount ?? null,
        thirdLevelPassed: thirdLevelReport?.passedCount ?? null,
      },
    },
    null,
    2,
  ),
  'utf8',
)

const localGatePassed = blockersS.length === 0 && blockersA.length === 0

const validationPayload = {
  generatedAt: new Date().toISOString(),
  siteUrl: SITE_URL,
  localGateStatus: localGatePassed ? 'local-pass' : 'local-fail',
  deploymentStatus: 'awaiting-deployment',
  counts: {
    indexableHtmlPages: indexableFiles.length,
    uniqueTitles: seenTitles.size,
    uniqueDescriptions: seenDescs.size,
    sitemapUrls: sitemapUrls.length,
    sitemapLastmodDates: [...sitemapDateSet].sort(),
    htmlSitemapMissingUrls: htmlSitemapMissingUrls.length,
  },
  gates: {
    A_content_integrity: {
      status: pillarAllPass && secondaryAllPass && thirdAllPass ? 'pass' : 'fail',
      pillar: siteGatesReport?.gates?.A_content_depth?.pillarPages ?? null,
      secondary: secondaryReport
        ? { total: secondaryReport.totalTargets, passed: secondaryReport.passedCount, pending: secondaryReport.pendingCount }
        : null,
      thirdLevel: thirdLevelReport
        ? { total: thirdLevelReport.totalTargets, passed: thirdLevelReport.passedCount, pending: thirdLevelReport.pendingCount }
        : null,
    },
    B_technical_seo_geo_aeo: {
      status: blockersS.length === 0 && blockersA.filter((b) => !b.code.includes('GATE')).length === 0 ? 'pass' : 'fail',
      sitemapUrls: sitemapUrls.length,
      htmlSitemapCovered: canonicalSet.size - htmlSitemapMissingUrls.length,
      hiddenFaqPages: urlValidationRows.filter((r) => r.hiddenFaqCount > 0).length,
      breadcrumbIssues: urlValidationRows.filter((r) => r.breadcrumbErrors > 0).length,
    },
    C_internal_links_and_assets: {
      status: graphPass ? 'pass' : 'fail',
      brokenLinks: siteGatesReport?.gates?.C_internal_links_and_graph?.brokenLinks ?? null,
      orphanPages: siteGatesReport?.gates?.C_internal_links_and_graph?.orphanPages ?? null,
      maxCrawlDepth: siteGatesReport?.gates?.C_internal_links_and_graph?.maxCrawlDepth ?? null,
      extMissingNofollow: urlValidationRows.reduce((s, r) => s + r.extMissingNofollow, 0),
      affMissingSponsored: urlValidationRows.reduce((s, r) => s + r.affMissingSponsored, 0),
    },
    D_deployment_and_platforms: {
      status: missingDistFiles.length === 0 && leakedInternalDirs.length === 0 ? 'pass' : 'fail',
      cloudflareConfigReady: !missingDistFiles.includes('_headers') && !missingDistFiles.includes('_redirects'),
      apacheHtaccessReady: !missingDistFiles.includes('.htaccess'),
      verificationMetaStatus: verificationStatus,
    },
  },
  blockersS,
  blockersA,
  warningsB,
  notesC,
  urls: urlValidationRows,
}

fs.writeFileSync(path.join(reportsDir, 'prelaunch-seo-validation.json'), JSON.stringify(validationPayload, null, 2), 'utf8')

const progressPayload = {
  project: 'NODE ATLAS｜节点推荐',
  siteUrl: SITE_URL,
  domainSource: 'docs/.vitepress/config.ts (SITE_URL)',
  framework: 'VitePress 1.6.4 (SSG)',
  targetHosting: 'Cloudflare Pages (_headers + _redirects) + Apache (.htaccess retained)',
  stage: localGatePassed ? 'local-pass' : 'local-fail',
  deploymentStage: 'awaiting-deployment',
  onlineStage: 'not-run',
  platformStage: 'unconfigured',
  urlScope: {
    indexableCount: indexableFiles.length,
    noindexPages: ['/404'],
    indexPolicy: 'all 142 pages index, follow; zero URL deletions or migrations',
  },
  blockersS,
  blockersA,
  warningsCount: warningsB.length,
  verificationMetaStatus: verificationStatus,
  updatedAt: new Date().toISOString(),
  artifacts: [
    'docs/.vitepress/site-verification.ts',
    'docs/public/_headers',
    'docs/public/_redirects',
    'docs/public/.htaccess',
    'docs/public/robots.txt',
    'docs/about/sitemap.md',
    'scripts/sitemap/generate-sitemap.mjs',
    'scripts/audit-prelaunch-seo.mjs',
    'reports/prelaunch-seo-validation.json',
    'reports/site-content-depth-audit.csv',
    'reports/content-repair-queue.json',
    'reports/prelaunch-seo-progress.json',
    'reports/prelaunch-seo-audit.md',
    'reports/search-platform-setup.md',
    'reports/prelaunch-final-report.md',
  ],
}

fs.writeFileSync(path.join(reportsDir, 'prelaunch-seo-progress.json'), JSON.stringify(progressPayload, null, 2), 'utf8')

console.log(
  JSON.stringify(
    {
      localGateStatus: validationPayload.localGateStatus,
      deploymentStatus: validationPayload.deploymentStatus,
      counts: validationPayload.counts,
      gates: validationPayload.gates,
      blockersS,
      blockersA,
      warningsBCount: warningsB.length,
    },
    null,
    2,
  ),
)

if (!localGatePassed) {
  process.exit(1)
}
