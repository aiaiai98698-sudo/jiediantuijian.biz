import path from 'node:path'
import fs from 'node:fs'
import { fileURLToPath } from 'node:url'
import * as pagefind from 'pagefind'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '../..')
const distDir = path.join(rootDir, 'docs', '.vitepress', 'dist')
const pagefindDir = path.join(distDir, 'pagefind')

if (!fs.existsSync(distDir)) {
  console.error('dist directory not found:', distDir)
  process.exit(1)
}

const { index } = await pagefind.createIndex()
const { page_count, errors } = await index.addDirectory({ path: distDir })
if (errors && errors.length > 0) {
  console.error('Pagefind indexing errors:', errors)
  process.exit(1)
}
await index.writeFiles({ outputPath: pagefindDir })
await pagefind.close()

const requiredEntry = path.join(pagefindDir, 'pagefind.js')
if (!fs.existsSync(requiredEntry)) {
  console.error('Pagefind index entry missing:', requiredEntry)
  process.exit(1)
}
console.log(`Pagefind indexed ${page_count} pages into ${pagefindDir}`)
