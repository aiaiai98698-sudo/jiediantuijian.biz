<template>
  <div class="na-search-trigger-wrap">
    <button
      type="button"
      class="na-search-trigger"
      aria-label="全站搜索 (Ctrl+K)"
      @click="openModal"
    >
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </svg>
      <span class="na-search-trigger-text">全站搜索节点 / 品牌 / 客户端</span>
      <kbd class="na-search-kbd">Ctrl K</kbd>
    </button>

    <Teleport to="body">
      <div
        v-if="isOpen"
        class="na-search-backdrop"
        role="dialog"
        aria-modal="true"
        aria-label="NODE ATLAS 全站搜索"
        @click.self="closeModal"
      >
        <div class="na-search-modal">
          <div class="na-search-input-row">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#176B87" stroke-width="2">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              ref="inputRef"
              v-model="query"
              type="search"
              class="na-search-input"
              placeholder="输入关键词：如 光速云、IEPL、香港节点、Clash Verge Rev、订阅失败..."
              @input="onSearchInput"
              @keydown.esc="closeModal"
            />
            <button type="button" class="na-search-close" @click="closeModal">ESC</button>
          </div>

          <div class="na-search-body">
            <div v-if="!query.trim()" class="na-search-hints">
              <div class="na-search-hint-title">常用检索入口</div>
              <div class="na-search-tags">
                <button v-for="tag in quickTags" :key="tag" type="button" class="na-quick-tag" @click="applyTag(tag)">
                  {{ tag }}
                </button>
              </div>
              <p class="na-search-mode-note">
                引擎状态：{{ engineMode === 'pagefind' ? 'Pagefind 全文静态索引已就绪' : '本地结构化实体即时索引（预览/构建后自动启用 Pagefind）' }}
              </p>
            </div>

            <div v-else-if="loading" class="na-search-empty">正在检索全站索引...</div>

            <div v-else-if="results.length === 0" class="na-search-empty">
              未找到与「<strong>{{ query }}</strong>」直接匹配的页面或实体。
              <div class="na-search-empty-actions">
                <a href="/brands/" @click="closeModal">前往 33 家品牌库</a>
                <a href="/tools/node-selector" @click="closeModal">使用节点选择助手</a>
              </div>
            </div>

            <ul v-else class="na-search-results">
              <li v-for="item in results" :key="item.url" class="na-search-item">
                <a :href="item.url" class="na-search-link" @click="closeModal">
                  <div class="na-search-item-head">
                    <span class="na-search-item-title">{{ item.title }}</span>
                    <span v-if="item.badge" class="na-search-item-badge">{{ item.badge }}</span>
                  </div>
                  <p v-if="item.excerpt" class="na-search-item-excerpt" v-html="item.excerpt" />
                  <span class="na-search-item-url">{{ item.url }}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref, nextTick, onMounted, onUnmounted } from 'vue'
import { allBrands } from '@data/brands'
import { regionsData } from '@data/nodes/regions'
import { routesData } from '@data/routes/routes-data'
import { clientsData } from '@data/clients/clients-data'

interface SearchResultItem {
  title: string
  url: string
  excerpt: string
  badge?: string
}

const isOpen = ref(false)
const query = ref('')
const loading = ref(false)
const results = ref<SearchResultItem[]>([])
const engineMode = ref<'pagefind' | 'fallback'>('fallback')
const inputRef = ref<HTMLInputElement | null>(null)
let pagefindApi: any = null

const quickTags = ['光速云', 'IEPL', '香港节点', 'Clash Verge Rev', 'ChatGPT', '套餐对比', '订阅失败']

async function initPagefind() {
  if (pagefindApi) return
  try {
    const pfUrl = '/pagefind/pagefind.js'
    // @ts-ignore runtime dynamic import from built static assets
    const mod = await import(/* @vite-ignore */ pfUrl)
    if (mod && typeof mod.search === 'function') {
      pagefindApi = mod
      engineMode.value = 'pagefind'
    }
  } catch {
    engineMode.value = 'fallback'
  }
}

function runFallbackSearch(q: string): SearchResultItem[] {
  const lower = q.trim().toLowerCase()
  const out: SearchResultItem[] = []

  for (const b of allBrands) {
    const hay = `${b.brandName} ${b.slug} ${b.tagline} ${b.routeTypes.join(' ')} ${b.protocols.join(' ')}`.toLowerCase()
    if (hay.includes(lower)) {
      out.push({
        title: `${b.brandName}｜机场品牌档案`,
        url: `/brands/${b.slug}`,
        excerpt: `${b.tagline}（${b.entrySummary.label}）`,
        badge: b.isPrimaryRecommended ? '第一主推' : '品牌档案',
      })
    }
  }

  for (const r of regionsData) {
    const hay = `${r.name} ${r.englishName} ${r.useCases.join(' ')} ${r.aiAndMediaNotes}`.toLowerCase()
    if (hay.includes(lower)) {
      out.push({
        title: `${r.name}节点（${r.englishName}）`,
        url: r.hasDedicatedGuide ? `/regions/${r.slug}` : '/regions/',
        excerpt: `典型延迟 ${r.typicalLatencyRangeMs} · ${r.useCases[0] || ''}`,
        badge: '地区节点',
      })
    }
  }

  for (const rt of routesData) {
    const hay = `${rt.name} ${rt.shortName} ${rt.summary}`.toLowerCase()
    if (hay.includes(lower)) {
      out.push({
        title: rt.name,
        url: `/routes/${rt.slug === 'enterprise-intranet' ? 'iepl' : rt.slug}`,
        excerpt: rt.summary,
        badge: '线路实验室',
      })
    }
  }

  for (const c of clientsData) {
    const hay = `${c.name} ${c.platforms.join(' ')} ${c.cores.join(' ')} ${c.protocols.join(' ')}`.toLowerCase()
    if (hay.includes(lower)) {
      const target = c.hasDeepGuide ? `/clients/${c.slug}` : `/clients/${c.platforms[0]?.toLowerCase() === 'ios' ? 'ios' : c.platforms[0]?.toLowerCase() || 'windows'}`
      out.push({
        title: `${c.name}（${c.platforms.join(' / ')}）`,
        url: target,
        excerpt: `内核：${c.cores.join(' / ')} · ${c.pricingModel}`,
        badge: '客户端',
      })
    }
  }

  const staticPages: SearchResultItem[] = [
    { title: '光速云深度评测（8000+字旗舰评测）', url: '/reviews/guangsuyun', excerpt: '2020年起运营 · 5份2026-08-19多网实测 · 7档套餐分析', badge: '深度评测' },
    { title: '节点选择助手（交互工具）', url: '/tools/node-selector', excerpt: '按使用地区、用途、客户端与预算筛选推荐', badge: '工具中心' },
    { title: '机场套餐比较器（交互工具）', url: '/tools/package-comparator', excerpt: '横向比较实际付款价格、周期与流量重置机制', badge: '工具中心' },
    { title: '订阅拉取失败与超时诊断', url: '/troubleshooting/subscription-failed', excerpt: '系统时间、DNS与客户端订阅更新排错', badge: '故障诊断' },
  ]

  for (const sp of staticPages) {
    if (`${sp.title} ${sp.excerpt}`.toLowerCase().includes(lower)) {
      out.push(sp)
    }
  }

  return out.slice(0, 12)
}

async function onSearchInput() {
  const q = query.value.trim()
  if (!q) {
    results.value = []
    return
  }
  loading.value = true
  try {
    if (pagefindApi) {
      const res = await pagefindApi.search(q)
      const items = await Promise.all(
        res.results.slice(0, 12).map(async (r: any) => {
          const data = await r.data()
          return {
            title: data.meta?.title || data.url,
            url: data.url.replace(/\.html$/, ''),
            excerpt: data.excerpt || '',
            badge: '站内正文',
          } as SearchResultItem
        }),
      )
      results.value = items
    } else {
      results.value = runFallbackSearch(q)
    }
  } catch {
    results.value = runFallbackSearch(q)
  } finally {
    loading.value = false
  }
}

function applyTag(tag: string) {
  query.value = tag
  onSearchInput()
}

function openModal() {
  isOpen.value = true
  initPagefind()
  nextTick(() => inputRef.value?.focus())
}

function closeModal() {
  isOpen.value = false
}

function handleKeydown(e: KeyboardEvent) {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    if (isOpen.value) closeModal()
    else openModal()
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})
onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<style scoped>
.na-search-trigger-wrap {
  display: inline-flex;
  align-items: center;
}
.na-search-trigger {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  height: 34px;
  padding: 0 0.7rem;
  border-radius: 8px;
  border: 1px solid var(--na-border);
  background: var(--na-surface);
  color: var(--na-muted);
  font-size: 0.8rem;
  cursor: pointer;
  transition: border-color 0.15s ease, color 0.15s ease;
}
.na-search-trigger:hover {
  border-color: var(--na-primary);
  color: var(--na-navy);
}
.na-search-kbd {
  font-family: var(--na-font-mono);
  font-size: 0.7rem;
  padding: 0.1rem 0.35rem;
  border-radius: 4px;
  background: var(--na-surface-alt);
  border: 1px solid var(--na-border);
}
@media (max-width: 1120px) {
  .na-search-trigger-text,
  .na-search-kbd {
    display: none;
  }
}
.na-search-backdrop {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: rgba(16, 27, 42, 0.62);
  backdrop-filter: blur(4px);
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 8vh 1rem 1rem;
}
.na-search-modal {
  width: 100%;
  max-width: 680px;
  background: #FFFFFF;
  border-radius: 14px;
  border: 1px solid var(--na-border);
  box-shadow: 0 24px 56px rgba(16, 42, 67, 0.28);
  overflow: hidden;
}
.na-search-input-row {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.9rem 1.1rem;
  border-bottom: 1px solid var(--na-border);
}
.na-search-input {
  flex: 1;
  border: none;
  outline: none;
  font-size: 0.98rem;
  color: var(--na-navy);
  background: transparent;
}
.na-search-close {
  font-family: var(--na-font-mono);
  font-size: 0.72rem;
  padding: 0.25rem 0.5rem;
  border-radius: 5px;
  border: 1px solid var(--na-border);
  background: var(--na-surface-alt);
  color: var(--na-muted);
  cursor: pointer;
}
.na-search-body {
  max-height: 62vh;
  overflow-y: auto;
  padding: 1rem 1.1rem;
}
.na-search-hint-title {
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--na-muted);
  margin-bottom: 0.6rem;
}
.na-search-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
.na-quick-tag {
  padding: 0.35rem 0.75rem;
  border-radius: 999px;
  border: 1px solid var(--na-border);
  background: var(--na-surface-alt);
  color: var(--na-navy);
  font-size: 0.82rem;
  cursor: pointer;
}
.na-quick-tag:hover {
  border-color: var(--na-primary);
  color: var(--na-primary);
}
.na-search-mode-note {
  margin-top: 1rem;
  font-size: 0.76rem;
  color: var(--na-muted);
  font-family: var(--na-font-mono);
}
.na-search-results {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
}
.na-search-link {
  display: block;
  padding: 0.75rem 0.9rem;
  border-radius: 8px;
  border: 1px solid var(--na-border);
  text-decoration: none;
  color: var(--na-text);
  transition: border-color 0.15s ease, background-color 0.15s ease;
}
.na-search-link:hover {
  border-color: var(--na-primary);
  background: var(--na-bg);
}
.na-search-item-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.5rem;
}
.na-search-item-title {
  font-weight: 700;
  color: var(--na-navy);
  font-size: 0.94rem;
}
.na-search-item-badge {
  font-size: 0.72rem;
  font-family: var(--na-font-mono);
  padding: 0.15rem 0.45rem;
  border-radius: 4px;
  background: var(--na-primary-soft);
  color: var(--na-primary);
  white-space: nowrap;
}
.na-search-item-excerpt {
  margin: 0.35rem 0 0.25rem;
  font-size: 0.82rem;
  color: var(--na-muted);
  line-height: 1.45;
}
.na-search-item-url {
  font-size: 0.74rem;
  font-family: var(--na-font-mono);
  color: var(--na-accent);
}
.na-search-empty {
  text-align: center;
  padding: 1.5rem 0.5rem;
  color: var(--na-muted);
  font-size: 0.9rem;
}
.na-search-empty-actions {
  margin-top: 0.9rem;
  display: flex;
  justify-content: center;
  gap: 1rem;
}
.na-search-empty-actions a {
  color: var(--na-primary);
  font-weight: 600;
}
</style>
