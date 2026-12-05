<template>
  <div class="na-tool-box">
    <div class="na-comp-controls">
      <div class="na-comp-picker">
        <span>选择对比品牌（最多 4 家，支持筛选有完整套餐表的在售品牌）：</span>
        <div class="na-comp-chips">
          <button
            v-for="b in eligibleBrands"
            :key="b.slug"
            type="button"
            class="na-comp-chip"
            :class="{ selected: selectedSlugs.includes(b.slug) }"
            @click="toggleBrand(b.slug)"
          >
            {{ b.brandName }}
          </button>
        </div>
      </div>

      <label class="na-field" style="max-width: 240px;">
        <span>筛选计费方式</span>
        <select v-model="cycleFilter">
          <option value="all">全部计费方式</option>
          <option value="月付">仅看月付</option>
          <option value="年付">仅看年付</option>
          <option value="一次性付费">仅看一次性不限时</option>
        </select>
      </label>
    </div>

    <div v-if="selectedBrands.length === 0" class="na-comp-empty">
      请至少选择 1 个品牌进行套餐横向比较。
    </div>

    <div v-else class="na-comp-table-wrap">
      <table>
        <thead>
          <tr>
            <th>品牌</th>
            <th>商业/完整度</th>
            <th>所选周期参考套餐</th>
            <th>实际付款金额</th>
            <th>月均折算 (仅参考)</th>
            <th>线路资料</th>
            <th>第三方订阅</th>
            <th>节点地区</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="b in selectedBrands" :key="b.slug">
            <td><strong><a :href="`/brands/${b.slug}`">{{ b.brandName }}</a></strong></td>
            <td class="na-num">{{ b.completenessTier }} 级</td>
            <td>
              <template v-if="getMatchedPackages(b).length > 0">
                <div v-for="p in getMatchedPackages(b).slice(0, 3)" :key="p.name + p.billingCycle" class="na-pkg-mini">
                  <strong>{{ p.name }}</strong>（{{ p.billingCycle }} · {{ p.trafficLabel }}）
                </div>
              </template>
              <span v-else class="na-muted-txt">该周期暂无完整记录</span>
            </td>
            <td class="na-num">
              <template v-if="getMatchedPackages(b).length > 0">
                <div v-for="p in getMatchedPackages(b).slice(0, 3)" :key="p.name + p.priceCny">
                  ¥{{ p.priceCny }}（{{ p.billingCycle }}）
                </div>
              </template>
              <span v-else>—</span>
            </td>
            <td class="na-num">
              <template v-if="getMatchedPackages(b).length > 0">
                <div v-for="p in getMatchedPackages(b).slice(0, 3)" :key="p.name + 'avg'">
                  {{ formatMonthlyAvg(p) }}
                </div>
              </template>
              <span v-else>—</span>
            </td>
            <td>{{ b.routeTypes.join(' / ') }}</td>
            <td>
              {{
                b.clientPolicy.supportsThirdPartySub === true
                  ? '支持'
                  : b.clientPolicy.supportsThirdPartySub === false
                    ? '限专属端'
                    : '未明确'
              }}
            </td>
            <td>{{ b.nodeRegions.slice(0, 5).join('、') }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <p class="na-comp-rule-note">
      计价原则：年付折算月价仅作为成本摊销参考，绝不将其展示为支持按月付款；小明 Cloud 365天包为全年总流量，不可按每月重置计算。
    </p>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { activeBrands } from '@data/brands'
import type { BrandProfile, PackageTier } from '@data/types'

const eligibleBrands = activeBrands.filter((b) => b.packages.length > 0)
const selectedSlugs = ref<string[]>(['guangsuyun', 'twilight', 'flycat', 'weituyun'])
const cycleFilter = ref<'all' | '月付' | '年付' | '一次性付费'>('all')

function toggleBrand(slug: string) {
  if (selectedSlugs.value.includes(slug)) {
    selectedSlugs.value = selectedSlugs.value.filter((s) => s !== slug)
  } else if (selectedSlugs.value.length < 4) {
    selectedSlugs.value = [...selectedSlugs.value, slug]
  }
}

const selectedBrands = computed(() =>
  selectedSlugs.value
    .map((s) => eligibleBrands.find((b) => b.slug === s))
    .filter((b): b is BrandProfile => !!b),
)

function getMatchedPackages(b: BrandProfile): PackageTier[] {
  if (cycleFilter.value === 'all') return b.packages
  return b.packages.filter((p) => p.billingCycle === cycleFilter.value)
}

function formatMonthlyAvg(p: PackageTier): string {
  if (p.billingCycle === '月付') return `¥${p.priceCny}/月`
  if (p.billingCycle === '年付') return `折合 ¥${(p.priceCny / 12).toFixed(2)}/月`
  if (p.billingCycle === '季付') return `折合 ¥${(p.priceCny / 3).toFixed(2)}/月`
  return '一次性流量包（按总流量计）'
}
</script>

<style scoped>
.na-tool-box {
  background: var(--na-surface);
  border: 1px solid var(--na-border);
  border-radius: 12px;
  padding: 1.25rem;
  margin: 1rem 0;
}
.na-comp-controls {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
  margin-bottom: 1.15rem;
}
.na-comp-picker span {
  display: block;
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--na-navy);
  margin-bottom: 0.5rem;
}
.na-comp-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}
.na-comp-chip {
  padding: 0.35rem 0.7rem;
  border-radius: 999px;
  border: 1px solid var(--na-border);
  background: var(--na-bg);
  color: var(--na-text);
  font-size: 0.8rem;
  cursor: pointer;
}
.na-comp-chip.selected {
  background: var(--na-navy);
  color: #FFFFFF;
  border-color: var(--na-navy);
  font-weight: 600;
}
.na-field {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  font-size: 0.82rem;
  font-weight: 600;
}
.na-field select {
  padding: 0.5rem 0.65rem;
  border-radius: 8px;
  border: 1px solid var(--na-border-strong);
  background: var(--na-bg);
}
.na-comp-table-wrap {
  overflow-x: auto;
}
.na-pkg-mini {
  font-size: 0.78rem;
  margin-bottom: 0.25rem;
}
.na-muted-txt {
  color: var(--na-muted);
  font-size: 0.8rem;
}
.na-comp-empty {
  padding: 1.5rem;
  text-align: center;
  border: 1px dashed var(--na-border-strong);
  border-radius: 8px;
}
.na-comp-rule-note {
  margin: 0.9rem 0 0;
  font-size: 0.78rem;
  color: var(--na-muted);
}
</style>
