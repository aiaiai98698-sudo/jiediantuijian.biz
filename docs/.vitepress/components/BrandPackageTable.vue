<template>
  <section class="na-pkg-section">
    <div v-if="brand.packages.length > 0">
      <div class="na-pkg-table-wrap">
        <table>
          <thead>
            <tr>
              <th>套餐名称</th>
              <th>计费方式</th>
              <th>实际付款 (CNY)</th>
              <th>流量规格</th>
              <th>流量重置周期</th>
              <th>备注</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="pkg in brand.packages" :key="pkg.name + pkg.billingCycle + pkg.priceCny">
              <td><strong>{{ pkg.name }}</strong></td>
              <td>{{ pkg.billingCycle }}</td>
              <td class="na-num">¥{{ pkg.priceCny }}</td>
              <td class="na-num">{{ pkg.trafficLabel }}</td>
              <td>{{ pkg.trafficResetCycle }}</td>
              <td>{{ pkg.note || '—' }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div v-else class="na-pkg-missing">
      <strong>套餐表状态：暂缺完整在售套餐价格表</strong>
      <p>
        当前原始资料仅记载入门参考规格（{{ brand.entrySummary.label }}），未提供完整全周期付款金额表，故不自动推算或伪造年付/月付实际付款金额。
      </p>
    </div>

    <div v-if="brand.historicalPackages && brand.historicalPackages.length > 0" class="na-pkg-historical">
      <h4>历史归档套餐记录（仅作历史溯源，不作现行在售依据）</h4>
      <table>
        <thead>
          <tr>
            <th>历史套餐名称</th>
            <th>计费方式</th>
            <th>历史价格 (CNY)</th>
            <th>流量</th>
            <th>流量周期</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="hp in brand.historicalPackages" :key="hp.name + hp.billingCycle + hp.priceCny">
            <td>{{ hp.name }}</td>
            <td>{{ hp.billingCycle }}</td>
            <td class="na-num">¥{{ hp.priceCny }}</td>
            <td class="na-num">{{ hp.trafficLabel }}</td>
            <td>{{ hp.trafficResetCycle }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { getBrandBySlug } from '@data/brands'

const props = defineProps<{ brandSlug: string }>()
const brand = computed(() => getBrandBySlug(props.brandSlug)!)
</script>

<style scoped>
.na-pkg-missing {
  padding: 1rem 1.15rem;
  border-radius: 8px;
  background: rgba(232, 163, 74, 0.1);
  border: 1px solid rgba(232, 163, 74, 0.38);
  margin: 0.75rem 0;
}
.na-pkg-missing p {
  margin: 0.4rem 0 0;
  font-size: 0.88rem;
  color: var(--na-text);
}
.na-pkg-historical {
  margin-top: 1.25rem;
  padding-top: 1rem;
  border-top: 1px dashed var(--na-border-strong);
}
.na-pkg-historical h4 {
  color: #9A5B0F;
  margin-bottom: 0.6rem;
}
</style>
