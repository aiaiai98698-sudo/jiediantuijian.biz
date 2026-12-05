<template>
  <div class="na-home">
    <!-- 1. Hero 首屏：节点推荐 · 线路分析 · 性能数据 · 机场评测 -->
    <section class="na-hero">
      <div class="na-hero-inner">
        <div class="na-hero-badge-row">
          <span class="na-hero-coord na-num">NODE ATLAS · LAT 22.32°N / LON 114.17°E</span>
          <DataStatusBadge status="Verified" label="33家品牌档案 · 24份实测原图" />
        </div>

        <h1 class="na-display-title na-hero-h1">
          节点推荐 · 线路分析 · 性能数据 · 机场评测
        </h1>

        <p class="na-hero-sub">
          NODE ATLAS（节点推荐 <code>jiediantuijian.biz</code>）面向中文用户构建透明、可核验的网络节点知识库与机场消费决策体系。不将品牌宣传当成实测结论，不以商业顺位替代客观测试数据。
        </p>

        <!-- 2. 首页核心搜索入口 -->
        <div class="na-hero-search-panel">
          <div class="na-hero-search-box">
            <input
              v-model="homeSearch"
              type="search"
              placeholder="输入机场品牌、地区、线路或客户端（如：光速云、IEPL、香港节点、Clash Verge Rev）..."
              @keydown.enter="goSearch"
            />
            <button type="button" class="na-btn na-btn-primary" @click="goSearch">立即检索</button>
          </div>
          <div class="na-hero-quick-links">
            <a href="/tools/node-selector">节点选择助手</a>
            <a href="/tools/package-comparator">套餐比较器</a>
            <a href="/reviews/guangsuyun">光速云深度评测</a>
            <a href="/performance/historical-archive">2026-08 实测原图库</a>
            <a href="/clients/clash-verge-rev">Clash Verge Rev 百科</a>
          </div>
        </div>
      </div>
    </section>

    <div class="na-home-container">
      <!-- 3. 节点地区图谱 -->
      <section class="na-section">
        <div class="na-section-head">
          <div>
            <span class="na-eyebrow">01 / REGION ATLAS</span>
            <h2>交互式节点地区图谱</h2>
          </div>
          <a href="/regions/" class="na-more-link">查看全部 14 个地区 →</a>
        </div>
        <RegionAtlasMap />
      </section>

      <!-- 4. 热门节点知识 + 5. 线路实验室入口 -->
      <section class="na-section na-two-col">
        <div class="na-panel-card">
          <span class="na-eyebrow">02 / NODE INTELLIGENCE</span>
          <h2>热门节点知识体系</h2>
          <p class="na-panel-desc">先理解节点原理、延迟与吞吐差异，再做机场选型决定。</p>
          <ul class="na-link-list">
            <li><a href="/nodes/"><strong>节点推荐总指南</strong><span>从用途、地区与预算建立完整选型框架</span></a></li>
            <li><a href="/nodes/what-is-node"><strong>节点是什么</strong><span>入口、中转与海外落地出口的真实分工</span></a></li>
            <li><a href="/nodes/latency"><strong>节点延迟怎么看</strong><span>TLS RTT、HTTPS Ping 与物理距离极限</span></a></li>
            <li><a href="/nodes/speed-bandwidth"><strong>速度与带宽换算</strong><span>区分 Mbps 与 MB/s，读懂单线程与多线程</span></a></li>
            <li><a href="/nodes/multiplier"><strong>节点倍率机制</strong><span>为什么部分节点 0.5x 而专线可能 1x–2x</span></a></li>
          </ul>
        </div>

        <div class="na-panel-card na-route-lab-card">
          <span class="na-eyebrow">03 / ROUTE LAB</span>
          <h2>线路技术实验室</h2>
          <p class="na-panel-desc">拆解 IEPL、IPLC、BGP、中转、直连与原生 IP 的真实技术边界。</p>
          <div class="na-route-pills">
            <a v-for="rt in routes" :key="rt.routeId" :href="`/routes/${rt.slug === 'enterprise-intranet' ? 'iepl' : rt.slug}`" class="na-route-pill">
              <strong>{{ rt.shortName }}</strong>
              <span>{{ rt.costLevel }}</span>
            </a>
          </div>
          <div class="na-route-compare-cta">
            <a href="/routes/iepl-vs-iplc" class="na-btn na-btn-outline">IEPL vs IPLC 区别 →</a>
            <a href="/routes/peak-hour-drop" class="na-btn na-btn-outline">为什么晚高峰降速 →</a>
          </div>
        </div>
      </section>

      <!-- 6. 节点性能数据预览（Dark Observatory） -->
      <section class="na-section">
        <div class="na-observatory-panel">
          <div class="na-section-head na-obs-head">
            <div>
              <span class="na-eyebrow" style="color: #39C5D8;">04 / DARK PERFORMANCE OBSERVATORY</span>
              <h2 style="color: #FFF !important; border: none; padding: 0; margin: 0;">节点性能数据预览（光速云 2026-08-19 多网实测样本）</h2>
            </div>
            <a href="/performance/" class="na-btn na-btn-accent">进入测速数据中心 →</a>
          </div>
          <p class="na-obs-lead">
            真实收录长沙电信、广西移动、河北联通 2Gbps 三网与珠海联通 9Gbps 单线程 MiaoKo 实测截图，如实保留低速异常样本（如德国01 43KB/s、美国02 1.60KB/s）与香港 OpenAI 仅 APP 现状。
          </p>
          <div class="na-obs-metrics-grid">
            <div class="na-obs-stat">
              <span>香港专线04 (长沙电信)</span>
              <strong class="na-num">20ms · 41.77 MB/s</strong>
              <em>≈ 334.2 Mbps · 峰值 51.25 MB/s</em>
            </div>
            <div class="na-obs-stat">
              <span>新加坡01 (广西移动)</span>
              <strong class="na-num">65ms · 53.12 MB/s</strong>
              <em>≈ 425.0 Mbps · AI/流媒体全绿</em>
            </div>
            <div class="na-obs-stat">
              <span>香港10 (珠海联通 9Gbps)</span>
              <strong class="na-num">120ms · 424.21 MB/s</strong>
              <em>单线程峰值 479.08 MB/s · VLESS</em>
            </div>
            <div class="na-obs-stat is-warn">
              <span>如实保留异常样本</span>
              <strong class="na-num">43.08 KB/s / 1.60 KB/s</strong>
              <em>广西移动德国01 &amp; 9Gbps美国02</em>
            </div>
          </div>
        </div>
      </section>

      <!-- 7. 光速云第一主推区域 -->
      <section class="na-section">
        <div class="na-section-head">
          <div>
            <span class="na-eyebrow">05 / PRIMARY RECOMMENDATION</span>
            <h2>光速云专项推荐与主推入口</h2>
          </div>
          <a href="/pricing/guangsuyun-plans" class="na-more-link">查看光速云 7 档套餐精算 →</a>
        </div>
        <GuangsuyunSpotlight />
      </section>

      <!-- 8. 机场推荐与商业展示列表（1–14 展示顺位，与客观排行分离） -->
      <section class="na-section">
        <div class="na-section-head">
          <div>
            <span class="na-eyebrow">06 / COMMERCIAL DIRECTORY &amp; SCENARIOS</span>
            <h2>机场推荐专题与商业展示顺位</h2>
          </div>
          <a href="/recommend/rankings" class="na-more-link">查看商业顺位 vs 实测分层说明 →</a>
        </div>

        <div class="na-scenario-chips">
          <a href="/recommend/dedicated-line">IEPL/IPLC 专线机场</a>
          <a href="/recommend/cost-effective">高性价比机场</a>
          <a href="/recommend/ai-tools">AI 工具 (ChatGPT/Claude)</a>
          <a href="/recommend/streaming">流媒体解锁机场</a>
          <a href="/recommend/clash-compatible">Clash 兼容机场</a>
          <a href="/recommend/monthly">灵活月付机场</a>
          <a href="/recommend/annual">年付与不限时套餐</a>
          <a href="/recommend/beginners">新手免配置机场</a>
        </div>

        <div class="na-mini-brand-grid">
          <a
            v-for="b in topCommercial"
            :key="b.brandId"
            :href="`/brands/${b.slug}`"
            class="na-mini-brand-card"
          >
            <div class="na-mbc-head">
              <span class="na-num">#{{ b.commercialRank }}</span>
              <strong>{{ b.brandName }}</strong>
              <DataStatusBadge :status="b.evidenceStatus" />
            </div>
            <div class="na-mbc-price na-num">{{ b.entrySummary.label }}</div>
            <div class="na-mbc-meta">{{ b.routeTypes[0] }} · {{ b.protocols[0] }}</div>
          </a>
        </div>
      </section>

      <!-- 9. 品牌数据库入口 + 10. 客户端知识中心 -->
      <section class="na-section na-two-col">
        <div class="na-panel-card">
          <span class="na-eyebrow">07 / BRAND DATABASE (33 BRANDS)</span>
          <h2>33 家机场品牌数据库</h2>
          <p class="na-panel-desc">完整录入全部 33 家档案，严格标注 Verified / Vendor Data / User Provided / Historical 状态。</p>
          <div class="na-tier-bars">
            <div class="na-tier-row"><span>A 级档案（完整套餐+测速）</span><strong class="na-num">15 家</strong></div>
            <div class="na-tier-row"><span>B 级档案（完整套餐，部分测试缺）</span><strong class="na-num">3 家</strong></div>
            <div class="na-tier-row"><span>C 级档案（仅入门摘要）</span><strong class="na-num">11 家</strong></div>
            <div class="na-tier-row"><span>D 级档案（Historical 历史记录）</span><strong class="na-num">4 家</strong></div>
          </div>
          <a href="/brands/" class="na-btn na-btn-primary" style="margin-top: 1rem;">打开品牌库筛选控制台 →</a>
        </div>

        <div class="na-panel-card">
          <span class="na-eyebrow">08 / CLIENT ENCYCLOPEDIA</span>
          <h2>全平台代理客户端中心</h2>
          <p class="na-panel-desc">基于 V7.0 资料核实整理，跨平台共享实体，明确标注开源维护状态与安全警告。</p>
          <div class="na-client-links-grid">
            <a href="/clients/clash-verge-rev">Clash Verge Rev（深度百科）</a>
            <a href="/clients/v2rayn">v2rayN (Win/Mac/Linux)</a>
            <a href="/clients/flclash">FlClash (全平台 Mihomo)</a>
            <a href="/clients/shadowrocket">Shadowrocket (iOS 付费)</a>
            <a href="/clients/v2rayng">v2rayNG (Android)</a>
            <a href="/clients/hiddify">Hiddify (开源跨平台)</a>
            <a href="/clients/karing">Karing (sing-box)</a>
            <a href="/clients/openwrt">OpenWrt 软路由合集</a>
          </div>
          <a href="/clients/" class="na-btn na-btn-outline" style="margin-top: 1rem;">浏览全部 22 个客户端实体 →</a>
        </div>
      </section>

      <!-- 11. 套餐比较与工具工作台 + 12. 网络诊断入口 -->
      <section class="na-section na-two-col">
        <div class="na-panel-card">
          <span class="na-eyebrow">09 / INTERACTIVE WORKBENCH</span>
          <h2>决策工具与套餐比较器</h2>
          <p class="na-panel-desc">拒绝用年付折算价冒充月付价格，基于真实数据库进行条件计算与筛选。</p>
          <div class="na-tools-grid">
            <a href="/tools/node-selector" class="na-tool-tile"><strong>节点选择助手</strong><span>按地区/用途/客户端匹配</span></a>
            <a href="/tools/package-comparator" class="na-tool-tile"><strong>套餐比较器</strong><span>多品牌同台比对实际付款</span></a>
            <a href="/tools/traffic-calculator" class="na-tool-tile"><strong>流量计算器</strong><span>按画质与使用时长估算</span></a>
            <a href="/tools/client-compatibility" class="na-tool-tile"><strong>兼容性查询</strong><span>不凭协议盲目推断兼容</span></a>
          </div>
        </div>

        <div class="na-panel-card">
          <span class="na-eyebrow">10 / TROUBLESHOOTING</span>
          <h2>网络故障诊断与配置教程</h2>
          <p class="na-panel-desc">遇到订阅报错、节点超时、TUN 模式失效或速度跑不满，按故障树逐项定位。</p>
          <ul class="na-link-list">
            <li><a href="/troubleshooting/subscription-failed"><strong>订阅拉取失败</strong><span>系统时间误差、TLS 校验与域名阻断排查</span></a></li>
            <li><a href="/troubleshooting/node-timeout"><strong>节点全部超时</strong><span>本地代理端口冲突与规则分流自检</span></a></li>
            <li><a href="/troubleshooting/slow-speed"><strong>延迟低但速度慢</strong><span>单线程窗口、带宽单位与限速排查</span></a></li>
            <li><a href="/tutorials/system-proxy-vs-tun"><strong>系统代理 vs TUN 模式</strong><span>命令行/游戏不走代理的核心原因</span></a></li>
          </ul>
        </div>
      </section>

      <!-- 13. 最新深度评测与知识专栏 -->
      <section class="na-section">
        <div class="na-section-head">
          <div>
            <span class="na-eyebrow">11 / REVIEWS &amp; RESEARCH</span>
            <h2>重点评测与深度知识报告</h2>
          </div>
          <a href="/reviews/" class="na-more-link">全部深度评测 →</a>
        </div>
        <div class="na-reviews-grid">
          <a href="/reviews/guangsuyun" class="na-review-card">
            <span class="na-rc-tag">8,000+ 字旗舰评测</span>
            <h3>光速云深度评测：7 档套餐、5 份多网实测与 AI/流媒体全拆解</h3>
            <p>实测验证香港/新加坡/日美节点表现，并如实披露 OpenAI 仅 APP 与单节点低速异常。</p>
          </a>
          <a href="/reviews/guangsuyun-vs-competitors" class="na-review-card">
            <span class="na-rc-tag">横向比较</span>
            <h3>光速云 vs 暮光加速、飞猫云、星岛梦、微风网络、唯兔云</h3>
            <p>从 20–27 元月付档、百元年付档与第三方 Clash 订阅兼容性展开同台对比。</p>
          </a>
          <a href="/clients/clash-verge-rev" class="na-review-card">
            <span class="na-rc-tag">8,000+ 字软件百科</span>
            <h3>Clash Verge Rev 深度百科：Mihomo 内核、TUN 模式与覆写指南</h3>
            <p>涵盖 Windows/macOS/Linux 安装、服务模式权限与常见订阅规则排错。</p>
          </a>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vitepress'
import { commercialRecommendedBrands } from '@data/brands'
import { routesData } from '@data/routes/routes-data'
import DataStatusBadge from './DataStatusBadge.vue'
import RegionAtlasMap from './RegionAtlasMap.vue'
import GuangsuyunSpotlight from './GuangsuyunSpotlight.vue'

const router = useRouter()
const homeSearch = ref('')
const topCommercial = commercialRecommendedBrands.slice(0, 6)
const routes = routesData.slice(0, 6)

function goSearch() {
  const q = homeSearch.value.trim()
  if (q) {
    window.location.href = `/brands/?q=${encodeURIComponent(q)}`
  } else {
    router.go('/brands/')
  }
}
</script>

<style scoped>
.na-home {
  padding-bottom: 1rem;
}
.na-hero {
  background: linear-gradient(180deg, #FFFFFF 0%, #EFF4F8 100%);
  border-bottom: 1px solid var(--na-border);
  padding: 3.2rem 1.5rem 2.8rem;
}
.na-hero-inner {
  max-width: 1080px;
  margin: 0 auto;
}
.na-hero-badge-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1rem;
}
.na-hero-coord {
  font-size: 0.76rem;
  letter-spacing: 0.06em;
  color: var(--na-primary);
  font-weight: 700;
}
.na-hero-h1 {
  font-size: clamp(1.9rem, 3.6vw, 2.85rem);
  margin: 0 0 0.85rem;
  color: var(--na-navy);
}
.na-hero-sub {
  max-width: 780px;
  font-size: 1.02rem;
  line-height: 1.7;
  color: var(--na-text);
  margin: 0 0 1.6rem;
}
.na-hero-search-panel {
  background: var(--na-surface);
  border: 1px solid var(--na-border-strong);
  border-radius: 12px;
  padding: 1rem;
  box-shadow: 0 10px 28px rgba(16, 42, 67, 0.08);
}
.na-hero-search-box {
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem;
}
.na-hero-search-box input {
  flex: 1;
  min-width: 240px;
  padding: 0.72rem 0.95rem;
  border-radius: 8px;
  border: 1px solid var(--na-border);
  background: var(--na-bg);
  font-size: 0.94rem;
  color: var(--na-navy);
}
.na-hero-quick-links {
  margin-top: 0.75rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1.1rem;
  font-size: 0.82rem;
}
.na-hero-quick-links a {
  color: var(--na-primary);
  text-decoration: none;
  font-weight: 600;
}
.na-hero-quick-links a:hover {
  text-decoration: underline;
}
.na-home-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1.5rem;
}
.na-section {
  margin-top: 2.75rem;
}
.na-section-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-end;
  gap: 0.75rem;
  margin-bottom: 1rem;
}
.na-section-head h2 {
  margin: 0.15rem 0 0;
  font-size: 1.45rem;
  font-family: var(--na-font-display);
  color: var(--na-navy);
}
.na-eyebrow {
  display: block;
  font-family: var(--na-font-mono);
  font-size: 0.74rem;
  letter-spacing: 0.08em;
  color: var(--na-primary);
  font-weight: 700;
}
.na-more-link {
  color: var(--na-primary);
  font-size: 0.88rem;
  font-weight: 600;
  text-decoration: none;
}
.na-more-link:hover {
  text-decoration: underline;
}
.na-two-col {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.25rem;
}
.na-panel-card {
  background: var(--na-surface);
  border: 1px solid var(--na-border);
  border-radius: 12px;
  padding: 1.35rem;
  display: flex;
  flex-direction: column;
}
.na-panel-card h2 {
  margin: 0.2rem 0 0.45rem;
  font-size: 1.28rem;
  font-family: var(--na-font-display);
  color: var(--na-navy);
}
.na-panel-desc {
  margin: 0 0 1rem;
  font-size: 0.88rem;
  color: var(--na-muted);
}
.na-link-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
}
.na-link-list a {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 0.75rem;
  padding: 0.55rem 0.7rem;
  border-radius: 8px;
  background: var(--na-bg);
  text-decoration: none;
  border: 1px solid transparent;
}
.na-link-list a:hover {
  border-color: var(--na-primary);
}
.na-link-list strong {
  color: var(--na-navy);
  font-size: 0.9rem;
  white-space: nowrap;
}
.na-link-list span {
  color: var(--na-muted);
  font-size: 0.8rem;
  text-align: right;
}
.na-route-pills {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.6rem;
}
.na-route-pill {
  padding: 0.65rem 0.8rem;
  border-radius: 8px;
  background: var(--na-bg);
  border: 1px solid var(--na-border);
  text-decoration: none;
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
}
.na-route-pill:hover {
  border-color: var(--na-primary);
}
.na-route-pill strong {
  color: var(--na-navy);
  font-size: 0.92rem;
}
.na-route-pill span {
  color: var(--na-muted);
  font-size: 0.76rem;
}
.na-route-compare-cta {
  margin-top: auto;
  padding-top: 1rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
}
.na-obs-head {
  margin-bottom: 0.75rem;
}
.na-obs-lead {
  color: #CBD5E1;
  font-size: 0.9rem;
  margin: 0 0 1rem;
  line-height: 1.6;
}
.na-obs-metrics-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0.75rem;
}
.na-obs-stat {
  background: var(--obs-surface);
  border: 1px solid var(--obs-border);
  border-radius: 8px;
  padding: 0.8rem 0.9rem;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}
.na-obs-stat.is-warn {
  border-color: rgba(232, 163, 74, 0.45);
}
.na-obs-stat span {
  font-size: 0.76rem;
  color: var(--obs-muted);
}
.na-obs-stat strong {
  font-size: 1.04rem;
  color: #FFFFFF;
}
.na-obs-stat em {
  font-style: normal;
  font-size: 0.74rem;
  color: var(--obs-accent);
}
.na-scenario-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1rem;
}
.na-scenario-chips a {
  padding: 0.42rem 0.85rem;
  border-radius: 999px;
  background: var(--na-surface);
  border: 1px solid var(--na-border);
  color: var(--na-navy);
  font-size: 0.84rem;
  text-decoration: none;
  font-weight: 500;
}
.na-scenario-chips a:hover {
  border-color: var(--na-primary);
  color: var(--na-primary);
}
.na-mini-brand-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.85rem;
}
.na-mini-brand-card {
  background: var(--na-surface);
  border: 1px solid var(--na-border);
  border-radius: 10px;
  padding: 0.9rem 1rem;
  text-decoration: none;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}
.na-mini-brand-card:hover {
  border-color: var(--na-primary);
}
.na-mbc-head {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  flex-wrap: wrap;
}
.na-mbc-head span:first-child {
  font-size: 0.76rem;
  color: var(--na-primary);
  font-weight: 700;
}
.na-mbc-head strong {
  color: var(--na-navy);
  font-size: 1.02rem;
  margin-right: auto;
}
.na-mbc-price {
  font-size: 0.84rem;
  color: var(--na-text);
  font-weight: 600;
}
.na-mbc-meta {
  font-size: 0.78rem;
  color: var(--na-muted);
}
.na-tier-bars {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
}
.na-tier-row {
  display: flex;
  justify-content: space-between;
  padding: 0.5rem 0.75rem;
  border-radius: 6px;
  background: var(--na-bg);
  font-size: 0.86rem;
}
.na-client-links-grid,
.na-tools-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.55rem;
}
.na-client-links-grid a,
.na-tool-tile {
  padding: 0.58rem 0.75rem;
  border-radius: 8px;
  background: var(--na-bg);
  border: 1px solid var(--na-border);
  text-decoration: none;
  color: var(--na-navy);
  font-size: 0.84rem;
  font-weight: 600;
}
.na-tool-tile {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
}
.na-tool-tile span {
  font-weight: 400;
  font-size: 0.76rem;
  color: var(--na-muted);
}
.na-client-links-grid a:hover,
.na-tool-tile:hover {
  border-color: var(--na-primary);
}
.na-reviews-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}
.na-review-card {
  background: var(--na-surface);
  border: 1px solid var(--na-border);
  border-radius: 10px;
  padding: 1.15rem;
  text-decoration: none;
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}
.na-review-card:hover {
  border-color: var(--na-primary);
}
.na-rc-tag {
  font-family: var(--na-font-mono);
  font-size: 0.72rem;
  color: var(--na-primary);
  font-weight: 700;
}
.na-review-card h3 {
  margin: 0;
  font-size: 1.04rem;
  color: var(--na-navy);
  line-height: 1.45;
}
.na-review-card p {
  margin: 0;
  font-size: 0.84rem;
  color: var(--na-muted);
  line-height: 1.55;
}
@media (max-width: 960px) {
  .na-two-col,
  .na-obs-metrics-grid,
  .na-mini-brand-grid,
  .na-reviews-grid {
    grid-template-columns: 1fr;
  }
}
@media (max-width: 520px) {
  .na-route-pills,
  .na-client-links-grid,
  .na-tools-grid {
    grid-template-columns: 1fr;
  }
}
</style>
