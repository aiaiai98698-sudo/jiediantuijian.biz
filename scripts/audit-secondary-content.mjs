import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const distDir = path.join(rootDir, 'docs', '.vitepress', 'dist')

export const SECONDARY_TARGETS = [
  // Recommend (S/A)
  { url: '/recommend/rankings', file: 'recommend/rankings.html', pillar: '/recommend/', priority: 'S', minHan: 10000, exempt: false },
  { url: '/recommend/stable', file: 'recommend/stable.html', pillar: '/recommend/', priority: 'S', minHan: 10000, exempt: false },
  { url: '/recommend/cost-effective', file: 'recommend/cost-effective.html', pillar: '/recommend/', priority: 'S', minHan: 10000, exempt: false },
  { url: '/recommend/ai-tools', file: 'recommend/ai-tools.html', pillar: '/recommend/', priority: 'S', minHan: 10000, exempt: false },
  { url: '/recommend/budget', file: 'recommend/budget.html', pillar: '/recommend/', priority: 'A', minHan: 10000, exempt: false },
  { url: '/recommend/monthly', file: 'recommend/monthly.html', pillar: '/recommend/', priority: 'A', minHan: 10000, exempt: false },
  { url: '/recommend/annual', file: 'recommend/annual.html', pillar: '/recommend/', priority: 'A', minHan: 10000, exempt: false },
  { url: '/recommend/dedicated-line', file: 'recommend/dedicated-line.html', pillar: '/recommend/', priority: 'A', minHan: 10000, exempt: false },
  { url: '/recommend/streaming', file: 'recommend/streaming.html', pillar: '/recommend/', priority: 'A', minHan: 10000, exempt: false },
  { url: '/recommend/high-traffic', file: 'recommend/high-traffic.html', pillar: '/recommend/', priority: 'B', minHan: 10000, exempt: false },
  { url: '/recommend/veteran', file: 'recommend/veteran.html', pillar: '/recommend/', priority: 'B', minHan: 10000, exempt: false },
  { url: '/recommend/clash-compatible', file: 'recommend/clash-compatible.html', pillar: '/recommend/', priority: 'B', minHan: 10000, exempt: false },
  { url: '/recommend/beginners', file: 'recommend/beginners.html', pillar: '/recommend/', priority: 'B', minHan: 10000, exempt: false },
  { url: '/recommend/alternatives', file: 'recommend/alternatives.html', pillar: '/recommend/', priority: 'B', minHan: 10000, exempt: false },

  // Nodes (S/A/B)
  { url: '/nodes/what-is-node', file: 'nodes/what-is-node.html', pillar: '/nodes/', priority: 'S', minHan: 10000, exempt: false },
  { url: '/nodes/selection-guide', file: 'nodes/selection-guide.html', pillar: '/nodes/', priority: 'S', minHan: 10000, exempt: false },
  { url: '/nodes/latency', file: 'nodes/latency.html', pillar: '/nodes/', priority: 'A', minHan: 10000, exempt: false },
  { url: '/nodes/speed-bandwidth', file: 'nodes/speed-bandwidth.html', pillar: '/nodes/', priority: 'A', minHan: 10000, exempt: false },
  { url: '/nodes/stability', file: 'nodes/stability.html', pillar: '/nodes/', priority: 'A', minHan: 10000, exempt: false },
  { url: '/nodes/multiplier', file: 'nodes/multiplier.html', pillar: '/nodes/', priority: 'B', minHan: 10000, exempt: false },
  { url: '/nodes/faq', file: 'nodes/faq.html', pillar: '/nodes/', priority: 'B', minHan: 10000, exempt: false },

  // Routes (S/A/B)
  { url: '/routes/iepl', file: 'routes/iepl.html', pillar: '/routes/', priority: 'S', minHan: 10000, exempt: false },
  { url: '/routes/iplc', file: 'routes/iplc.html', pillar: '/routes/', priority: 'A', minHan: 10000, exempt: false },
  { url: '/routes/iepl-vs-iplc', file: 'routes/iepl-vs-iplc.html', pillar: '/routes/', priority: 'S', minHan: 10000, exempt: false },
  { url: '/routes/bgp', file: 'routes/bgp.html', pillar: '/routes/', priority: 'A', minHan: 10000, exempt: false },
  { url: '/routes/transit', file: 'routes/transit.html', pillar: '/routes/', priority: 'A', minHan: 10000, exempt: false },
  { url: '/routes/direct', file: 'routes/direct.html', pillar: '/routes/', priority: 'B', minHan: 10000, exempt: false },
  { url: '/routes/native-ip', file: 'routes/native-ip.html', pillar: '/routes/', priority: 'A', minHan: 10000, exempt: false },
  { url: '/routes/dedicated-ip', file: 'routes/dedicated-ip.html', pillar: '/routes/', priority: 'B', minHan: 10000, exempt: false },
  { url: '/routes/packet-loss-jitter', file: 'routes/packet-loss-jitter.html', pillar: '/routes/', priority: 'B', minHan: 10000, exempt: false },
  { url: '/routes/peak-hour-drop', file: 'routes/peak-hour-drop.html', pillar: '/routes/', priority: 'A', minHan: 10000, exempt: false },

  // Regions (A/B)
  { url: '/regions/hong-kong', file: 'regions/hong-kong.html', pillar: '/regions/', priority: 'S', minHan: 10000, exempt: false },
  { url: '/regions/japan', file: 'regions/japan.html', pillar: '/regions/', priority: 'A', minHan: 10000, exempt: false },
  { url: '/regions/singapore', file: 'regions/singapore.html', pillar: '/regions/', priority: 'A', minHan: 10000, exempt: false },
  { url: '/regions/united-states', file: 'regions/united-states.html', pillar: '/regions/', priority: 'A', minHan: 10000, exempt: false },
  { url: '/regions/taiwan', file: 'regions/taiwan.html', pillar: '/regions/', priority: 'B', minHan: 10000, exempt: false },
  { url: '/regions/south-korea', file: 'regions/south-korea.html', pillar: '/regions/', priority: 'B', minHan: 10000, exempt: false },
  { url: '/regions/europe', file: 'regions/europe.html', pillar: '/regions/', priority: 'B', minHan: 10000, exempt: false },

  // Performance / Streaming / Pricing (A/B)
  { url: '/performance/historical-archive', file: 'performance/historical-archive.html', pillar: '/performance/', priority: 'A', minHan: 10000, exempt: false },
  { url: '/performance/latency-data', file: 'performance/latency-data.html', pillar: '/performance/', priority: 'B', minHan: 10000, exempt: false },
  { url: '/performance/speed-data', file: 'performance/speed-data.html', pillar: '/performance/', priority: 'B', minHan: 10000, exempt: false },
  { url: '/performance/peak-hour', file: 'performance/peak-hour.html', pillar: '/performance/', priority: 'A', minHan: 10000, exempt: false },
  { url: '/performance/region-comparison', file: 'performance/region-comparison.html', pillar: '/performance/', priority: 'B', minHan: 10000, exempt: false },
  { url: '/performance/topology', file: 'performance/topology.html', pillar: '/performance/', priority: 'B', minHan: 10000, exempt: false },
  { url: '/performance/methodology', file: 'performance/methodology.html', pillar: '/performance/', priority: 'B', minHan: 10000, exempt: false },
  { url: '/streaming/ai-availability', file: 'streaming/ai-availability.html', pillar: '/performance/', priority: 'S', minHan: 10000, exempt: false },
  { url: '/streaming/media-unlock', file: 'streaming/media-unlock.html', pillar: '/performance/', priority: 'A', minHan: 10000, exempt: false },
  { url: '/pricing/', file: 'pricing/index.html', pillar: '/brands/', priority: 'A', minHan: 10000, exempt: false },

  // Clients OS Guides & Core Entities (A/B)
  { url: '/clients/windows', file: 'clients/windows.html', pillar: '/clients/', priority: 'A', minHan: 10000, exempt: false },
  { url: '/clients/macos', file: 'clients/macos.html', pillar: '/clients/', priority: 'A', minHan: 10000, exempt: false },
  { url: '/clients/android', file: 'clients/android.html', pillar: '/clients/', priority: 'A', minHan: 10000, exempt: false },
  { url: '/clients/ios', file: 'clients/ios.html', pillar: '/clients/', priority: 'A', minHan: 10000, exempt: false },
  { url: '/clients/linux', file: 'clients/linux.html', pillar: '/clients/', priority: 'B', minHan: 10000, exempt: false },
  { url: '/clients/openwrt', file: 'clients/openwrt.html', pillar: '/clients/', priority: 'B', minHan: 10000, exempt: false },
  { url: '/clients/other-devices', file: 'clients/other-devices.html', pillar: '/clients/', priority: 'B', minHan: 10000, exempt: false },
  { url: '/clients/clash-verge-rev', file: 'clients/clash-verge-rev.html', pillar: '/clients/', priority: 'A', minHan: 10000, exempt: false },
  { url: '/clients/shadowrocket', file: 'clients/shadowrocket.html', pillar: '/clients/', priority: 'A', minHan: 10000, exempt: false },
  { url: '/clients/v2rayn', file: 'clients/v2rayn.html', pillar: '/clients/', priority: 'B', minHan: 10000, exempt: false },
  { url: '/clients/v2rayng', file: 'clients/v2rayng.html', pillar: '/clients/', priority: 'B', minHan: 10000, exempt: false },
  { url: '/clients/flclash', file: 'clients/flclash.html', pillar: '/clients/', priority: 'B', minHan: 10000, exempt: false },
  { url: '/clients/hiddify', file: 'clients/hiddify.html', pillar: '/clients/', priority: 'B', minHan: 10000, exempt: false },
  { url: '/clients/karing', file: 'clients/karing.html', pillar: '/clients/', priority: 'B', minHan: 10000, exempt: false },
  { url: '/clients/openclash', file: 'clients/openclash.html', pillar: '/clients/', priority: 'B', minHan: 10000, exempt: false },

  // Tutorials & Troubleshooting (A/B)
  { url: '/tutorials/subscription-guide', file: 'tutorials/subscription-guide.html', pillar: '/tutorials/', priority: 'A', minHan: 10000, exempt: false },
  { url: '/tutorials/node-import', file: 'tutorials/node-import.html', pillar: '/tutorials/', priority: 'B', minHan: 10000, exempt: false },
  { url: '/tutorials/clash-config', file: 'tutorials/clash-config.html', pillar: '/tutorials/', priority: 'A', minHan: 10000, exempt: false },
  { url: '/tutorials/system-proxy-vs-tun', file: 'tutorials/system-proxy-vs-tun.html', pillar: '/tutorials/', priority: 'A', minHan: 10000, exempt: false },
  { url: '/tutorials/dns-routing', file: 'tutorials/dns-routing.html', pillar: '/tutorials/', priority: 'B', minHan: 10000, exempt: false },
  { url: '/troubleshooting/node-timeout', file: 'troubleshooting/node-timeout.html', pillar: '/troubleshooting/', priority: 'A', minHan: 10000, exempt: false },
  { url: '/troubleshooting/subscription-failed', file: 'troubleshooting/subscription-failed.html', pillar: '/troubleshooting/', priority: 'A', minHan: 10000, exempt: false },
  { url: '/troubleshooting/slow-speed', file: 'troubleshooting/slow-speed.html', pillar: '/troubleshooting/', priority: 'A', minHan: 10000, exempt: false },
  { url: '/troubleshooting/packet-loss-fix', file: 'troubleshooting/packet-loss-fix.html', pillar: '/troubleshooting/', priority: 'B', minHan: 10000, exempt: false },
  { url: '/troubleshooting/client-errors', file: 'troubleshooting/client-errors.html', pillar: '/troubleshooting/', priority: 'B', minHan: 10000, exempt: false },

  // Protocols (A/B)
  { url: '/protocols/vless', file: 'protocols/vless.html', pillar: '/protocols/', priority: 'A', minHan: 10000, exempt: false },
  { url: '/protocols/trojan', file: 'protocols/trojan.html', pillar: '/protocols/', priority: 'A', minHan: 10000, exempt: false },
  { url: '/protocols/shadowsocks', file: 'protocols/shadowsocks.html', pillar: '/protocols/', priority: 'B', minHan: 10000, exempt: false },
  { url: '/protocols/hysteria2', file: 'protocols/hysteria2.html', pillar: '/protocols/', priority: 'B', minHan: 10000, exempt: false },
]

function extractMainContent(html) {
  const topicMatch = html.match(/<div[^>]*data-topic-content[^>]*>([\s\S]*?)<span[^>]*data-topic-end[^>]*><\/span>/i)
  let raw = ''
  let mode = 'vp-doc-fallback'
  if (topicMatch) {
    raw = topicMatch[1]
    mode = 'data-topic-content'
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
for (const t of SECONDARY_TARGETS) {
  const fullPath = path.join(distDir, t.file)
  if (!fs.existsSync(fullPath)) {
    results.push({ ...t, exists: false, hanCount: 0, deficit: t.minHan, duplicateLines: 0, pass: false })
    continue
  }
  const html = fs.readFileSync(fullPath, 'utf8')
  const stats = extractMainContent(html)
  const pass = t.exempt ? true : stats.hanCount >= t.minHan
  results.push({
    url: t.url,
    pillar: t.pillar,
    priority: t.priority,
    exempt: t.exempt,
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
fs.writeFileSync(path.join(rootDir, 'reports', 'secondary-content-count.json'), JSON.stringify(summary, null, 2))

console.log(JSON.stringify({ totalTargets: summary.totalTargets, passedCount: summary.passedCount, pendingCount: summary.pendingCount }, null, 2))
console.table(results.slice(0, 20).map((r) => ({ url: r.url, priority: r.priority, hanCount: r.hanCount, deficit: r.deficit, pass: r.pass })))

if (process.argv.includes('--strict')) {
  const failed = results.filter((r) => !r.pass)
  if (failed.length > 0) {
    console.error(`Failed ${failed.length} secondary topic page(s) below 10,000 Han characters.`)
    process.exit(1)
  }
}
