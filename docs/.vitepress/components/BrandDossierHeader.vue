<template>
  <header class="na-dossier-header" :style="{ '--brand-accent': brand.accentColor }">
    <div class="na-dossier-top">
      <div class="na-dossier-badges">
        <span v-if="brand.isPrimaryRecommended" class="na-badge-primary">本站第一商业主推</span>
        <span v-else-if="brand.commercialRank !== null" class="na-badge-rank">
          商业展示顺位 #{{ brand.commercialRank }}
        </span>
        <span v-else-if="brand.isHistoricalArchive" class="na-badge-hist">历史档案（非现行推荐）</span>
        <span v-else class="na-badge-arch">收录档案 #{{ brand.archiveOrder }}</span>

        <DataStatusBadge :status="brand.evidenceStatus" />
        <span class="na-tier-tag na-num">资料完整度 {{ brand.completenessTier }} 级</span>
      </div>

      <span class="na-dossier-dates na-num">
        核实日期 {{ brand.verifiedAt }} · 更新 {{ brand.updatedAt }}
      </span>
    </div>

    <div class="na-dossier-main">
      <div>
        <h1 class="na-dossier-h1">{{ brand.brandName }}</h1>
        <p class="na-dossier-tagline">{{ brand.tagline }}</p>
      </div>

      <div class="na-dossier-cta-box">
        <a
          :href="brand.promotionUrl"
          target="_blank"
          rel="nofollow sponsored noopener"
          class="na-btn na-btn-accent"
        >
          {{ brand.isHistoricalArchive ? '查看历史记录入口（非现行担保）' : `访问 ${brand.brandName} 注册入口 ↗` }}
        </a>
        <div v-if="brand.promotionCode" class="na-promo-code-row">
          优惠码：<code class="na-num">{{ brand.promotionCode }}</code>
        </div>
      </div>
    </div>

    <div class="na-dossier-grid">
      <div class="na-kv-item">
        <span>开业记录</span>
        <strong>{{ brand.operatingSince || '未提供' }}</strong>
      </div>
      <div class="na-kv-item">
        <span>入门参考</span>
        <strong class="na-num">{{ brand.entrySummary.label }}</strong>
      </div>
      <div class="na-kv-item">
        <span>线路资料</span>
        <strong>{{ brand.routeTypes.join(' / ') }}</strong>
      </div>
      <div class="na-kv-item">
        <span>协议记录</span>
        <strong>{{ brand.protocols.join(' / ') }}</strong>
      </div>
      <div class="na-kv-item">
        <span>第三方订阅</span>
        <strong>
          {{
            brand.clientPolicy.supportsThirdPartySub === true
              ? '支持（详见客户端说明）'
              : brand.clientPolicy.supportsThirdPartySub === false
                ? '不支持 / 限专属客户端'
                : '待核实 / 未明确'
          }}
        </strong>
      </div>
      <div class="na-kv-item">
        <span>覆盖地区资料</span>
        <strong>{{ brand.nodeRegions.join('、') }}</strong>
      </div>
    </div>

    <p v-if="brand.discountNote" class="na-dossier-note">
      <strong>优惠备注：</strong>{{ brand.discountNote }}
    </p>
    <p class="na-dossier-disclosure">
      本站部分链接含推广关系，通过链接注册或购买可能为本站带来佣金；商业展示顺位与客观性能实测数据独立区分。
    </p>
  </header>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { getBrandBySlug } from '@data/brands'
import DataStatusBadge from './DataStatusBadge.vue'

const props = defineProps<{ brandSlug: string }>()
const brand = computed(() => getBrandBySlug(props.brandSlug)!)
</script>

<style scoped>
.na-dossier-header {
  background: var(--na-surface);
  border: 1px solid var(--na-border);
  border-top: 4px solid var(--brand-accent, #176B87);
  border-radius: 12px;
  padding: 1.4rem;
  margin-bottom: 1.5rem;
  box-shadow: 0 8px 24px rgba(16, 42, 67, 0.06);
}
.na-dossier-top {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 0.65rem;
  margin-bottom: 1rem;
}
.na-dossier-badges {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.45rem;
}
.na-badge-primary {
  padding: 0.18rem 0.6rem;
  border-radius: 6px;
  background: #102A43;
  color: #39C5D8;
  font-size: 0.76rem;
  font-weight: 700;
}
.na-badge-rank {
  padding: 0.18rem 0.6rem;
  border-radius: 6px;
  background: var(--na-primary-soft);
  color: var(--na-primary);
  font-size: 0.76rem;
  font-weight: 700;
}
.na-badge-hist {
  padding: 0.18rem 0.6rem;
  border-radius: 6px;
  background: rgba(232, 163, 74, 0.16);
  color: #9A5B0F;
  font-size: 0.76rem;
  font-weight: 700;
}
.na-badge-arch {
  padding: 0.18rem 0.6rem;
  border-radius: 6px;
  background: var(--na-surface-alt);
  color: var(--na-muted);
  font-size: 0.76rem;
  font-weight: 600;
}
.na-tier-tag {
  font-size: 0.74rem;
  color: var(--na-muted);
}
.na-dossier-dates {
  font-size: 0.76rem;
  color: var(--na-muted);
}
.na-dossier-main {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1rem;
  margin-bottom: 1.15rem;
}
.na-dossier-h1 {
  margin: 0 0 0.35rem !important;
  font-size: 1.85rem !important;
  border: none !important;
  padding: 0 !important;
}
.na-dossier-tagline {
  margin: 0;
  font-size: 0.96rem;
  color: var(--na-muted);
}
.na-dossier-cta-box {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.4rem;
}
.na-promo-code-row {
  font-size: 0.82rem;
  color: var(--na-text);
}
.na-dossier-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.7rem;
  padding: 0.9rem;
  border-radius: 8px;
  background: var(--na-bg);
  border: 1px solid var(--na-border);
}
.na-kv-item {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}
.na-kv-item span {
  font-size: 0.74rem;
  color: var(--na-muted);
}
.na-kv-item strong {
  font-size: 0.86rem;
  color: var(--na-navy);
  line-height: 1.4;
}
.na-dossier-note {
  margin: 0.85rem 0 0;
  font-size: 0.82rem;
  color: var(--na-text);
}
.na-dossier-disclosure {
  margin: 0.65rem 0 0;
  font-size: 0.76rem;
  color: var(--na-muted);
}
@media (max-width: 760px) {
  .na-dossier-grid {
    grid-template-columns: 1fr;
  }
  .na-dossier-cta-box {
    align-items: flex-start;
    width: 100%;
  }
}
</style>
