<template>
  <div class="na-reg-brands">
    <p class="na-reg-tip">
      以下列表严格读取自本库 33 家品牌已录入的地区覆盖资料（共计 <strong class="na-num">{{ matched.length }}</strong> 家明确提及「{{ regionName }}」）。地区覆盖资料不代表实时在线节点数量。
    </p>
    <div v-if="matched.length === 0" class="na-reg-empty">
      当前数据库暂无明确单独标注「{{ regionName }}」的品牌档案，部分品牌可能归类在“东南亚/欧美等地区”泛称中。
    </div>
    <div v-else class="na-reg-grid">
      <a v-for="b in matched" :key="b.slug" :href="`/brands/${b.slug}`" class="na-reg-card">
        <div class="na-rc-top">
          <strong>{{ b.brandName }}</strong>
          <DataStatusBadge :status="b.evidenceStatus" />
        </div>
        <div class="na-rc-sub na-num">{{ b.entrySummary.label }}</div>
        <div class="na-rc-route">{{ b.routeTypes[0] }}</div>
      </a>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { allBrands } from '@data/brands'
import DataStatusBadge from './DataStatusBadge.vue'

const props = defineProps<{ regionName: string }>()

const matched = computed(() =>
  allBrands.filter((b) => {
    if (props.regionName === '欧洲') {
      return b.nodeRegions.some((r) => ['英国', '德国', '法国', '欧洲'].some((k) => r.includes(k)))
    }
    return b.nodeRegions.some((r) => r.includes(props.regionName))
  }),
)
</script>

<style scoped>
.na-reg-tip {
  font-size: 0.86rem;
  color: var(--na-muted);
}
.na-reg-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
  gap: 0.75rem;
  margin-top: 0.75rem;
}
.na-reg-card {
  padding: 0.8rem 0.9rem;
  border-radius: 8px;
  border: 1px solid var(--na-border);
  background: var(--na-surface);
  text-decoration: none;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}
.na-reg-card:hover {
  border-color: var(--na-primary);
}
.na-rc-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.4rem;
}
.na-rc-top strong {
  color: var(--na-navy);
}
.na-rc-sub {
  font-size: 0.8rem;
  color: var(--na-text);
}
.na-rc-route {
  font-size: 0.76rem;
  color: var(--na-muted);
}
.na-reg-empty {
  padding: 1rem;
  border: 1px dashed var(--na-border-strong);
  border-radius: 8px;
  font-size: 0.86rem;
  color: var(--na-muted);
}
</style>
