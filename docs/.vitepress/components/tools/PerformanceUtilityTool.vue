<template>
  <div class="na-tool-box">
    <div class="na-perf-util-grid">
      <div class="na-pu-card">
        <h3>带宽单位双向换算（Mbps ↔ MB/s）</h3>
        <p class="na-pu-note">公式：<code>1 MB/s = 8 Mbps</code>（测速软件常显示 MB/s，运营商宽带与文字表常用 Mbps）。</p>
        <div class="na-pu-inputs">
          <label class="na-field">
            <span>带宽速率 (Mbps)</span>
            <input :value="mbps" type="number" min="0" step="1" @input="onMbpsInput" />
          </label>
          <label class="na-field">
            <span>实际下载速度 (MB/s)</span>
            <input :value="mBps" type="number" min="0" step="0.1" @input="onMBpsInput" />
          </label>
        </div>
        <div class="na-pu-result na-num">
          下载 1 GB (1024 MB) 文件理论最短耗时：<strong>{{ downloadSeconds }} 秒</strong>
        </div>
      </div>

      <div class="na-pu-card">
        <h3>延迟 / 抖动 / 丢包率体验评估参考</h3>
        <div class="na-pu-inputs">
          <label class="na-field">
            <span>平均延迟 RTT (ms)</span>
            <input v-model.number="rtt" type="number" min="0" max="2000" />
          </label>
          <label class="na-field">
            <span>抖动 Jitter (ms)</span>
            <input v-model.number="jitter" type="number" min="0" max="500" />
          </label>
          <label class="na-field">
            <span>丢包率 (%)</span>
            <input v-model.number="loss" type="number" min="0" max="100" step="0.5" />
          </label>
        </div>
        <div class="na-pu-verdict">
          <strong>综合判断：{{ qualityVerdict.title }}</strong>
          <p>{{ qualityVerdict.desc }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'

const mbps = ref(400)
const mBps = ref(50)

function onMbpsInput(e: Event) {
  const val = Math.max(0, Number((e.target as HTMLInputElement).value) || 0)
  mbps.value = val
  mBps.value = Number((val / 8).toFixed(2))
}

function onMBpsInput(e: Event) {
  const val = Math.max(0, Number((e.target as HTMLInputElement).value) || 0)
  mBps.value = val
  mbps.value = Number((val * 8).toFixed(2))
}

const downloadSeconds = computed(() => {
  if (mBps.value <= 0) return '∞'
  return (1024 / mBps.value).toFixed(1)
})

const rtt = ref(45)
const jitter = ref(4)
const loss = ref(0)

const qualityVerdict = computed(() => {
  if (loss.value >= 3) {
    return {
      title: '明显丢包劣化（需排查路由或节点拥塞）',
      desc: '丢包 ≥3% 会引发 TCP 频繁重传与拥塞窗口骤降，即使延迟低于 50ms 也会出现网页打不开、SSH 卡死或视频缓冲。',
    }
  }
  if (jitter.value >= 25) {
    return {
      title: '高抖动（实时交互体验不稳）',
      desc: '抖动 ≥25ms 时，语音/视频会议与远程桌面容易出现间歇卡顿。',
    }
  }
  if (rtt.value <= 80 && loss.value < 1) {
    return {
      title: '亚太低延迟优良区间',
      desc: '适合高频网页、SSH 开发、4K 流媒体与实时协作。',
    }
  }
  if (rtt.value <= 200) {
    return {
      title: '跨洲/中长距离常规区间',
      desc: '典型日本远端或美西链路表现，配合零丢包可流畅用于 AI 对话与 1080p/4K 缓冲播放，但单线程吞吐受 RTT 制约。',
    }
  }
  return {
    title: '高延迟区间（典型欧/美东链路）',
    desc: '200ms+ 属于亚欧或美东物理距离极限，仅建议因 IP 归属刚需启用。',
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
.na-perf-util-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.15rem;
}
.na-pu-card {
  background: var(--na-bg);
  border: 1px solid var(--na-border);
  border-radius: 10px;
  padding: 1rem;
}
.na-pu-card h3 {
  margin: 0 0 0.45rem !important;
  font-size: 1.05rem !important;
}
.na-pu-note {
  margin: 0 0 0.85rem;
  font-size: 0.82rem;
  color: var(--na-muted);
}
.na-pu-inputs {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}
.na-field {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--na-navy);
}
.na-field input {
  padding: 0.5rem 0.7rem;
  border-radius: 8px;
  border: 1px solid var(--na-border-strong);
  background: var(--na-surface);
}
.na-pu-result {
  margin-top: 0.85rem;
  padding: 0.7rem 0.85rem;
  border-radius: 8px;
  background: var(--na-navy);
  color: #FFFFFF;
  font-size: 0.88rem;
}
.na-pu-verdict {
  margin-top: 0.85rem;
  padding: 0.75rem 0.85rem;
  border-radius: 8px;
  background: var(--na-surface);
  border: 1px solid var(--na-border);
  font-size: 0.84rem;
}
.na-pu-verdict p {
  margin: 0.3rem 0 0;
  color: var(--na-muted);
  line-height: 1.5;
}
@media (max-width: 780px) {
  .na-perf-util-grid {
    grid-template-columns: 1fr;
  }
}
</style>
