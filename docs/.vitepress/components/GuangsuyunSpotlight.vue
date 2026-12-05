<template>
  <section class="na-gsy-spotlight" :class="{ 'is-compact': compact }">
    <div class="na-gsy-top">
      <div class="na-gsy-badges">
        <span class="na-gsy-flag">本站第一主推品牌</span>
        <DataStatusBadge status="Measured Data" label="含 2026-08-19 多网实测" />
      </div>
      <span class="na-gsy-since">资料记载 2020 年起运营</span>
    </div>

    <div class="na-gsy-body">
      <div class="na-gsy-main">
        <h3 class="na-gsy-title">
          <a href="/brands/guangsuyun">{{ brand.brandName }}</a>
          <span class="na-gsy-sub">IEPL + 企业内网专线 · VLESS / Shadowsocks · 支持 Clash &amp; Shadowrocket</span>
        </h3>
        <p class="na-gsy-desc">
          套餐涵盖 <strong>¥99/年（69GB/月）</strong>、<strong>¥25/月（168GB/月）</strong> 及 <strong>¥147 一次性 247GB 永久包</strong>；拥有 2026-08-11 单点测速与 2026-08-19 长沙电信/广西移动/河北联通/珠海联通 5 份 MiaoKo 实测图。
        </p>

        <div class="na-gsy-metrics">
          <div class="na-metric-box">
            <span class="na-metric-label">年付入门</span>
            <strong class="na-metric-val na-num">¥99 / 年</strong>
            <span class="na-metric-sub">69GB/月 · 折约 ¥8.25/月</span>
          </div>
          <div class="na-metric-box">
            <span class="na-metric-label">月付入门</span>
            <strong class="na-metric-val na-num">¥25 / 月</strong>
            <span class="na-metric-sub">168GB/月 · 全球 IPLC 标注</span>
          </div>
          <div class="na-metric-box">
            <span class="na-metric-label">一次性不限时</span>
            <strong class="na-metric-val na-num">¥147</strong>
            <span class="na-metric-sub">247GB · 不过期</span>
          </div>
          <div class="na-metric-box">
            <span class="na-metric-label">新人优惠码</span>
            <strong class="na-metric-val na-num na-code">{{ brand.promotionCode }}</strong>
            <span class="na-metric-sub">具体折扣以官网结算为准</span>
          </div>
        </div>
      </div>

      <div class="na-gsy-actions">
        <a
          :href="brand.promotionUrl"
          target="_blank"
          rel="nofollow sponsored noopener"
          class="na-btn na-btn-accent na-gsy-cta"
        >
          前往光速云注册入口 →
        </a>
        <div class="na-gsy-sec-links">
          <a href="/reviews/guangsuyun" class="na-btn na-btn-outline">阅读 8,000+ 字深度评测</a>
          <a href="/pricing/guangsuyun-plans" class="na-btn na-btn-outline">查看 7 档套餐精算</a>
        </div>
      </div>
    </div>

    <p class="na-gsy-disclosure">
      商业透明披露：光速云为本站第一商业主推品牌，商业顺位不等于所有测试维度客观测速第一；本站部分链接含推广关系，通过链接注册或购买可能为本站带来佣金。
    </p>
  </section>
</template>

<script setup lang="ts">
import { primaryBrand } from '@data/brands'
import DataStatusBadge from './DataStatusBadge.vue'

withDefaults(defineProps<{ compact?: boolean }>(), {
  compact: false,
})

const brand = primaryBrand
</script>

<style scoped>
.na-gsy-spotlight {
  margin: 1.5rem 0;
  padding: 1.35rem 1.45rem;
  border-radius: 12px;
  background: linear-gradient(135deg, #102A43 0%, #143A57 60%, #176B87 100%);
  color: #F1F5F9;
  border: 1px solid rgba(57, 197, 216, 0.35);
  box-shadow: 0 12px 30px rgba(16, 42, 67, 0.14);
}
.na-gsy-top {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 0.6rem;
  margin-bottom: 0.85rem;
}
.na-gsy-badges {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
}
.na-gsy-flag {
  padding: 0.2rem 0.65rem;
  border-radius: 6px;
  background: #20B6A3;
  color: #062824;
  font-size: 0.76rem;
  font-weight: 800;
}
.na-gsy-since {
  font-family: var(--na-font-mono);
  font-size: 0.78rem;
  color: #93C5FD;
}
.na-gsy-body {
  display: grid;
  grid-template-columns: 1.6fr 1fr;
  gap: 1.25rem;
  align-items: center;
}
.na-gsy-spotlight.is-compact .na-gsy-body {
  grid-template-columns: 1fr;
}
.na-gsy-title {
  margin: 0 0 0.5rem !important;
  font-size: 1.28rem !important;
  color: #FFFFFF !important;
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.6rem;
}
.na-gsy-title a {
  color: #FFFFFF;
  text-decoration: none;
}
.na-gsy-title a:hover {
  color: #39C5D8;
}
.na-gsy-sub {
  font-size: 0.82rem;
  font-weight: 400;
  color: #BAE6FD;
}
.na-gsy-desc {
  margin: 0 0 0.9rem;
  font-size: 0.9rem;
  line-height: 1.6;
  color: #E2E8F0;
}
.na-gsy-metrics {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0.65rem;
}
.na-metric-box {
  background: rgba(16, 27, 42, 0.55);
  border: 1px solid rgba(148, 179, 206, 0.22);
  border-radius: 8px;
  padding: 0.6rem 0.7rem;
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
}
.na-metric-label {
  font-size: 0.72rem;
  color: #94B3CE;
}
.na-metric-val {
  font-size: 1rem;
  color: #FFFFFF;
}
.na-code {
  color: #39C5D8;
}
.na-metric-sub {
  font-size: 0.7rem;
  color: #CBD5E1;
}
.na-gsy-actions {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}
.na-gsy-cta {
  width: 100%;
  padding: 0.75rem 1rem;
  font-size: 0.96rem;
}
.na-gsy-sec-links {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.5rem;
}
.na-gsy-sec-links .na-btn-outline {
  background: rgba(255, 255, 255, 0.08);
  color: #E2E8F0 !important;
  border-color: rgba(255, 255, 255, 0.22);
  font-size: 0.8rem;
  padding: 0.5rem 0.6rem;
}
.na-gsy-sec-links .na-btn-outline:hover {
  background: rgba(255, 255, 255, 0.16);
  border-color: #39C5D8;
}
.na-gsy-disclosure {
  margin: 0.9rem 0 0;
  padding-top: 0.7rem;
  border-top: 1px solid rgba(255, 255, 255, 0.14);
  font-size: 0.76rem;
  color: #94B3CE;
}
@media (max-width: 900px) {
  .na-gsy-body {
    grid-template-columns: 1fr;
  }
  .na-gsy-metrics {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 520px) {
  .na-gsy-sec-links {
    grid-template-columns: 1fr;
  }
}
</style>
