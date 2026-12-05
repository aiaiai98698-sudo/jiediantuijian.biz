<template>
  <div class="na-observatory-panel na-topology-wrap">
    <div class="na-topo-header">
      <div>
        <span class="na-topo-eyebrow">NETWORK PATH OBSERVATORY</span>
        <h4>{{ title }}</h4>
      </div>
      <DataStatusBadge
        :status="verifiedTopology ? 'Verified' : 'Historical'"
        :label="verifiedTopology ? '已核实网络拓扑' : '技术原理示意图'"
      />
    </div>

    <div class="na-topo-diagram-scroll">
      <svg viewBox="0 0 920 190" class="na-topo-svg" role="img" aria-label="跨境代理链路技术原理动态拓扑图">
        <!-- Grid background -->
        <defs>
          <pattern id="topoGrid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(57,197,216,0.08)" stroke-width="1" />
          </pattern>
          <filter id="topoGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="2.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <rect width="920" height="190" rx="8" fill="#0C1522" />
        <rect width="920" height="190" rx="8" fill="url(#topoGrid)" />

        <!-- Animated Connectors -->
        <path id="topo-seg-1" d="M 125 90 L 185 90" fill="none" stroke="#64748B" stroke-width="2" stroke-dasharray="4 4" class="na-topo-flow" />
        <path id="topo-seg-2" d="M 295 90 L 355 90" fill="none" stroke="#39C5D8" stroke-width="2.2" stroke-dasharray="5 5" class="na-topo-flow" />
        <path id="topo-seg-3" d="M 465 90 L 545 90" fill="none" stroke="#34B58A" stroke-width="4" stroke-opacity="0.45" />
        <path d="M 465 90 L 545 90" fill="none" stroke="#6EE7B7" stroke-width="2" stroke-dasharray="6 6" class="na-topo-flow is-fast" />
        <path id="topo-seg-4" d="M 655 90 L 735 90" fill="none" stroke="#39C5D8" stroke-width="2.2" stroke-dasharray="5 5" class="na-topo-flow" />

        <!-- Continuous optical pulse packets moving sequentially across stages -->
        <g v-if="!reducedMotion">
          <circle r="3" fill="#CBD5E1" filter="url(#topoGlow)">
            <animateMotion dur="0.9s" begin="0s" repeatCount="indefinite">
              <mpath href="#topo-seg-1" />
            </animateMotion>
          </circle>
          <circle r="3.4" fill="#39C5D8" filter="url(#topoGlow)">
            <animateMotion dur="0.9s" begin="0.3s" repeatCount="indefinite">
              <mpath href="#topo-seg-2" />
            </animateMotion>
          </circle>
          <circle r="4" fill="#6EE7B7" filter="url(#topoGlow)">
            <animateMotion dur="1.1s" begin="0.6s" repeatCount="indefinite">
              <mpath href="#topo-seg-3" />
            </animateMotion>
          </circle>
          <circle r="3.4" fill="#BAE6FD" filter="url(#topoGlow)">
            <animateMotion dur="1.0s" begin="0.9s" repeatCount="indefinite">
              <mpath href="#topo-seg-4" />
            </animateMotion>
          </circle>
        </g>

        <!-- Labels on lines -->
        <text x="155" y="76" text-anchor="middle" fill="#94B3CE" font-size="10">本地加密</text>
        <text x="325" y="76" text-anchor="middle" fill="#39C5D8" font-size="10">BGP 接入</text>
        <text x="505" y="72" text-anchor="middle" fill="#34B58A" font-size="10.5" font-weight="700">
          {{ routeLabel }}
        </text>
        <text x="695" y="76" text-anchor="middle" fill="#94B3CE" font-size="10">落地出站</text>

        <!-- Nodes -->
        <g transform="translate(15, 52)" class="na-topo-node">
          <rect width="110" height="76" rx="8" fill="#17283A" stroke="#334155" />
          <text x="55" y="30" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="700">用户设备</text>
          <text x="55" y="49" text-anchor="middle" fill="#93ABC2" font-size="10">PC / 手机 / 软路由</text>
        </g>

        <g transform="translate(185, 52)" class="na-topo-node">
          <rect width="110" height="76" rx="8" fill="#17283A" stroke="#39C5D8" />
          <text x="55" y="30" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="700">代理客户端</text>
          <text x="55" y="49" text-anchor="middle" fill="#67E8F9" font-size="10">Mihomo / Xray</text>
        </g>

        <g transform="translate(355, 52)" class="na-topo-node">
          <rect width="110" height="76" rx="8" fill="#17283A" stroke="#39C5D8" />
          <text x="55" y="30" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="700">国内中转入口</text>
          <text x="55" y="49" text-anchor="middle" fill="#93ABC2" font-size="10">粤港/沪/京 BGP</text>
        </g>

        <g transform="translate(545, 52)" class="na-topo-node">
          <rect width="110" height="76" rx="8" fill="#14332C" stroke="#34B58A" />
          <text x="55" y="30" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="700">海外落地出口</text>
          <text x="55" y="49" text-anchor="middle" fill="#6EE7B7" font-size="10">HK / JP / SG / US</text>
        </g>

        <g transform="translate(735, 52)" class="na-topo-node">
          <rect width="170" height="76" rx="8" fill="#17283A" stroke="#475569" />
          <text x="85" y="30" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="700">目标服务</text>
          <text x="85" y="49" text-anchor="middle" fill="#93ABC2" font-size="10">ChatGPT / Netflix / GitHub</text>
        </g>
      </svg>
    </div>

    <div class="na-topo-notice">
      <strong v-if="!verifiedTopology">重要说明：</strong>
      {{
        verifiedTopology
          ? '以上路径结合了品牌公开节点与实测路由特征。'
          : '技术原理示意图，并非该品牌已核实的实际网络拓扑。普通用户从客户端订阅信息无法直接证伪中间传输物理电路。'
      }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import DataStatusBadge from './DataStatusBadge.vue'

withDefaults(
  defineProps<{
    title?: string
    routeLabel?: string
    verifiedTopology?: boolean
  }>(),
  {
    title: '典型跨境代理网络传输路径示意图',
    routeLabel: 'IEPL/IPLC 跨境通道',
    verifiedTopology: false,
  },
)

const reducedMotion = ref(false)

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    reducedMotion.value = true
  }
})
</script>

<style scoped>
.na-topo-header {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1rem;
}
.na-topo-eyebrow {
  display: block;
  font-family: var(--na-font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  color: var(--obs-accent);
  margin-bottom: 0.2rem;
}
.na-topo-diagram-scroll {
  overflow-x: auto;
}
.na-topo-svg {
  width: 100%;
  min-width: 680px;
  height: auto;
  display: block;
}
.na-topo-flow {
  animation: naTopoFlow 1.4s linear infinite;
}
.na-topo-flow.is-fast {
  animation-duration: 0.8s;
}
.na-topo-node rect {
  transition: stroke-width 0.18s ease, fill-opacity 0.18s ease;
}
.na-topo-node:hover rect {
  stroke-width: 2;
  filter: url(#topoGlow);
}
.na-topo-notice {
  margin-top: 0.85rem;
  padding: 0.65rem 0.9rem;
  border-radius: 6px;
  background: rgba(232, 163, 74, 0.1);
  border: 1px solid rgba(232, 163, 74, 0.3);
  color: #FDE68A;
  font-size: 0.82rem;
  line-height: 1.5;
}
@keyframes naTopoFlow {
  from {
    stroke-dashoffset: 20;
  }
  to {
    stroke-dashoffset: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .na-topo-flow {
    animation: none !important;
  }
}
</style>
