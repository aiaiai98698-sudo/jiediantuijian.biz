<template>
  <div class="na-tool-box">
    <div class="na-calc-grid">
      <label class="na-field">
        <span>每月使用天数（天）</span>
        <input v-model.number="daysPerMonth" type="number" min="1" max="31" />
      </label>

      <label class="na-field">
        <span>日均视频观看时长（小时）</span>
        <input v-model.number="videoHours" type="number" min="0" max="24" step="0.5" />
      </label>

      <label class="na-field">
        <span>主要视频画质</span>
        <select v-model="videoQuality">
          <option value="720p">720p 高清（约 1.2 GB/小时）</option>
          <option value="1080p">1080p 全高清（约 2.6 GB/小时）</option>
          <option value="4k">4K 超清（约 7.2 GB/小时）</option>
        </select>
      </label>

      <label class="na-field">
        <span>日均网页/AI/办公流量（GB）</span>
        <input v-model.number="dailyWebGb" type="number" min="0" max="50" step="0.2" />
      </label>

      <label class="na-field">
        <span>每周大型下载/镜像/备份（GB）</span>
        <input v-model.number="weeklyDownloadGb" type="number" min="0" max="500" step="1" />
      </label>

      <label class="na-field">
        <span>目标节点平均倍率</span>
        <select v-model.number="multiplier">
          <option :value="1">1x 标准倍率（主流专线）</option>
          <option :value="1.5">1.5x 倍率</option>
          <option :value="2">2x 高倍率特殊节点</option>
        </select>
      </label>
    </div>

    <div class="na-calc-output">
      <div class="na-calc-metric">
        <span>估算实际净流量</span>
        <strong class="na-num">{{ rawMonthlyGb.toFixed(1) }} GB / 月</strong>
      </div>
      <div class="na-calc-metric is-highlight">
        <span>计入倍率与 15% 冗余建议套餐</span>
        <strong class="na-num">{{ recommendedGb.toFixed(0) }} GB / 月</strong>
      </div>
      <div class="na-calc-metric">
        <span>对应建议档位</span>
        <strong>{{ tierLabel }}</strong>
      </div>
    </div>

    <div class="na-calc-matches">
      <h4>数据库内满足 ≥ {{ Math.round(recommendedGb) }} GB/月 的代表套餐</h4>
      <div v-if="matchedTiers.length === 0" class="na-muted">
        您的月流量估算超过 1500GB，建议查看 <a href="/brands/xiaoming-cloud">小明 Cloud（3000GB 档）</a> 或 <a href="/brands/yinxingren">隐形人（1.6TB 档）</a> 并先月付验证实际承载能力。
      </div>
      <ul v-else>
        <li v-for="item in matchedTiers" :key="item.brandSlug + item.pkgName">
          <a :href="`/brands/${item.brandSlug}`"><strong>{{ item.brandName }}</strong></a> —
          {{ item.pkgName }}（{{ item.billingCycle }} ¥{{ item.priceCny }} · {{ item.trafficLabel }}）
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { activeBrands } from '@data/brands'

const daysPerMonth = ref(30)
const videoHours = ref(1.5)
const videoQuality = ref<'720p' | '1080p' | '4k'>('1080p')
const dailyWebGb = ref(0.8)
const weeklyDownloadGb = ref(5)
const multiplier = ref(1)

const qualityMap = {
  '720p': 1.2,
  '1080p': 2.6,
  '4k': 7.2,
}

const rawMonthlyGb = computed(() => {
  const days = Math.max(1, Math.min(31, Number(daysPerMonth.value) || 0))
  const vGb = (Number(videoHours.value) || 0) * qualityMap[videoQuality.value] * days
  const wGb = (Number(dailyWebGb.value) || 0) * days
  const dGb = (Number(weeklyDownloadGb.value) || 0) * 4.3
  return vGb + wGb + dGb
})

const recommendedGb = computed(() => rawMonthlyGb.value * multiplier.value * 1.15)

const tierLabel = computed(() => {
  const g = recommendedGb.value
  if (g <= 69) return '轻量入门档（60–70 GB/月）'
  if (g <= 170) return '主力标准档（120–170 GB/月）'
  if (g <= 350) return '进阶影音档（250–350 GB/月）'
  if (g <= 600) return '重度工作档（500–600 GB/月）'
  return '超大流量档（900 GB–1.5 TB+/月）'
})

const matchedTiers = computed(() => {
  const need = recommendedGb.value
  const out: Array<{
    brandName: string
    brandSlug: string
    pkgName: string
    billingCycle: string
    priceCny: number
    trafficLabel: string
  }> = []

  for (const b of activeBrands) {
    const match = b.packages.find(
      (p) =>
        (p.billingCycle === '月付' || p.billingCycle === '年付') &&
        !p.trafficResetCycle.includes('1年总流量') &&
        p.trafficGb !== null &&
        p.trafficGb >= need,
    )
    if (match) {
      out.push({
        brandName: b.brandName,
        brandSlug: b.slug,
        pkgName: match.name,
        billingCycle: match.billingCycle,
        priceCny: match.priceCny,
        trafficLabel: match.trafficLabel,
      })
    }
  }
  return out.slice(0, 6)
})
</script>

<style scoped>
.na-tool-box {
  background: var(--na-surface);
  border: 1px solid var(--na-border);
  border-radius: 12px;
  padding: 1.25rem;
  margin: 1rem 0;
}
.na-calc-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
  gap: 0.85rem;
}
.na-field {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--na-navy);
}
.na-field input,
.na-field select {
  padding: 0.55rem 0.7rem;
  border-radius: 8px;
  border: 1px solid var(--na-border-strong);
  background: var(--na-bg);
  color: var(--na-text);
  font-weight: 400;
}
.na-calc-output {
  margin-top: 1.2rem;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.85rem;
}
.na-calc-metric {
  padding: 0.9rem;
  border-radius: 10px;
  background: var(--na-bg);
  border: 1px solid var(--na-border);
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}
.na-calc-metric.is-highlight {
  background: var(--na-navy);
  color: #FFFFFF;
}
.na-calc-metric.is-highlight span {
  color: #93C5FD;
}
.na-calc-metric span {
  font-size: 0.76rem;
  color: var(--na-muted);
}
.na-calc-metric strong {
  font-size: 1.15rem;
}
.na-calc-matches {
  margin-top: 1.1rem;
  padding-top: 1rem;
  border-top: 1px solid var(--na-border);
}
.na-calc-matches h4 {
  margin: 0 0 0.6rem;
}
.na-calc-matches ul {
  margin: 0;
  padding-left: 1.2rem;
  font-size: 0.88rem;
  line-height: 1.7;
}
@media (max-width: 720px) {
  .na-calc-output {
    grid-template-columns: 1fr;
  }
}
</style>
