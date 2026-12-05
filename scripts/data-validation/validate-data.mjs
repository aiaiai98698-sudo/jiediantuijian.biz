import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { execFileSync } from 'node:child_process'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '../..')

// 使用 tsx 运行内置 TS 校验逻辑，确保严格解析 TypeScript 单源数据
const runner = `
import fs from 'node:fs';
import path from 'node:path';
import { allBrands, commercialRecommendedBrands, primaryBrand } from './data/brands/index.ts';
import { speedSnapshots } from './data/tests/speed-snapshots.ts';
import { regionsData } from './data/nodes/regions.ts';
import { routesData } from './data/routes/routes-data.ts';
import { clientsData } from './data/clients/clients-data.ts';
import { keywordsDatabase } from './data/keywords/keywords-data.ts';

const errors = [];
const warnings = [];

// 1. 品牌数量与商业展示位置校验
if (allBrands.length !== 33) {
  errors.push('Expected 33 brands, got ' + allBrands.length);
}
if (commercialRecommendedBrands.length !== 14) {
  errors.push('Expected 14 commercial rank positions, got ' + commercialRecommendedBrands.length);
}
if (!primaryBrand || primaryBrand.slug !== 'guangsuyun') {
  errors.push('Primary brand must be guangsuyun');
}
if (primaryBrand.promotionUrl !== 'https://sahude.gsyvipaff.com/#/?code=keqgvT5Y' || primaryBrand.promotionCode !== 'AMM') {
  errors.push('Guangsuyun promo URL or code mismatch');
}

// 2. slug / brandId 唯一性与推广链接格式检查
const slugs = new Set();
const ids = new Set();
for (const b of allBrands) {
  if (slugs.has(b.slug)) errors.push('Duplicate brand slug: ' + b.slug);
  slugs.add(b.slug);
  if (ids.has(b.brandId)) errors.push('Duplicate brandId: ' + b.brandId);
  ids.add(b.brandId);
  if (!/^https:\\/\\//.test(b.promotionUrl) || b.promotionUrl.includes('https://https://')) {
    errors.push('Invalid promotionUrl on ' + b.slug + ': ' + b.promotionUrl);
  }
  for (const s of b.speedRecordsText) {
    if (s.latencyMs !== null && s.latencyMs < 0) errors.push('Invalid latency on ' + b.slug);
    if (s.downloadMbps !== null && s.downloadMbps < 0) errors.push('Invalid downloadMbps on ' + b.slug);
  }
}

// 3. 测速快照图片文件物理存在检查
for (const snap of speedSnapshots) {
  const diskPath = path.join(process.cwd(), 'docs', 'public', snap.imageUrl.replace(/^\\//, ''));
  if (!fs.existsSync(diskPath)) {
    errors.push('Missing snapshot image file: ' + diskPath);
  }
}

// 4. 地区、线路、客户端检查
if (regionsData.length < 14) errors.push('Expected >=14 regions, got ' + regionsData.length);
if (routesData.length < 8) errors.push('Expected >=8 routes, got ' + routesData.length);
const clientIds = new Set();
for (const c of clientsData) {
  if (clientIds.has(c.clientId)) errors.push('Duplicate clientId: ' + c.clientId);
  clientIds.add(c.clientId);
}

// 5. 关键词数量 >= 150 检查
if (keywordsDatabase.length < 150) {
  errors.push('Expected >=150 keyword records, got ' + keywordsDatabase.length);
}

// 6. 同步导出 /docs/seo/keyword-map.csv
const seoDir = path.join(process.cwd(), 'docs', 'seo');
fs.mkdirSync(seoDir, { recursive: true });
const csvHeader = [
  'Keyword','Search Intent','Priority','Topic Cluster','Entity','Target URL',
  'Content Type','Parent Topic','Related Queries','Internal Links',
  'Conversion Destination','Evidence Status','Update Status'
].join(',');
const esc = (v) => '"' + String(v ?? '').replace(/"/g, '""') + '"';
const csvRows = keywordsDatabase.map((k) => [
  k.keyword, k.searchIntent, k.priority, k.topicCluster, k.entity, k.targetUrl,
  k.contentType, k.parentTopic, k.relatedQueries, k.internalLinks,
  k.conversionDestination, k.evidenceStatus, k.updateStatus
].map(esc).join(','));
fs.writeFileSync(path.join(seoDir, 'keyword-map.csv'), '\\uFEFF' + [csvHeader, ...csvRows].join('\\n'), 'utf8');

console.log(JSON.stringify({
  brands: allBrands.length,
  commercialSlots: commercialRecommendedBrands.length,
  snapshots: speedSnapshots.length,
  regions: regionsData.length,
  routes: routesData.length,
  clients: clientsData.length,
  keywords: keywordsDatabase.length,
  errors,
  warnings
}, null, 2));

if (errors.length > 0) process.exit(1);
`

const tmpScript = path.join(rootDir, '.tmp-validate.mts')
fs.writeFileSync(tmpScript, runner, 'utf8')
try {
  const tsxCli = path.join(rootDir, 'node_modules', 'tsx', 'dist', 'cli.mjs')
  const out = execFileSync(process.execPath, [tsxCli, tmpScript], { cwd: rootDir, encoding: 'utf8' })
  console.log(out)
} finally {
  if (fs.existsSync(tmpScript)) fs.unlinkSync(tmpScript)
}
