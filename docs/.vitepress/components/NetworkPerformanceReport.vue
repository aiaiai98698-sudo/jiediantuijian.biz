<template>
  <div class="na-observatory-panel">
    <div class="na-perf-head">
      <div>
        <span class="na-perf-eyebrow">DARK PERFORMANCE OBSERVATORY · 节点性能数据报告</span>
        <h3>{{ brand.brandName }} — 测速与实测证据面板</h3>
      </div>
      <DataStatusBadge :status="brand.evidenceStatus" />
    </div>

    <!-- 1. 2026-10-19 文本历史测速表（HTML 可直接抓取） -->
    <div v-if="brand.speedRecordsText.length > 0" class="na-perf-block">
      <div class="na-perf-subhead">
        <h4>地区延迟与下载记录（2026-10-19 原文标注 · 非晚高峰）</h4>
        <DataStatusBadge status="User Provided" label="用户提供文字记录" />
      </div>
      <div class="na-perf-bars">
        <div v-for="row in brand.speedRecordsText" :key="row.region" class="na-perf-bar-row">
          <div class="na-bar-meta">
            <span class="na-bar-region">{{ row.region }}</span>
            <span class="na-bar-nums na-num">
              延迟 {{ row.latencyMs ?? '—' }} ms · 下载 {{ row.downloadMbps ?? '—' }} Mbps
              <em v-if="row.downloadMbps">（≈ {{ (row.downloadMbps / 8).toFixed(1) }} MB/s）</em>
            </span>
          </div>
          <div class="na-bar-track">
            <div
              class="na-bar-fill"
              :style="{ width: Math.min(100, Math.round(((row.downloadMbps || 0) / 600) * 100)) + '%' }"
            />
          </div>
        </div>
      </div>
      <p class="na-perf-note">
        单位说明：上述记录单位为 Mbps（1 MB/s = 8 Mbps）。该表源自原始档案文字记录（非晚高峰），未附原始测试截图，不作为跨品牌独立实测排名依据。
      </p>
    </div>

    <!-- 2. 真实图片实测证据（2026-08-11 / 2026-08-19） -->
    <div v-if="snapshots.length > 0" class="na-perf-block">
      <div class="na-perf-subhead">
        <h4>原始测速截图证据（{{ snapshots.length }} 份原图归档）</h4>
        <DataStatusBadge status="Measured Data" label="真实截图证据" />
      </div>

      <div class="na-snap-grid">
        <article v-for="snap in snapshots" :key="snap.id" class="na-snap-card">
          <div class="na-snap-meta">
            <span class="na-snap-batch">{{ snap.batchId }} 批次</span>
            <DataStatusBadge :status="snap.evidenceStatus" />
          </div>
          <div class="na-snap-kv">
            <div><strong>测试时间：</strong><span class="na-num">{{ snap.testedAt }}</span></div>
            <div><strong>测试网络：</strong>{{ snap.backendNetwork }}</div>
            <div><strong>测试端：</strong>{{ snap.toolFamily }}</div>
            <div><strong>图中协议：</strong>{{ snap.protocolDisplayed }}</div>
            <div v-if="snap.nodeSummary"><strong>样本摘要：</strong>{{ snap.nodeSummary }}</div>
            <div v-if="snap.reviewNote" class="na-snap-warn">{{ snap.reviewNote }}</div>
          </div>
          <button
            type="button"
            class="na-snap-thumb-link"
            :aria-label="`放大查看 ${snap.brandName} 测速实测原图`"
            @click="openLightbox(snap)"
          >
            <img
              :src="snap.imageUrl"
              :alt="`${snap.brandName} ${snap.testedAt} ${snap.backendNetwork} 节点测速实测原图`"
              :width="snap.width"
              :height="snap.height"
              loading="lazy"
              decoding="async"
            />
            <span class="na-snap-zoom-tip">点击放大查看高清原图（也可新窗口打开）</span>
          </button>
        </article>
      </div>

      <Teleport to="body">
        <div
          v-if="activeSnap"
          class="na-lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          :aria-label="`${activeSnap.brandName} 测速原图灯箱`"
          @click.self="closeLightbox"
        >
          <div class="na-lightbox-dialog">
            <div class="na-lightbox-bar">
              <div class="na-lightbox-meta">
                <strong>{{ activeSnap.brandName }}</strong>
                <span>{{ activeSnap.testedAt }} · {{ activeSnap.backendNetwork }}</span>
              </div>
              <div class="na-lightbox-actions">
                <a :href="activeSnap.imageUrl" target="_blank" rel="noopener" class="na-lightbox-ext">
                  新标签页打开原图 ↗
                </a>
                <button type="button" class="na-lightbox-close" @click="closeLightbox" aria-label="关闭大图">
                  ✕ 关闭
                </button>
              </div>
            </div>
            <div class="na-lightbox-body">
              <img
                :src="activeSnap.imageUrl"
                :alt="`${activeSnap.brandName} ${activeSnap.testedAt} 实测原图`"
                :width="activeSnap.width"
                :height="activeSnap.height"
              />
            </div>
          </div>
        </div>
      </Teleport>
    </div>

    <!-- 3. 均无数据时的诚实 Not Tested 状态 -->
    <div v-if="brand.speedRecordsText.length === 0 && snapshots.length === 0" class="na-not-tested-box">
      <DataStatusBadge status="Not Tested" />
      <p>
        当前数据库尚未收录 <strong>{{ brand.brandName }}</strong> 的逐地区测速记录或原始测速截图。本站严格遵循「不虚构模拟测速数值」原则，暂标为 <code>Not Tested</code>。
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { getBrandBySlug } from '@data/brands'
import { getSnapshotsByBrand, type SpeedSnapshotAsset } from '@data/tests/speed-snapshots'
import DataStatusBadge from './DataStatusBadge.vue'

const props = defineProps<{ brandSlug: string }>()

const brand = computed(() => getBrandBySlug(props.brandSlug)!)
const snapshots = computed(() => getSnapshotsByBrand(props.brandSlug))

const activeSnap = ref<SpeedSnapshotAsset | null>(null)

function openLightbox(snap: SpeedSnapshotAsset) {
  activeSnap.value = snap
}

function closeLightbox() {
  activeSnap.value = null
}

function handleKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && activeSnap.value) {
    closeLightbox()
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<style scoped>
.na-perf-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem;
  border-bottom: 1px solid var(--obs-border);
  padding-bottom: 0.9rem;
  margin-bottom: 1rem;
}
.na-perf-eyebrow {
  display: block;
  font-family: var(--na-font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  color: var(--obs-accent);
  margin-bottom: 0.25rem;
}
.na-perf-block + .na-perf-block {
  margin-top: 1.5rem;
  padding-top: 1.25rem;
  border-top: 1px solid var(--obs-border);
}
.na-perf-subhead {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.9rem;
}
.na-perf-bars {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}
.na-bar-meta {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.5rem;
  font-size: 0.86rem;
  margin-bottom: 0.3rem;
}
.na-bar-region {
  font-weight: 700;
  color: #FFFFFF;
}
.na-bar-nums {
  color: #BAE6FD;
  font-size: 0.82rem;
}
.na-bar-nums em {
  font-style: normal;
  color: var(--obs-muted);
}
.na-bar-track {
  height: 8px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.09);
  overflow: hidden;
}
.na-bar-fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, #176B87 0%, #39C5D8 65%, #34B58A 100%);
}
.na-perf-note {
  margin: 0.85rem 0 0;
  font-size: 0.78rem;
  color: var(--obs-muted);
}
.na-snap-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1rem;
}
.na-snap-card {
  background: var(--obs-surface);
  border: 1px solid var(--obs-border);
  border-radius: 10px;
  padding: 0.9rem;
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
}
.na-snap-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.5rem;
}
.na-snap-batch {
  font-family: var(--na-font-mono);
  font-size: 0.76rem;
  color: var(--obs-accent);
  font-weight: 700;
}
.na-snap-kv {
  font-size: 0.8rem;
  line-height: 1.55;
  color: #CBD5E1;
}
.na-snap-warn {
  margin-top: 0.35rem;
  color: #FCD34D;
}
.na-snap-thumb-link {
  display: block;
  width: 100%;
  padding: 0;
  cursor: zoom-in;
  text-align: left;
  font: inherit;
  text-decoration: none;
  border-radius: 6px;
  overflow: hidden;
  border: 1px solid var(--obs-border);
  background: #0C1522;
}
.na-snap-thumb-link img {
  width: 100%;
  height: auto;
  max-height: 260px;
  object-fit: cover;
  object-position: top;
  display: block;
}
.na-lightbox-backdrop {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: rgba(6, 12, 20, 0.88);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.25rem;
}
.na-lightbox-dialog {
  max-width: 1120px;
  max-height: 92vh;
  width: 100%;
  background: #0F1F33;
  border: 1px solid rgba(57, 197, 216, 0.35);
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55);
}
.na-lightbox-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.75rem 1rem;
  background: #102A43;
  border-bottom: 1px solid rgba(125, 211, 252, 0.2);
}
.na-lightbox-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.6rem;
  color: #E2E8F0;
  font-size: 0.88rem;
}
.na-lightbox-meta strong {
  color: #FFFFFF;
}
.na-lightbox-actions {
  display: flex;
  align-items: center;
  gap: 0.65rem;
}
.na-lightbox-ext {
  color: #7DD3FC;
  font-size: 0.82rem;
  text-decoration: none;
  padding: 0.32rem 0.65rem;
  border: 1px solid rgba(125, 211, 252, 0.35);
  border-radius: 6px;
}
.na-lightbox-ext:hover {
  background: rgba(57, 197, 216, 0.14);
}
.na-lightbox-close {
  background: rgba(255, 255, 255, 0.1);
  color: #FFFFFF;
  border: 1px solid rgba(255, 255, 255, 0.22);
  border-radius: 6px;
  padding: 0.32rem 0.75rem;
  font-size: 0.82rem;
  cursor: pointer;
}
.na-lightbox-close:hover {
  background: rgba(239, 68, 68, 0.35);
}
.na-lightbox-body {
  overflow: auto;
  padding: 1rem;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  background: #08101A;
}
.na-lightbox-body img {
  max-width: 100%;
  height: auto;
  border-radius: 6px;
  display: block;
}
.na-snap-zoom-tip {
  display: block;
  text-align: center;
  padding: 0.4rem;
  font-size: 0.74rem;
  color: var(--obs-accent);
  background: rgba(16, 27, 42, 0.9);
}
.na-not-tested-box {
  padding: 1rem;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px dashed var(--obs-border);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.5rem;
}
.na-not-tested-box p {
  margin: 0;
  font-size: 0.86rem;
  color: var(--obs-muted);
}
</style>
