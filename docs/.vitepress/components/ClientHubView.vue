<template>
  <div class="na-client-hub">
    <div class="na-ch-controls">
      <div class="na-ch-tabs" role="tablist" aria-label="按操作系统筛选">
        <button
          v-for="plat in platforms"
          :key="plat"
          type="button"
          class="na-ch-tab"
          :class="{ active: selectedPlatform === plat }"
          @click="selectedPlatform = plat"
        >
          {{ plat }}
        </button>
      </div>
      <input
        v-model="keyword"
        type="search"
        class="na-ch-search"
        placeholder="搜索客户端名称、内核 (Mihomo/sing-box/Xray) 或协议..."
      />
    </div>

    <div v-if="filteredClients.length === 0" class="na-ch-empty">
      未找到匹配的客户端实体，请切换平台或清空关键词。
    </div>

    <div v-else class="na-ch-grid">
      <article v-for="c in filteredClients" :key="c.clientId" class="na-ch-card">
        <div class="na-ch-head">
          <div>
            <h4>
              <a v-if="c.hasDeepGuide" :href="`/clients/${c.slug}`">{{ c.name }}</a>
              <span v-else>{{ c.name }}</span>
            </h4>
            <span class="na-ch-dev">开发者：{{ c.developer }} · {{ c.pricingModel }}</span>
          </div>
          <DataStatusBadge :status="c.maintenanceStatus" />
        </div>

        <div class="na-ch-tags">
          <span v-for="p in c.platforms" :key="p" class="na-ch-plat">{{ p }}</span>
        </div>

        <ul class="na-ch-meta">
          <li><strong>内核：</strong>{{ c.cores.join(' / ') }}</li>
          <li><strong>支持协议：</strong>{{ c.protocols.slice(0, 5).join('、') }}</li>
          <li><strong>订阅格式：</strong>{{ c.subscriptionFormats.join(' / ') }}</li>
        </ul>

        <p v-if="c.limitationsAndWarnings.length > 0" class="na-ch-warn">
          注意：{{ c.limitationsAndWarnings[0] }}
        </p>

        <div class="na-ch-foot">
          <a v-if="c.hasDeepGuide" :href="`/clients/${c.slug}`" class="na-btn na-btn-primary">深度百科 →</a>
          <a :href="c.repoUrl" target="_blank" rel="nofollow noopener" class="na-btn na-btn-outline">
            {{ c.officialSourceLabel }} ↗
          </a>
        </div>
      </article>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { clientsData } from '@data/clients/clients-data'
import DataStatusBadge from './DataStatusBadge.vue'

const platforms = ['全部', 'Windows', 'Android', 'iOS', 'macOS', 'Linux', 'OpenWrt']
const selectedPlatform = ref('全部')
const keyword = ref('')

const filteredClients = computed(() => {
  const q = keyword.value.trim().toLowerCase()
  return clientsData.filter((c) => {
    if (selectedPlatform.value !== '全部' && !c.platforms.includes(selectedPlatform.value as any)) {
      return false
    }
    if (q) {
      const hay = `${c.name} ${c.cores.join(' ')} ${c.protocols.join(' ')} ${c.developer}`.toLowerCase()
      if (!hay.includes(q)) return false
    }
    return true
  })
})
</script>

<style scoped>
.na-ch-controls {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.75rem;
  margin-bottom: 1.15rem;
}
.na-ch-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}
.na-ch-tab {
  padding: 0.42rem 0.8rem;
  border-radius: 8px;
  border: 1px solid var(--na-border);
  background: var(--na-surface);
  color: var(--na-text);
  font-size: 0.84rem;
  cursor: pointer;
}
.na-ch-tab.active {
  background: var(--na-navy);
  color: #FFFFFF;
  border-color: var(--na-navy);
  font-weight: 600;
}
.na-ch-search {
  min-width: 240px;
  flex: 1;
  max-width: 340px;
  padding: 0.45rem 0.8rem;
  border-radius: 8px;
  border: 1px solid var(--na-border-strong);
  background: var(--na-surface);
  font-size: 0.86rem;
}
.na-ch-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
  gap: 1rem;
}
.na-ch-card {
  background: var(--na-surface);
  border: 1px solid var(--na-border);
  border-radius: 10px;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}
.na-ch-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 0.5rem;
}
.na-ch-head h4 {
  margin: 0 !important;
  font-size: 1.05rem !important;
  color: var(--na-navy);
}
.na-ch-head h4 a {
  color: var(--na-navy);
  text-decoration: none;
}
.na-ch-head h4 a:hover {
  color: var(--na-primary);
}
.na-ch-dev {
  font-size: 0.75rem;
  color: var(--na-muted);
}
.na-ch-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
}
.na-ch-plat {
  font-family: var(--na-font-mono);
  font-size: 0.72rem;
  padding: 0.12rem 0.45rem;
  border-radius: 4px;
  background: var(--na-primary-soft);
  color: var(--na-primary);
}
.na-ch-meta {
  margin: 0;
  padding-left: 1rem;
  font-size: 0.82rem;
  color: var(--na-text);
  line-height: 1.55;
}
.na-ch-warn {
  margin: 0;
  padding: 0.5rem 0.65rem;
  border-radius: 6px;
  background: rgba(232, 163, 74, 0.12);
  color: #9A5B0F;
  font-size: 0.78rem;
  line-height: 1.45;
}
.na-ch-foot {
  margin-top: auto;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
.na-ch-foot .na-btn {
  padding: 0.45rem 0.75rem;
  font-size: 0.8rem;
}
.na-ch-empty {
  padding: 2rem;
  text-align: center;
  border: 1px dashed var(--na-border-strong);
  border-radius: 10px;
  color: var(--na-muted);
}
</style>
