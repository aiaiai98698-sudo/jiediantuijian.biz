<template>
  <div class="na-tool-box">
    <div class="na-tool-form-grid">
      <label class="na-field">
        <span>所在地区（国内宽带区域）</span>
        <select v-model="userRegion">
          <option value="south">华南（广东/广西/福建等）</option>
          <option value="east">华东（江浙沪/安徽/山东）</option>
          <option value="north">华北/东北/中西部</option>
        </select>
      </label>

      <label class="na-field">
        <span>主要用途</span>
        <select v-model="purpose">
          <option value="office">日常办公 / 邮件 / 文档</option>
          <option value="ai">AI 工具（ChatGPT / Claude / Gemini）</option>
          <option value="streaming">流媒体（Netflix / Disney+ / 4K）</option>
          <option value="dev">开发拉取 / GitHub / SSH</option>
          <option value="light">轻度低频备用（不过期优先）</option>
        </select>
      </label>

      <label class="na-field">
        <span>常用设备平台</span>
        <select v-model="device">
          <option value="Windows">Windows</option>
          <option value="macOS">macOS</option>
          <option value="iOS">iPhone / iPad (iOS)</option>
          <option value="Android">Android</option>
          <option value="OpenWrt">OpenWrt 软路由</option>
        </select>
      </label>

      <label class="na-field">
        <span>客户端接入偏好</span>
        <select v-model="clientPref">
          <option value="thirdparty">必须支持 Clash / Shadowrocket 等第三方订阅</option>
          <option value="dedicated">接受专属客户端登录即用（免配置）</option>
          <option value="any">都可以</option>
        </select>
      </label>

      <label class="na-field">
        <span>预算区间</span>
        <select v-model="budget">
          <option value="low-annual">百元以内年付（约 ¥80–120/年）</option>
          <option value="monthly-25">常规月付（¥15–35/月）</option>
          <option value="high-traffic">大流量月付（¥40–180/月，300GB+）</option>
          <option value="onetime">一次性不限时流量包</option>
        </select>
      </label>

      <label class="na-field">
        <span>对延迟/线路要求</span>
        <select v-model="latencyNeed">
          <option value="low">低延迟 / 专线优先（IEPL/IPLC）</option>
          <option value="balanced">均衡即可</option>
        </select>
      </label>
    </div>

    <div class="na-tool-result">
      <div class="na-tr-head">
        <h3>分析建议（基于本库已录入静态资料，非实时节点监控）</h3>
        <button type="button" class="na-btn na-btn-outline" @click="reset">重置条件</button>
      </div>

      <div class="na-tr-advice">
        <div class="na-advice-card">
          <span class="na-advice-tag">建议优先测试地区</span>
          <strong>{{ recommendedRegions.join(' · ') }}</strong>
          <p>{{ regionReason }}</p>
        </div>
        <div class="na-advice-card">
          <span class="na-advice-tag">建议优先关注线路与客户端</span>
          <strong>{{ routeAdvice }}</strong>
          <p>{{ clientAdvice }}</p>
        </div>
      </div>

      <h4 style="margin-top: 1.1rem;">匹配当前条件的在售品牌档案（{{ matchedBrands.length }} 家）</h4>
      <div v-if="matchedBrands.length === 0" class="na-tr-empty">
        当前数据库记录的公开字段中，没有同时满足您全部严格条件（特别是明确第三方订阅 + 当前预算档）的完整档案。建议放宽客户端偏好或预算周期后再试。
      </div>
      <div v-else class="na-tr-list">
        <article v-for="b in matchedBrands" :key="b.brandId" class="na-tr-card">
          <div class="na-tr-card-top">
            <strong>
              <a :href="`/brands/${b.slug}`">{{ b.brandName }}</a>
              <span v-if="b.isPrimaryRecommended" class="na-tag-primary">第一主推</span>
            </strong>
            <DataStatusBadge :status="b.evidenceStatus" />
          </div>
          <div class="na-tr-card-meta">
            <span>参考入门：<strong class="na-num">{{ b.entrySummary.label }}</strong></span>
            <span>线路：{{ b.routeTypes.join(' / ') }}</span>
            <span>客户端：{{ b.clientPolicy.thirdPartyNote }}</span>
          </div>
          <div class="na-tr-card-links">
            <a :href="`/brands/${b.slug}`">查看品牌档案</a>
            <a :href="b.promotionUrl" target="_blank" rel="nofollow sponsored noopener">注册入口 ↗</a>
          </div>
        </article>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { activeBrands } from '@data/brands'
import DataStatusBadge from '../DataStatusBadge.vue'

const userRegion = ref<'south' | 'east' | 'north'>('south')
const purpose = ref<'office' | 'ai' | 'streaming' | 'dev' | 'light'>('office')
const device = ref('Windows')
const clientPref = ref<'thirdparty' | 'dedicated' | 'any'>('thirdparty')
const budget = ref<'low-annual' | 'monthly-25' | 'high-traffic' | 'onetime'>('monthly-25')
const latencyNeed = ref<'low' | 'balanced'>('low')

function reset() {
  userRegion.value = 'south'
  purpose.value = 'office'
  device.value = 'Windows'
  clientPref.value = 'thirdparty'
  budget.value = 'monthly-25'
  latencyNeed.value = 'low'
}

const recommendedRegions = computed(() => {
  if (purpose.value === 'ai') return ['新加坡', '日本', '美国']
  if (purpose.value === 'streaming') return ['香港', '日本', '新加坡', '美国']
  if (purpose.value === 'dev') return ['香港', '日本', '新加坡']
  if (userRegion.value === 'north') return ['日本', '韩国', '香港']
  return ['香港', '新加坡', '日本']
})

const regionReason = computed(() => {
  if (purpose.value === 'ai') {
    return 'ChatGPT / Gemini 对香港节点存在区域限制（实测常仅限 App 或失败），优先选新加坡、日本或美国节点。'
  }
  if (userRegion.value === 'north') {
    return '北方宽带直连华南入口需多走内陆骨干跳数，日本/韩国海缆或三网 BGP 专线延迟相对更有优势。'
  }
  return '华南与华东至香港/新加坡物理距离近，专线延迟通常在 20–60ms 区间，兼顾响应与吞吐。'
})

const routeAdvice = computed(() =>
  latencyNeed.value === 'low' ? '优先 IEPL / IPLC 专线或三网精品 BGP 入口' : '中转或专线均可选，关注实际晚高峰表现',
)

const clientAdvice = computed(() => {
  if (device.value === 'OpenWrt') return '软路由环境需选择支持 Clash/Mihomo 第三方订阅的品牌（如支持 OpenClash / Nikki / PassWall2）。'
  if (device.value === 'iOS') return 'iOS 支持第三方订阅推荐 Shadowrocket/Karing/Hiddify；若用专属端则需官网下载。'
  if (clientPref.value === 'thirdparty') return '建议搭配 Clash Verge Rev、FlClash 或 v2rayN 导入第三方订阅。'
  return '若不想配置规则，可选择提供全平台自研一键客户端的品牌。'
})

const matchedBrands = computed(() => {
  return activeBrands
    .filter((b) => {
      if (clientPref.value === 'thirdparty' && b.clientPolicy.supportsThirdPartySub !== true) return false
      if (clientPref.value === 'dedicated' && !b.clientPolicy.hasDedicatedClient) return false
      if (device.value === 'OpenWrt' && b.clientPolicy.supportsThirdPartySub === false && !b.clientPolicy.thirdPartyNote.includes('软路由')) return false
      if (budget.value === 'low-annual' && b.entrySummary.annualTotalPriceCny === null && (b.entrySummary.annualizedEstimateCnyPerMonth ?? 99) > 15) return false
      if (budget.value === 'monthly-25' && (b.entrySummary.monthlyMinPriceCny === null || b.entrySummary.monthlyMinPriceCny > 35)) return false
      if (budget.value === 'high-traffic' && !b.packages.some((p) => (p.trafficGb ?? 0) >= 300 && p.billingCycle === '月付')) return false
      if (budget.value === 'onetime' && b.entrySummary.oneTimeMinPriceCny === null) return false
      if (latencyNeed.value === 'low' && !b.routeTypes.some((r) => /IEPL|IPLC|专线|BGP/.test(r))) return false
      return true
    })
    .sort((a, b) => (a.commercialRank ?? 999) - (b.commercialRank ?? 999))
    .slice(0, 6)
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
.na-tool-form-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 0.85rem;
  padding-bottom: 1.15rem;
  border-bottom: 1px solid var(--na-border);
}
.na-field {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  font-size: 0.82rem;
  color: var(--na-navy);
  font-weight: 600;
}
.na-field select {
  padding: 0.55rem 0.65rem;
  border-radius: 8px;
  border: 1px solid var(--na-border-strong);
  background: var(--na-bg);
  color: var(--na-text);
  font-weight: 400;
}
.na-tr-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 0.6rem;
  margin-top: 1rem;
}
.na-tr-head h3 {
  margin: 0 !important;
  font-size: 1.08rem !important;
}
.na-tr-advice {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.85rem;
  margin-top: 0.85rem;
}
.na-advice-card {
  padding: 0.9rem;
  border-radius: 8px;
  background: var(--na-bg);
  border: 1px solid var(--na-border);
}
.na-advice-tag {
  display: block;
  font-size: 0.72rem;
  color: var(--na-primary);
  font-weight: 700;
  margin-bottom: 0.25rem;
}
.na-advice-card p {
  margin: 0.35rem 0 0;
  font-size: 0.82rem;
  color: var(--na-muted);
  line-height: 1.5;
}
.na-tr-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 0.85rem;
}
.na-tr-card {
  padding: 0.9rem;
  border-radius: 8px;
  border: 1px solid var(--na-border);
  background: var(--na-bg);
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
.na-tr-card-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.4rem;
}
.na-tag-primary {
  margin-left: 0.4rem;
  font-size: 0.7rem;
  padding: 0.1rem 0.4rem;
  border-radius: 4px;
  background: var(--na-navy);
  color: #39C5D8;
}
.na-tr-card-meta {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  font-size: 0.8rem;
  color: var(--na-muted);
}
.na-tr-card-links {
  margin-top: auto;
  display: flex;
  gap: 0.9rem;
  font-size: 0.82rem;
  font-weight: 600;
}
.na-tr-empty {
  padding: 1.25rem;
  border-radius: 8px;
  background: rgba(232, 163, 74, 0.1);
  border: 1px solid rgba(232, 163, 74, 0.35);
  font-size: 0.86rem;
}
@media (max-width: 720px) {
  .na-tr-advice {
    grid-template-columns: 1fr;
  }
}
</style>
