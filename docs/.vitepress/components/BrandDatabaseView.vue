<template>
  <div class="na-brand-db">
    <div class="na-db-controls">
      <div class="na-db-search-row">
        <input
          v-model="search"
          type="search"
          class="na-db-input"
          placeholder="搜索品牌名称、协议（VLESS/Trojan）、优惠码或地区（如 香港/新加坡）..."
        />
        <div class="na-db-view-toggle">
          <button
            type="button"
            :class="{ active: viewMode === 'cards' }"
            @click="viewMode = 'cards'"
          >
            档案视图
          </button>
          <button
            type="button"
            :class="{ active: viewMode === 'table' }"
            @click="viewMode = 'table'"
          >
            数据表视图
          </button>
        </div>
      </div>

      <div class="na-db-filters">
        <select v-model="filterCycle" aria-label="计费周期筛选">
          <option value="">全部计费方式</option>
          <option value="monthly">有月付价格记录</option>
          <option value="annual">有年付价格记录</option>
          <option value="onetime">有一次性不限时套餐</option>
        </select>

        <select v-model="filterRoute" aria-label="线路类型筛选">
          <option value="">全部线路资料</option>
          <option value="IEPL">IEPL 专线</option>
          <option value="IPLC">IPLC 专线</option>
          <option value="BGP">BGP 优化</option>
          <option value="内网">内网穿透/企业内网</option>
        </select>

        <select v-model="filterClient" aria-label="客户端政策筛选">
          <option value="">全部客户端政策</option>
          <option value="thirdparty">明确支持第三方订阅 (Clash等)</option>
          <option value="dedicated-only">仅限专属客户端</option>
        </select>

        <select v-model="filterTier" aria-label="资料完整度筛选">
          <option value="">全部完整度 (A/B/C/D)</option>
          <option value="A">A级（完整套餐+实测/测速）</option>
          <option value="B">B级（完整套餐，部分测试缺）</option>
          <option value="C">C级（仅入门摘要）</option>
          <option value="D">D级（Historical 历史档案）</option>
        </select>

        <select v-model="sortBy" aria-label="排序方式">
          <option value="commercial">按商业展示顺位（主推优先）</option>
          <option value="completeness">按资料完整度与实测证据</option>
          <option value="monthlyAsc">按明确月付入门价（由低到高）</option>
        </select>

        <label class="na-db-checkbox">
          <input v-model="hideHistorical" type="checkbox" />
          <span>隐藏 Historical 历史档案</span>
        </label>
      </div>

      <div class="na-db-summary-bar">
        <span>当前匹配 <strong class="na-num">{{ filteredBrands.length }}</strong> / {{ allBrands.length }} 家品牌档案</span>
        <button v-if="hasActiveFilters" type="button" class="na-reset-link" @click="resetFilters">
          重置所有筛选条件
        </button>
      </div>
    </div>

    <div v-if="filteredBrands.length === 0" class="na-db-empty">
      <p>没有符合当前组合条件的机场品牌档案。</p>
      <button type="button" class="na-btn na-btn-primary" @click="resetFilters">重置筛选并查看全部 33 家</button>
    </div>

    <!-- 卡片视图 -->
    <div v-else-if="viewMode === 'cards'" class="na-brand-grid">
      <article
        v-for="b in filteredBrands"
        :key="b.brandId"
        class="na-brand-card"
        :class="{ 'is-primary': b.isPrimaryRecommended, 'is-historical': b.isHistoricalArchive }"
        :style="{ '--card-accent': b.accentColor }"
      >
        <div class="na-bc-top">
          <div class="na-bc-title-wrap">
            <span class="na-bc-order na-num">
              {{ b.commercialRank ? `推荐 #${b.commercialRank}` : `档案 #${b.archiveOrder}` }}
            </span>
            <h3>
              <a :href="`/brands/${b.slug}`">{{ b.brandName }}</a>
            </h3>
          </div>
          <DataStatusBadge :status="b.evidenceStatus" />
        </div>

        <p class="na-bc-tagline">{{ b.tagline }}</p>

        <dl class="na-bc-specs">
          <div>
            <dt>入门参考</dt>
            <dd class="na-num">{{ b.entrySummary.label }}</dd>
          </div>
          <div>
            <dt>线路/协议</dt>
            <dd>{{ b.routeTypes[0] }} · {{ b.protocols.join('/') }}</dd>
          </div>
          <div>
            <dt>订阅方式</dt>
            <dd>
              {{
                b.clientPolicy.supportsThirdPartySub === true
                  ? '支持第三方订阅'
                  : b.clientPolicy.supportsThirdPartySub === false
                    ? '仅限专属客户端'
                    : '未明确'
              }}
            </dd>
          </div>
        </dl>

        <div class="na-bc-actions">
          <a :href="`/brands/${b.slug}`" class="na-btn na-btn-primary">查看完整档案</a>
          <a
            :href="b.promotionUrl"
            target="_blank"
            rel="nofollow sponsored noopener"
            class="na-btn na-btn-outline"
          >
            {{ b.isHistoricalArchive ? '历史入口' : '注册入口 ↗' }}
          </a>
        </div>
      </article>
    </div>

    <!-- 数据表视图 -->
    <div v-else class="na-db-table-wrap">
      <table>
        <thead>
          <tr>
            <th>品牌</th>
            <th>顺位/档案</th>
            <th>资料完整度</th>
            <th>入门参考</th>
            <th>线路资料</th>
            <th>第三方订阅</th>
            <th>证据状态</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="b in filteredBrands" :key="b.brandId">
            <td><strong><a :href="`/brands/${b.slug}`">{{ b.brandName }}</a></strong></td>
            <td class="na-num">{{ b.commercialRank ? `商业 #${b.commercialRank}` : `档案 #${b.archiveOrder}` }}</td>
            <td class="na-num">{{ b.completenessTier }} 级</td>
            <td class="na-num">{{ b.entrySummary.label }}</td>
            <td>{{ b.routeTypes.join(' / ') }}</td>
            <td>
              {{
                b.clientPolicy.supportsThirdPartySub === true
                  ? '支持'
                  : b.clientPolicy.supportsThirdPartySub === false
                    ? '限自研端'
                    : '未明确'
              }}
            </td>
            <td><DataStatusBadge :status="b.evidenceStatus" /></td>
            <td><a :href="`/brands/${b.slug}`">详情 →</a></td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { allBrands } from '@data/brands'
import DataStatusBadge from './DataStatusBadge.vue'

const search = ref('')
const viewMode = ref<'cards' | 'table'>('cards')
const filterCycle = ref('')
const filterRoute = ref('')
const filterClient = ref('')
const filterTier = ref('')
const sortBy = ref<'commercial' | 'completeness' | 'monthlyAsc'>('commercial')
const hideHistorical = ref(false)

onMounted(() => {
  const q = new URLSearchParams(window.location.search).get('q')
  if (q && q.trim()) {
    search.value = q.trim()
  }
})

const hasActiveFilters = computed(
  () =>
    !!(
      search.value.trim() ||
      filterCycle.value ||
      filterRoute.value ||
      filterClient.value ||
      filterTier.value ||
      hideHistorical.value
    ),
)

function resetFilters() {
  search.value = ''
  filterCycle.value = ''
  filterRoute.value = ''
  filterClient.value = ''
  filterTier.value = ''
  hideHistorical.value = false
  sortBy.value = 'commercial'
}

const filteredBrands = computed(() => {
  const q = search.value.trim().toLowerCase()
  const tierWeight: Record<string, number> = { A: 4, B: 3, C: 2, D: 1 }

  const list = allBrands.filter((b) => {
    if (hideHistorical.value && b.isHistoricalArchive) return false
    if (filterTier.value && b.completenessTier !== filterTier.value) return false
    if (filterCycle.value === 'monthly' && b.entrySummary.monthlyMinPriceCny === null) return false
    if (filterCycle.value === 'annual' && b.entrySummary.annualTotalPriceCny === null) return false
    if (filterCycle.value === 'onetime' && b.entrySummary.oneTimeMinPriceCny === null) return false
    if (filterRoute.value && !b.routeTypes.join(' ').includes(filterRoute.value)) return false
    if (filterClient.value === 'thirdparty' && b.clientPolicy.supportsThirdPartySub !== true) return false
    if (filterClient.value === 'dedicated-only' && b.clientPolicy.supportsThirdPartySub !== false) return false

    if (q) {
      const hay = [
        b.brandName,
        b.slug,
        b.tagline,
        b.promotionCode || '',
        ...b.protocols,
        ...b.routeTypes,
        ...b.nodeRegions,
      ]
        .join(' ')
        .toLowerCase()
      if (!hay.includes(q)) return false
    }
    return true
  })

  return [...list].sort((a, b) => {
    if (sortBy.value === 'completeness') {
      const diff = (tierWeight[b.completenessTier] || 0) - (tierWeight[a.completenessTier] || 0)
      if (diff !== 0) return diff
      return (b.speedSnapshotId ? 1 : 0) - (a.speedSnapshotId ? 1 : 0)
    }
    if (sortBy.value === 'monthlyAsc') {
      const pa = a.entrySummary.monthlyMinPriceCny ?? 99999
      const pb = b.entrySummary.monthlyMinPriceCny ?? 99999
      return pa - pb
    }
    const ra = a.commercialRank ?? 999
    const rb = b.commercialRank ?? 999
    if (ra !== rb) return ra - rb
    return a.archiveOrder - b.archiveOrder
  })
})
</script>

<style scoped>
.na-db-controls {
  background: var(--na-surface);
  border: 1px solid var(--na-border);
  border-radius: 12px;
  padding: 1rem;
  margin-bottom: 1.25rem;
}
.na-db-search-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: 0.85rem;
}
.na-db-input {
  flex: 1;
  min-width: 240px;
  padding: 0.6rem 0.85rem;
  border-radius: 8px;
  border: 1px solid var(--na-border-strong);
  font-size: 0.92rem;
  color: var(--na-navy);
  background: var(--na-bg);
}
.na-db-view-toggle {
  display: inline-flex;
  border: 1px solid var(--na-border-strong);
  border-radius: 8px;
  overflow: hidden;
}
.na-db-view-toggle button {
  padding: 0.5rem 0.9rem;
  border: none;
  background: var(--na-surface);
  color: var(--na-muted);
  font-size: 0.84rem;
  cursor: pointer;
}
.na-db-view-toggle button.active {
  background: var(--na-navy);
  color: #FFFFFF;
  font-weight: 600;
}
.na-db-filters {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(175px, 1fr));
  gap: 0.6rem;
  align-items: center;
}
.na-db-filters select {
  padding: 0.5rem 0.65rem;
  border-radius: 8px;
  border: 1px solid var(--na-border);
  background: var(--na-surface);
  color: var(--na-text);
  font-size: 0.82rem;
}
.na-db-checkbox {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.82rem;
  color: var(--na-text);
  cursor: pointer;
}
.na-db-summary-bar {
  margin-top: 0.85rem;
  padding-top: 0.75rem;
  border-top: 1px solid var(--na-border);
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.84rem;
  color: var(--na-muted);
}
.na-reset-link {
  background: none;
  border: none;
  color: var(--na-primary);
  font-weight: 600;
  cursor: pointer;
  text-decoration: underline;
}
.na-brand-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1rem;
}
.na-brand-card {
  background: var(--na-surface);
  border: 1px solid var(--na-border);
  border-top: 3px solid var(--card-accent, #176B87);
  border-radius: 10px;
  padding: 1.05rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 0.75rem;
}
.na-brand-card.is-primary {
  box-shadow: 0 10px 26px rgba(23, 107, 135, 0.14);
  background: linear-gradient(180deg, #FFFFFF 0%, #F2F9FC 100%);
}
.na-brand-card.is-historical {
  opacity: 0.86;
}
.na-bc-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 0.5rem;
}
.na-bc-order {
  font-size: 0.72rem;
  color: var(--na-primary);
  font-weight: 700;
}
.na-bc-title-wrap h3 {
  margin: 0.15rem 0 0 !important;
  font-size: 1.15rem !important;
  border: none !important;
  padding: 0 !important;
}
.na-bc-title-wrap h3 a {
  color: var(--na-navy);
  text-decoration: none;
}
.na-bc-title-wrap h3 a:hover {
  color: var(--na-primary);
}
.na-bc-tagline {
  margin: 0;
  font-size: 0.84rem;
  color: var(--na-muted);
  line-height: 1.5;
}
.na-bc-specs {
  margin: 0;
  padding: 0.65rem 0.75rem;
  border-radius: 8px;
  background: var(--na-bg);
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  font-size: 0.8rem;
}
.na-bc-specs > div {
  display: flex;
  justify-content: space-between;
  gap: 0.5rem;
}
.na-bc-specs dt {
  color: var(--na-muted);
  white-space: nowrap;
}
.na-bc-specs dd {
  margin: 0;
  color: var(--na-navy);
  font-weight: 600;
  text-align: right;
}
.na-bc-actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.5rem;
}
.na-bc-actions .na-btn {
  padding: 0.48rem 0.6rem;
  font-size: 0.82rem;
}
.na-db-empty {
  text-align: center;
  padding: 2.5rem 1rem;
  background: var(--na-surface);
  border: 1px dashed var(--na-border-strong);
  border-radius: 12px;
}
.na-db-table-wrap {
  overflow-x: auto;
  background: var(--na-surface);
  border-radius: 10px;
  border: 1px solid var(--na-border);
}
</style>
