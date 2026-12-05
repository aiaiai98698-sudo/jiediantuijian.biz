<template>
  <div class="na-atlas-map-wrap">
    <div
      class="na-atlas-map-stage"
      @mouseenter="isStageHovered = true"
      @mouseleave="isStageHovered = false"
    >
      <!-- Top NOC Telemetry HUD Bar -->
      <div class="na-stage-hud">
        <div class="na-hud-status">
          <span class="na-live-dot" :class="{ 'is-paused': !isAutoPlaying }" />
          <span class="na-hud-label">LIVE TOPOLOGY · 7 CORE HUBS</span>
          <span v-if="hoveredSlug && hoveredSlug !== selectedSlug" class="na-hud-hint">
            悬停预览中
          </span>
        </div>
        <button
          type="button"
          class="na-tour-btn"
          :class="{ 'is-active': isAutoPlaying }"
          :aria-pressed="isAutoPlaying"
          @click="toggleAutoPlay"
        >
          {{ isAutoPlaying ? '⏸ 自动巡航' : '▶ 已暂停' }}
        </button>
      </div>

      <!-- Interactive Telemetry Map Canvas -->
      <svg
        viewBox="0 0 760 340"
        class="na-atlas-svg"
        role="img"
        aria-label="全球主要节点地区交互动态拓扑图谱"
      >
        <defs>
          <pattern id="atlasGrid" width="38" height="38" patternUnits="userSpaceOnUse">
            <path d="M 38 0 L 0 0 0 38" fill="none" stroke="rgba(23,107,135,0.14)" stroke-width="1" />
          </pattern>

          <radialGradient id="cnGlowGrad" cx="30%" cy="53%" r="48%">
            <stop offset="0%" stop-color="rgba(57, 197, 216, 0.22)" />
            <stop offset="55%" stop-color="rgba(32, 182, 163, 0.06)" />
            <stop offset="100%" stop-color="rgba(15, 35, 56, 0)" />
          </radialGradient>

          <linearGradient id="activeCableGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#39C5D8" />
            <stop offset="100%" stop-color="#34B58A" />
          </linearGradient>

          <filter id="naGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="2.6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <rect width="760" height="340" fill="#0F2338" />
        <rect width="760" height="340" fill="url(#atlasGrid)" />
        <rect width="760" height="340" fill="url(#cnGlowGrad)" />

        <!-- Subtle stylized regional landmass silhouettes -->
        <g fill="#15314C" fill-opacity="0.72" stroke="rgba(57, 197, 216, 0.16)" stroke-width="1">
          <!-- Europe -->
          <path d="M 46 84 L 118 76 L 138 96 L 122 128 L 80 134 L 54 114 Z" />
          <!-- Mainland East & South China -->
          <path d="M 155 126 L 246 112 L 288 148 L 274 202 L 230 220 L 188 198 L 160 162 Z" />
          <!-- Korean Peninsula -->
          <path d="M 336 108 L 366 108 L 372 134 L 348 140 Z" />
          <!-- Japanese Archipelago -->
          <path d="M 398 106 L 434 102 L 444 132 L 418 158 L 396 146 Z" />
          <!-- Taiwan -->
          <ellipse cx="340" cy="165" rx="14" ry="18" />
          <!-- Malay Peninsula & Singapore -->
          <path d="M 228 240 L 254 240 L 274 278 L 250 290 L 234 268 Z" />
          <!-- US West Coast -->
          <path d="M 622 92 L 718 88 L 728 196 L 664 208 L 634 166 Z" />
        </g>

        <!-- Latitude/Longitude reference labels -->
        <text x="14" y="22" fill="#5D82A3" font-size="10" font-family="monospace">
          LAT 50°N — 01°N · NODE ATLAS TOPOLOGY
        </text>
        <text x="746" y="326" text-anchor="end" fill="#5D82A3" font-size="10" font-family="monospace">
          105°E — 120°W SUBSEA CABLE ROUTES
        </text>

        <!-- Animated Subsea Cable Routes & Optical Packets -->
        <g v-for="pin in pins" :key="`route-${pin.slug}`">
          <!-- Base cable definition -->
          <path
            :id="pin.arcId"
            :d="pin.path"
            fill="none"
            :stroke="isHighlighted(pin.slug) ? 'url(#activeCableGrad)' : '#20B6A3'"
            :stroke-opacity="isHighlighted(pin.slug) ? 0.92 : 0.25"
            :stroke-width="isHighlighted(pin.slug) ? 2.6 : 1.4"
            :filter="isHighlighted(pin.slug) ? 'url(#naGlow)' : undefined"
            class="na-cable-base"
          />

          <!-- Animated dashed flow overlay -->
          <path
            :d="pin.path"
            fill="none"
            :stroke="isHighlighted(pin.slug) ? '#BAE6FD' : '#39C5D8'"
            :stroke-opacity="isHighlighted(pin.slug) ? 0.72 : 0.34"
            :stroke-width="isHighlighted(pin.slug) ? 1.5 : 1"
            stroke-dasharray="5 7"
            class="na-cable-flow"
            :class="{ 'is-active': isHighlighted(pin.slug) }"
          />

          <!-- Outbound optical packet moving along the exact route path -->
          <circle
            v-if="!reducedMotion"
            :r="isHighlighted(pin.slug) ? 3.5 : 2.1"
            :fill="isHighlighted(pin.slug) ? '#FFFFFF' : '#39C5D8'"
            :fill-opacity="isHighlighted(pin.slug) ? 0.96 : 0.65"
            :filter="isHighlighted(pin.slug) ? 'url(#naGlow)' : undefined"
          >
            <animateMotion
              :dur="`${pin.packetDur}s`"
              :begin="`${pin.phaseDelay}s`"
              repeatCount="indefinite"
            >
              <mpath :href="`#${pin.arcId}`" />
            </animateMotion>
          </circle>

          <!-- Extra secondary + reverse RTT packet on focused active route -->
          <template v-if="!reducedMotion && focusedSlug === pin.slug">
            <circle r="2.6" fill="#34B58A" filter="url(#naGlow)">
              <animateMotion
                :dur="`${pin.packetDur}s`"
                :begin="`${(pin.packetDur / 2).toFixed(2)}s`"
                repeatCount="indefinite"
              >
                <mpath :href="`#${pin.arcId}`" />
              </animateMotion>
            </circle>
            <circle r="2.2" fill="#39C5D8" fill-opacity="0.9">
              <animateMotion
                :dur="`${(pin.packetDur * 1.1).toFixed(2)}s`"
                keyPoints="1;0"
                keyTimes="0;1"
                calcMode="linear"
                repeatCount="indefinite"
              >
                <mpath :href="`#${pin.arcId}`" />
              </animateMotion>
            </circle>
          </template>
        </g>

        <!-- CN BGP Hub Origin Anchor with expanding sonar pulse -->
        <g transform="translate(225, 180)">
          <circle r="16" class="na-origin-ripple" />
          <circle r="16" class="na-origin-ripple is-delayed" />
          <circle r="8" fill="#39C5D8" fill-opacity="0.28" />
          <circle r="4.5" fill="#39C5D8" stroke="#FFFFFF" stroke-width="1.2" filter="url(#naGlow)" />
          <text x="-12" y="-12" text-anchor="end" fill="#BAE6FD" font-size="11" font-weight="700">
            境内入口 (BGP)
          </text>
        </g>

        <!-- Interactive Region Pins -->
        <g
          v-for="pin in pins"
          :key="pin.slug"
          class="na-map-pin"
          :class="{
            'is-active': selectedSlug === pin.slug,
            'is-hovered': hoveredSlug === pin.slug,
          }"
          :transform="`translate(${pin.x}, ${pin.y})`"
          role="button"
          tabindex="0"
          :aria-label="`切换查看 ${pin.name} 节点详情`"
          @click="selectPin(pin.slug, true)"
          @mouseenter="hoveredSlug = pin.slug"
          @mouseleave="hoveredSlug = null"
          @keydown.enter.prevent="selectPin(pin.slug, true)"
          @keydown.space.prevent="selectPin(pin.slug, true)"
        >
          <!-- Invisible larger hit area for comfortable mouse/touch targeting -->
          <circle r="20" fill="transparent" />

          <!-- Expanding pulse ring on active node -->
          <circle
            v-if="focusedSlug === pin.slug"
            r="15"
            class="na-pin-ripple"
          />

          <circle
            :r="isHighlighted(pin.slug) ? 14 : 10"
            :fill="isHighlighted(pin.slug) ? '#39C5D8' : '#20B6A3'"
            :fill-opacity="isHighlighted(pin.slug) ? 0.24 : 0.16"
            class="na-pin-halo"
          />
          <circle
            :r="isHighlighted(pin.slug) ? 6.5 : 4.8"
            :fill="isHighlighted(pin.slug) ? '#39C5D8' : '#20B6A3'"
            stroke="#FFFFFF"
            stroke-width="1.5"
            :filter="isHighlighted(pin.slug) ? 'url(#naGlow)' : undefined"
          />
          <text
            :x="pin.dx"
            :y="pin.dy"
            :text-anchor="pin.anchor"
            fill="#F8FAFC"
            font-size="11.5"
            font-weight="700"
          >
            {{ pin.name }}
          </text>
        </g>

        <!-- Bottom-left Live Route Telemetry Readout -->
        <g v-if="activeRegion" transform="translate(14, 294)">
          <rect
            width="214"
            height="34"
            rx="6"
            fill="rgba(11, 25, 44, 0.86)"
            stroke="rgba(57, 197, 216, 0.35)"
            stroke-width="1"
          />
          <text x="10" y="14" fill="#7DD3FC" font-size="9.5" font-family="monospace" font-weight="700">
            ACTIVE: CN BGP → {{ activeRegion.englishName.toUpperCase() }}
          </text>
          <text x="10" y="27" fill="#34B58A" font-size="10" font-family="monospace" font-weight="700">
            RTT {{ activeRegion.typicalLatencyRangeMs }}
          </text>
        </g>
      </svg>

      <!-- Bottom Quick-Select Pills -->
      <div class="na-stage-pills" role="tablist" aria-label="快速切换节点地区">
        <button
          v-for="pin in pins"
          :key="`pill-${pin.slug}`"
          type="button"
          role="tab"
          :aria-selected="selectedSlug === pin.slug"
          class="na-stage-pill"
          :class="{ 'is-active': selectedSlug === pin.slug }"
          @click="selectPin(pin.slug, true)"
          @mouseenter="hoveredSlug = pin.slug"
          @mouseleave="hoveredSlug = null"
        >
          {{ pin.name }}
        </button>
      </div>
    </div>

    <aside class="na-atlas-detail" v-if="activeRegion">
      <Transition name="na-detail-fade" mode="out-in">
        <div :key="activeRegion.slug" class="na-detail-inner">
          <div class="na-detail-head">
            <div>
              <span class="na-detail-macro">{{ activeRegion.macroArea }} · {{ activeRegion.englishName }}</span>
              <h4>{{ activeRegion.name }}节点</h4>
            </div>
            <span class="na-detail-rtt na-num">{{ activeRegion.typicalLatencyRangeMs }}</span>
          </div>

          <p class="na-detail-text">{{ activeRegion.distanceFactor }}</p>

          <div class="na-detail-meta">
            <div><strong>适用场景：</strong>{{ activeRegion.useCases.join(' · ') }}</div>
            <div><strong>AI/流媒体特征：</strong>{{ activeRegion.aiAndMediaNotes }}</div>
            <div>
              <strong>本库覆盖记录：</strong>
              <span class="na-num">{{ coveredBrandsCount }}</span> 家品牌档案明确标注含{{ activeRegion.name }}节点
            </div>
          </div>

          <div class="na-detail-actions">
            <a
              :href="activeRegion.hasDedicatedGuide ? `/regions/${activeRegion.slug}` : '/regions/'"
              class="na-btn na-btn-primary"
            >
              查看{{ activeRegion.name }}节点专题 →
            </a>
            <a href="/tools/node-selector" class="na-btn na-btn-outline">使用节点选择助手</a>
          </div>
        </div>
      </Transition>
    </aside>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { regionsData } from '@data/nodes/regions'
import { allBrands } from '@data/brands'

interface AtlasPin {
  slug: string
  name: string
  x: number
  y: number
  dx: number
  dy: number
  anchor: 'start' | 'middle' | 'end'
  arcId: string
  path: string
  packetDur: number
  phaseDelay: number
}

const pins: AtlasPin[] = [
  {
    slug: 'hong-kong',
    name: '香港 HK',
    x: 265,
    y: 205,
    dx: 12,
    dy: 4,
    anchor: 'start',
    arcId: 'arc-hong-kong',
    path: 'M 225 180 Q 250 190 265 205',
    packetDur: 1.6,
    phaseDelay: 0,
  },
  {
    slug: 'taiwan',
    name: '台湾 TW',
    x: 340,
    y: 165,
    dx: 12,
    dy: 4,
    anchor: 'start',
    arcId: 'arc-taiwan',
    path: 'M 225 180 Q 285 160 340 165',
    packetDur: 1.9,
    phaseDelay: 0.4,
  },
  {
    slug: 'south-korea',
    name: '韩国 KR',
    x: 355,
    y: 122,
    dx: 0,
    dy: -13,
    anchor: 'middle',
    arcId: 'arc-south-korea',
    path: 'M 225 180 Q 290 120 355 122',
    packetDur: 2.1,
    phaseDelay: 0.8,
  },
  {
    slug: 'japan',
    name: '日本 JP',
    x: 420,
    y: 135,
    dx: 12,
    dy: 4,
    anchor: 'start',
    arcId: 'arc-japan',
    path: 'M 225 180 Q 335 120 420 135',
    packetDur: 2.3,
    phaseDelay: 1.2,
  },
  {
    slug: 'singapore',
    name: '新加坡 SG',
    x: 258,
    y: 272,
    dx: 12,
    dy: 4,
    anchor: 'start',
    arcId: 'arc-singapore',
    path: 'M 225 180 Q 235 235 258 272',
    packetDur: 2.4,
    phaseDelay: 0.6,
  },
  {
    slug: 'united-states',
    name: '美国 US',
    x: 650,
    y: 148,
    dx: -12,
    dy: -12,
    anchor: 'end',
    arcId: 'arc-united-states',
    path: 'M 225 180 Q 450 85 650 148',
    packetDur: 3.4,
    phaseDelay: 1.5,
  },
  {
    slug: 'europe',
    name: '欧洲 EU',
    x: 92,
    y: 108,
    dx: 12,
    dy: 4,
    anchor: 'start',
    arcId: 'arc-europe',
    path: 'M 225 180 Q 145 100 92 108',
    packetDur: 3.6,
    phaseDelay: 0.9,
  },
]

const selectedSlug = ref('hong-kong')
const hoveredSlug = ref<string | null>(null)
const isAutoPlaying = ref(true)
const isStageHovered = ref(false)
const reducedMotion = ref(false)

let tourTimer: ReturnType<typeof setInterval> | null = null

const focusedSlug = computed(() => hoveredSlug.value || selectedSlug.value)

function isHighlighted(slug: string): boolean {
  return selectedSlug.value === slug || hoveredSlug.value === slug
}

function selectPin(slug: string, pauseTour = false) {
  selectedSlug.value = slug
  if (pauseTour) {
    isAutoPlaying.value = false
  }
}

function toggleAutoPlay() {
  isAutoPlaying.value = !isAutoPlaying.value
}

const activeRegion = computed(() => {
  const target = focusedSlug.value
  return regionsData.find((r) => r.slug === target) || regionsData[0]
})

const coveredBrandsCount = computed(() => {
  const name = activeRegion.value.name
  if (name.startsWith('欧洲')) {
    return allBrands.filter((b) =>
      b.nodeRegions.some((rg) => ['英国', '德国', '法国', '欧洲'].some((k) => rg.includes(k))),
    ).length
  }
  return allBrands.filter((b) => b.nodeRegions.some((rg) => rg.includes(name))).length
})

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    reducedMotion.value = true
    isAutoPlaying.value = false
  }
  tourTimer = setInterval(() => {
    if (!isAutoPlaying.value || isStageHovered.value) return
    const idx = pins.findIndex((p) => p.slug === selectedSlug.value)
    const nextIdx = (idx + 1) % pins.length
    selectedSlug.value = pins[nextIdx].slug
  }, 4500)
})

onUnmounted(() => {
  if (tourTimer) {
    clearInterval(tourTimer)
    tourTimer = null
  }
})
</script>

<style scoped>
.na-atlas-map-wrap {
  display: grid;
  grid-template-columns: 1.35fr 1fr;
  gap: 1.25rem;
  align-items: stretch;
  margin: 1.25rem 0;
}
.na-atlas-map-stage {
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid var(--na-border-strong);
  background: #0B192C;
  display: flex;
  flex-direction: column;
}
.na-stage-hud {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem;
  padding: 0.55rem 0.9rem;
  background: rgba(11, 25, 44, 0.95);
  border-bottom: 1px solid rgba(57, 197, 216, 0.2);
}
.na-hud-status {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.na-live-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #34B58A;
  box-shadow: 0 0 0 0 rgba(52, 181, 138, 0.7);
  animation: naLiveDot 2s infinite;
}
.na-live-dot.is-paused {
  background: #94A3B8;
  animation: none;
}
.na-hud-label {
  font-family: var(--na-font-mono);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  color: #7DD3FC;
}
.na-hud-hint {
  font-size: 0.7rem;
  padding: 0.1rem 0.45rem;
  border-radius: 999px;
  background: rgba(57, 197, 216, 0.16);
  color: #BAE6FD;
}
.na-tour-btn {
  border: 1px solid rgba(57, 197, 216, 0.35);
  background: rgba(23, 40, 58, 0.85);
  color: #CBD5E1;
  font-size: 0.74rem;
  font-weight: 600;
  padding: 0.22rem 0.6rem;
  border-radius: 999px;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease, border-color 0.15s ease;
}
.na-tour-btn.is-active,
.na-tour-btn:hover {
  border-color: #39C5D8;
  color: #FFFFFF;
  background: rgba(57, 197, 216, 0.2);
}
.na-atlas-svg {
  width: 100%;
  height: auto;
  flex: 1 1 auto;
  min-height: 250px;
  display: block;
}
.na-cable-base {
  transition: stroke-opacity 0.25s ease, stroke-width 0.25s ease;
}
.na-cable-flow {
  animation: naCableFlow 1.8s linear infinite;
  transition: stroke-opacity 0.25s ease;
}
.na-cable-flow.is-active {
  animation-duration: 0.9s;
}
.na-origin-ripple,
.na-pin-ripple {
  fill: none;
  stroke: #39C5D8;
  stroke-width: 1.5;
  transform-box: fill-box;
  transform-origin: center;
  animation: naRipple 2.4s cubic-bezier(0.2, 0.6, 0.3, 1) infinite;
}
.na-origin-ripple.is-delayed {
  animation-delay: 1.2s;
}
.na-pin-ripple {
  stroke: #34B58A;
  animation-duration: 2s;
}
.na-map-pin {
  cursor: pointer;
  outline: none;
}
.na-map-pin text,
.na-pin-halo {
  transition: fill 0.18s ease, r 0.18s ease;
}
.na-map-pin:hover text,
.na-map-pin.is-active text,
.na-map-pin:focus-visible text {
  fill: #39C5D8;
}
.na-stage-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  padding: 0.55rem 0.75rem;
  background: rgba(11, 25, 44, 0.95);
  border-top: 1px solid rgba(57, 197, 216, 0.18);
}
.na-stage-pill {
  border: 1px solid rgba(148, 179, 206, 0.25);
  background: rgba(16, 42, 67, 0.65);
  color: #CBD5E1;
  font-size: 0.75rem;
  font-weight: 600;
  padding: 0.24rem 0.62rem;
  border-radius: 999px;
  cursor: pointer;
  transition: all 0.15s ease;
}
.na-stage-pill:hover {
  border-color: #39C5D8;
  color: #FFFFFF;
}
.na-stage-pill.is-active {
  background: linear-gradient(90deg, #176B87 0%, #20B6A3 100%);
  border-color: #67E8F9;
  color: #FFFFFF;
}
.na-atlas-detail {
  background: var(--na-surface);
  border: 1px solid var(--na-border);
  border-radius: 12px;
  padding: 1.2rem;
  display: flex;
}
.na-detail-inner {
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 0.9rem;
}
.na-detail-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-start;
  gap: 0.5rem;
  border-bottom: 1px solid var(--na-border);
  padding-bottom: 0.7rem;
}
.na-detail-macro {
  font-family: var(--na-font-mono);
  font-size: 0.74rem;
  color: var(--na-primary);
  font-weight: 700;
}
.na-detail-head h4 {
  margin: 0.2rem 0 0;
  font-size: 1.2rem;
  color: var(--na-navy);
}
.na-detail-rtt {
  font-size: 0.78rem;
  padding: 0.25rem 0.55rem;
  border-radius: 6px;
  background: var(--na-primary-soft);
  color: var(--na-primary);
  font-weight: 600;
}
.na-detail-text {
  margin: 0;
  font-size: 0.88rem;
  line-height: 1.6;
  color: var(--na-text);
}
.na-detail-meta {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  font-size: 0.83rem;
  color: var(--na-muted);
  line-height: 1.5;
}
.na-detail-meta strong {
  color: var(--na-navy);
}
.na-detail-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
}

.na-detail-fade-enter-active,
.na-detail-fade-leave-active {
  transition: opacity 0.18s ease, transform 0.18s ease;
}
.na-detail-fade-enter-from {
  opacity: 0;
  transform: translateY(4px);
}
.na-detail-fade-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}

@keyframes naCableFlow {
  from {
    stroke-dashoffset: 24;
  }
  to {
    stroke-dashoffset: 0;
  }
}
@keyframes naRipple {
  0% {
    transform: scale(0.45);
    opacity: 0.85;
  }
  100% {
    transform: scale(1.65);
    opacity: 0;
  }
}
@keyframes naLiveDot {
  0% {
    box-shadow: 0 0 0 0 rgba(52, 181, 138, 0.7);
  }
  70% {
    box-shadow: 0 0 0 7px rgba(52, 181, 138, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(52, 181, 138, 0);
  }
}

@media (max-width: 920px) {
  .na-atlas-map-wrap {
    grid-template-columns: 1fr;
  }
}
@media (prefers-reduced-motion: reduce) {
  .na-live-dot,
  .na-cable-flow,
  .na-origin-ripple,
  .na-pin-ripple {
    animation: none !important;
  }
}
</style>
