<template>
  <div class="na-tool-box">
    <div class="na-cc-grid">
      <label class="na-field">
        <span>目标操作系统</span>
        <select v-model="platform">
          <option value="Windows">Windows</option>
          <option value="Android">Android</option>
          <option value="iOS">iOS / iPadOS</option>
          <option value="macOS">macOS</option>
          <option value="Linux">Linux</option>
          <option value="OpenWrt">OpenWrt 软路由</option>
        </select>
      </label>

      <label class="na-field">
        <span>选择客户端</span>
        <select v-model="clientSlug">
          <option v-for="c in clientsForPlatform" :key="c.slug" :value="c.slug">
            {{ c.name }}（{{ c.cores.join('/') }}）
          </option>
        </select>
      </label>

      <label class="na-field">
        <span>选择机场品牌（核对已记录兼容性）</span>
        <select v-model="brandSlug">
          <option v-for="b in allBrands" :key="b.slug" :value="b.slug">
            {{ b.brandName }}{{ b.isPrimaryRecommended ? ' ★主推' : '' }}
          </option>
        </select>
      </label>
    </div>

    <div v-if="selectedBrand && selectedClient" class="na-cc-result">
      <div class="na-cc-status-row">
        <DataStatusBadge :status="compatVerdict.badge" :label="compatVerdict.label" />
        <span class="na-cc-client-stat">客户端维护状态：{{ selectedClient.maintenanceStatus }}（{{ selectedClient.pricingModel }}）</span>
      </div>

      <p class="na-cc-explain">{{ compatVerdict.detail }}</p>

      <div class="na-cc-details">
        <div>
          <strong>客户端支持协议：</strong>{{ selectedClient.protocols.join('、') }}
        </div>
        <div>
          <strong>客户端订阅格式：</strong>{{ selectedClient.subscriptionFormats.join(' / ') }}
        </div>
        <div>
          <strong>机场资料订阅政策：</strong>{{ selectedBrand.clientPolicy.thirdPartyNote }}
        </div>
        <div v-if="selectedClient.limitationsAndWarnings.length > 0" class="na-cc-warn">
          <strong>客户端安全/版本提示：</strong>{{ selectedClient.limitationsAndWarnings.join('；') }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { clientsData } from '@data/clients/clients-data'
import { allBrands, getBrandBySlug } from '@data/brands'
import DataStatusBadge from '../DataStatusBadge.vue'

const platform = ref('Windows')
const clientsForPlatform = computed(() =>
  clientsData.filter((c) => c.platforms.includes(platform.value as any)),
)
const clientSlug = ref('clash-verge-rev')
const brandSlug = ref('guangsuyun')

watch(clientsForPlatform, (list) => {
  if (!list.some((c) => c.slug === clientSlug.value) && list.length > 0) {
    clientSlug.value = list[0].slug
  }
})

const selectedClient = computed(() => clientsData.find((c) => c.slug === clientSlug.value))
const selectedBrand = computed(() => getBrandBySlug(brandSlug.value))

const compatVerdict = computed(() => {
  const b = selectedBrand.value
  const c = selectedClient.value
  if (!b || !c) return { badge: 'Unknown', label: '未知', detail: '' }

  if (b.clientPolicy.supportsThirdPartySub === false) {
    return {
      badge: 'Measured Unavailable',
      label: '不兼容第三方客户端',
      detail: `资料明确记录 ${b.brandName} 采用专属客户端登录即用、不提供第三方订阅链接，因此无法直接导入 ${c.name}。`,
    }
  }
  if (b.slug === 'kuaili' && (c.slug === 'clash-verge-rev' || c.slug === 'shadowrocket' || c.subscriptionFormats.some((f) => f.includes('Clash')))) {
    return {
      badge: 'Partial',
      label: '受限兼容（仅一次性订阅）',
      detail: `${b.brandName} 资料明确标注 Clash 与 Shadowrocket 仅限一次性订阅，节点更新后需手动重新获取。`,
    }
  }
  if (b.clientPolicy.supportsThirdPartySub === true) {
    return {
      badge: 'Verified',
      label: '记录兼容（可导入第三方订阅）',
      detail: `${b.brandName} 资料确认支持第三方通用订阅导入，可搭配 ${c.name}（${c.cores.join('/')} 内核）使用。`,
    }
  }
  return {
    badge: 'Unknown',
    label: '资料未明确（不凭协议盲目推断）',
    detail: `现有资料未明确 ${b.brandName} 是否开放通用订阅链接给 ${c.name}，建议下单前向品牌客服核实订阅下发政策。`,
  }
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
.na-cc-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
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
.na-field select {
  padding: 0.55rem 0.65rem;
  border-radius: 8px;
  border: 1px solid var(--na-border-strong);
  background: var(--na-bg);
  color: var(--na-text);
}
.na-cc-result {
  margin-top: 1.15rem;
  padding: 1rem;
  border-radius: 10px;
  background: var(--na-bg);
  border: 1px solid var(--na-border);
}
.na-cc-status-row {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.7rem;
}
.na-cc-client-stat {
  font-size: 0.8rem;
  color: var(--na-muted);
}
.na-cc-explain {
  margin: 0 0 0.85rem;
  font-size: 0.92rem;
  color: var(--na-navy);
  font-weight: 600;
  line-height: 1.55;
}
.na-cc-details {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  font-size: 0.84rem;
  color: var(--na-text);
}
.na-cc-warn {
  margin-top: 0.35rem;
  padding: 0.55rem 0.75rem;
  border-radius: 6px;
  background: rgba(232, 163, 74, 0.14);
  color: #9A5B0F;
}
@media (max-width: 780px) {
  .na-cc-grid {
    grid-template-columns: 1fr;
  }
}
</style>
