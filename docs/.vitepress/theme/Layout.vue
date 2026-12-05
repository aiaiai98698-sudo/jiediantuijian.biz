<template>
  <Layout :class="pageClass">
    <template #layout-top>
      <div
        v-if="showReadingChrome"
        class="na-read-progress"
        aria-hidden="true"
      >
        <div class="na-read-progress-bar" :style="{ transform: `scaleX(${scrollProgress})` }" />
      </div>
    </template>

    <template #nav-bar-title-before>
      <AtlasLogo :size="26" style="margin-right: 8px;" />
    </template>

    <template #nav-bar-content-before>
      <PagefindSearch />
    </template>

    <template #nav-bar-content-after>
      <a
        class="na-nav-social-link"
        href="https://t.me/XXFF555333"
        target="_blank"
        rel="nofollow noopener noreferrer"
        aria-label="Telegram @XXFF555333"
        title="Telegram @XXFF555333"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" width="20" height="20">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z" />
        </svg>
      </a>
    </template>

    <template #doc-before>
      <div v-if="frontmatter.layout !== 'home'" class="na-doc-meta-bar">
        <nav class="na-breadcrumb" aria-label="面包屑导航">
          <a href="/">首页</a>
          <template v-for="(crumb, idx) in breadcrumbs" :key="crumb.href">
            <span>/</span>
            <a v-if="idx < breadcrumbs.length - 1" :href="crumb.href">{{ crumb.label }}</a>
            <span v-else>{{ crumb.label }}</span>
          </template>
        </nav>
        <div class="na-meta-chips">
          <DataStatusBadge
            v-if="frontmatter.evidenceStatus"
            :status="frontmatter.evidenceStatus"
          />
          <span>核实：{{ formatDate(frontmatter.verifiedAt) }}</span>
          <span>更新：{{ formatDate(frontmatter.updatedAt) }}</span>
          <span v-if="readingMeta" class="na-reading-meta">{{ readingMeta }}</span>
        </div>
      </div>
    </template>

    <template #doc-footer-before>
      <PageFaqAccordion />
    </template>

    <template #doc-after>
      <DocNextSteps v-if="showNextSteps" />
    </template>

    <template #layout-bottom>
      <button
        v-show="showBackToTop"
        type="button"
        class="na-back-to-top"
        aria-label="返回顶部"
        @click="scrollToTop"
      >
        ↑ 返回顶部
      </button>
      <footer class="na-global-footer">
        <div class="na-footer-inner">
          <div>
            <h4>NODE ATLAS｜节点推荐 (jiediantuijian.biz)</h4>
            <p style="font-size: 0.84rem; line-height: 1.6; color: #94B3CE; margin: 0 0 0.7rem;">
              中文专业节点知识、线路实验室、性能数据中心与机场品牌决策平台。坚持商业顺位与客观实测分离，不虚构任何测速数值。
            </p>
            <p style="font-size: 0.8rem; color: #FCD34D; margin: 0;">
              披露：本站部分链接含推广关系，通过链接注册或购买可能为本站带来佣金。
            </p>
          </div>
          <div>
            <h4>知识与数据中心</h4>
            <ul class="na-footer-links">
              <li><a href="/nodes/">节点推荐总指南</a></li>
              <li><a href="/regions/">14 地区节点大全</a></li>
              <li><a href="/routes/">线路技术实验室</a></li>
              <li><a href="/performance/">Dark Observatory 测速中心</a></li>
              <li><a href="/streaming/ai-availability">AI 与流媒体可用性</a></li>
            </ul>
          </div>
          <div>
            <h4>品牌与交互工具</h4>
            <ul class="na-footer-links">
              <li><a href="/brands/">33 家机场品牌数据库</a></li>
              <li><a href="/reviews/guangsuyun">光速云深度评测（主推）</a></li>
              <li><a href="/tools/node-selector">节点选择助手</a></li>
              <li><a href="/tools/package-comparator">机场套餐比较器</a></li>
              <li><a href="/clients/">全平台代理客户端中心</a></li>
            </ul>
          </div>
          <div>
            <h4>编辑规范与联系</h4>
            <ul class="na-footer-links">
              <li><a href="/about/">关于 NODE ATLAS</a></li>
              <li><a href="/about/methodology">评测方法与数据分级</a></li>
              <li><a href="/about/affiliate-disclosure">商业推广透明披露</a></li>
              <li><a href="/about/sitemap">HTML 网站地图</a></li>
              <li><a href="https://t.me/XXFF555333" target="_blank" rel="nofollow noopener">Telegram 联系：@XXFF555333</a></li>
            </ul>
          </div>
        </div>
        <div class="na-footer-bottom">
          <span>© 2026 NODE ATLAS｜节点推荐 · jiediantuijian.biz</span>
          <span>数据更新基准：2026-12-04 · 仅作技术科普与消费参考</span>
        </div>
      </footer>
    </template>
  </Layout>
</template>

<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import DefaultTheme from 'vitepress/theme'
import { useData, useRoute } from 'vitepress'
import AtlasLogo from '../components/AtlasLogo.vue'
import PagefindSearch from '../components/PagefindSearch.vue'
import DataStatusBadge from '../components/DataStatusBadge.vue'
import DocNextSteps from '../components/DocNextSteps.vue'
import PageFaqAccordion from '../components/PageFaqAccordion.vue'

const { Layout } = DefaultTheme
const { frontmatter, page } = useData()
const route = useRoute()

function formatDate(val: unknown): string {
  if (!val) return '2026-12-04'
  const str = String(val)
  return /^\d{4}-\d{2}-\d{2}/.test(str) ? str.slice(0, 10) : str
}

const pageClass = computed(() => {
  const pt = frontmatter.value?.pageType
  if (pt) return `page-${pt}`
  if (frontmatter.value?.layout === 'home') return 'page-home-atlas'
  return 'page-standard-doc'
})

const showReadingChrome = computed(() => {
  return frontmatter.value?.layout !== 'home' && !page.value.isNotFound
})

const showNextSteps = computed(() => {
  if (!showReadingChrome.value) return false
  const p = route.path.replace(/\.html$/, '')
  return !p.startsWith('/tools') && !p.startsWith('/about') && !p.startsWith('/404')
})

const scrollProgress = ref(0)
const showBackToTop = ref(false)
const readingMeta = ref<string | null>(null)

function updateScrollState() {
  const docEl = document.documentElement
  const scrollTop = window.scrollY || docEl.scrollTop || 0
  const maxScroll = Math.max(1, docEl.scrollHeight - window.innerHeight)
  scrollProgress.value = Math.min(1, Math.max(0, scrollTop / maxScroll))
  showBackToTop.value = scrollTop > 600
}

function updateReadingMeta() {
  if (!showReadingChrome.value) {
    readingMeta.value = null
    return
  }
  const el = document.querySelector('.vp-doc')
  if (!el) {
    readingMeta.value = null
    return
  }
  const text = el.textContent || ''
  const hanCount = (text.match(/\p{Script=Han}/gu) || []).length
  if (hanCount >= 3000) {
    const wan = (hanCount / 10000).toFixed(1)
    const mins = Math.max(1, Math.round(hanCount / 500))
    readingMeta.value = `约 ${wan} 万字 · 约 ${mins} 分钟`
  } else {
    readingMeta.value = null
  }
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  updateScrollState()
  nextTick(updateReadingMeta)
  window.addEventListener('scroll', updateScrollState, { passive: true })
  window.addEventListener('resize', updateScrollState, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', updateScrollState)
  window.removeEventListener('resize', updateScrollState)
})

watch(
  () => route.path,
  () => {
    scrollProgress.value = 0
    showBackToTop.value = false
    nextTick(() => {
      updateReadingMeta()
      updateScrollState()
    })
  }
)

const segmentMap: Record<string, string> = {
  nodes: '节点指南',
  regions: '地区节点',
  routes: '线路实验室',
  recommend: '机场推荐',
  brands: '品牌数据库',
  reviews: '深度评测',
  pricing: '套餐价格',
  performance: '测速与数据',
  streaming: 'AI与流媒体',
  clients: '客户端中心',
  protocols: '网络协议',
  tutorials: '使用教程',
  troubleshooting: '故障诊断',
  tools: '工具中心',
  about: '关于与规范',
}

const breadcrumbs = computed(() => {
  const clean = route.path.replace(/\.html$/, '').replace(/\/$/, '')
  const parts = clean.split('/').filter(Boolean)
  return parts.map((part, idx) => ({
    label: idx === parts.length - 1 && page.value.title ? page.value.title : segmentMap[part] || part,
    href: '/' + parts.slice(0, idx + 1).join('/') + (idx === 0 && parts.length > 1 ? '/' : ''),
  }))
})
</script>
