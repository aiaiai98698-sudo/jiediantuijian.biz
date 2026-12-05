<template>
  <div class="na-observatory-panel">
    <div class="na-mat-head">
      <div>
        <span class="na-mat-eyebrow">SERVICE AVAILABILITY MATRIX · AI &amp; 流媒体资料矩阵</span>
        <h3>{{ brand.brandName }} — AI 与流媒体可用性状态</h3>
      </div>
      <DataStatusBadge :status="matrix.evidenceStatus" />
    </div>

    <div class="na-mat-section">
      <h4>AI 生产力工具</h4>
      <div class="na-mat-grid">
        <div v-for="item in aiItems" :key="item.name" class="na-mat-cell">
          <div class="na-mat-name">{{ item.name }}</div>
          <DataStatusBadge :status="item.status" />
        </div>
      </div>
    </div>

    <div class="na-mat-section">
      <h4>主流流媒体与社交平台</h4>
      <div class="na-mat-grid">
        <div v-for="item in mediaItems" :key="item.name" class="na-mat-cell">
          <div class="na-mat-name">{{ item.name }}</div>
          <DataStatusBadge :status="item.status" />
        </div>
      </div>
    </div>

    <p class="na-mat-note">
      <strong>条件说明：</strong>{{ matrix.note }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { getBrandBySlug } from '@data/brands'
import DataStatusBadge from './DataStatusBadge.vue'

const props = defineProps<{ brandSlug: string }>()

const brand = computed(() => getBrandBySlug(props.brandSlug)!)
const matrix = computed(() => brand.value.streamingSupport)

const aiItems = computed(() => [
  { name: 'ChatGPT / OpenAI', status: matrix.value.chatgpt },
  { name: 'Claude', status: matrix.value.claude },
  { name: 'Gemini', status: matrix.value.gemini },
])

const mediaItems = computed(() => [
  { name: 'Netflix', status: matrix.value.netflix },
  { name: 'Disney+', status: matrix.value.disneyPlus },
  { name: 'YouTube', status: matrix.value.youtube },
  { name: 'HBO Max', status: matrix.value.hboMax },
  { name: 'Spotify', status: matrix.value.spotify },
  { name: 'TikTok', status: matrix.value.tiktok },
])
</script>

<style scoped>
.na-mat-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem;
  border-bottom: 1px solid var(--obs-border);
  padding-bottom: 0.85rem;
  margin-bottom: 1rem;
}
.na-mat-eyebrow {
  display: block;
  font-family: var(--na-font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  color: var(--obs-accent);
  margin-bottom: 0.2rem;
}
.na-mat-section + .na-mat-section {
  margin-top: 1.15rem;
}
.na-mat-section h4 {
  font-size: 0.86rem;
  color: #BAE6FD !important;
  margin-bottom: 0.65rem;
}
.na-mat-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.7rem;
}
.na-mat-cell {
  background: var(--obs-surface);
  border: 1px solid var(--obs-border);
  border-radius: 8px;
  padding: 0.7rem 0.85rem;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.45rem;
}
.na-mat-name {
  font-weight: 700;
  font-size: 0.9rem;
  color: #FFFFFF;
}
.na-mat-note {
  margin: 1rem 0 0;
  padding-top: 0.8rem;
  border-top: 1px solid var(--obs-border);
  font-size: 0.82rem;
  color: #CBD5E1;
  line-height: 1.55;
}
@media (max-width: 720px) {
  .na-mat-grid {
    grid-template-columns: 1fr;
  }
}
</style>
