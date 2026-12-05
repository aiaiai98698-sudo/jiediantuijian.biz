import { defineConfig, type HeadConfig } from 'vitepress'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { allBrands } from '../../data/brands'
import { getVerificationHeadTags } from './site-verification'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const SITE_URL = 'https://jiediantuijian.biz'

const SEGMENT_MAP: Record<string, string> = {
  nodes: '节点指南',
  regions: '地区节点',
  routes: '线路实验室',
  recommend: '机场推荐',
  brands: '品牌数据库',
  reviews: '深度评测',
  pricing: '套餐价格',
  performance: '测速与数据',
  streaming: 'AI与流媒体',
  clients: '客户端中心',
  protocols: '网络协议',
  tutorials: '使用教程',
  troubleshooting: '故障诊断',
  tools: '工具中心',
  about: '关于与规范',
}

export default defineConfig({
  lang: 'zh-CN',
  title: 'NODE ATLAS｜节点推荐',
  titleTemplate: ':title｜NODE ATLAS',
  description: 'NODE ATLAS（节点推荐 jiediantuijian.biz）—— 围绕节点推荐、线路实验室、性能测速数据、33家机场品牌档案与代理客户端百科构建的中文专业网络资料平台。',
  cleanUrls: true,
  lastUpdated: true,
  srcExclude: ['project-audit/**', 'seo/**'],
  ignoreDeadLinks: false,

  markdown: {
    image: {
      lazyLoading: true,
    },
    config(md) {
      const defaultLinkOpen =
        md.renderer.rules.link_open ||
        ((tokens, idx, options, _env, self) => self.renderToken(tokens, idx, options))

      md.renderer.rules.link_open = (tokens, idx, options, env, self) => {
        const token = tokens[idx]
        const href = token.attrGet('href') || ''
        if (/^https?:\/\//i.test(href) && !/^https?:\/\/(?:www\.)?jiediantuijian\.biz(?:\/|$|\?|#)/i.test(href)) {
          const existingRel = token.attrGet('rel') || ''
          const relTokens = new Set(existingRel.split(/\s+/).filter(Boolean))
          relTokens.add('nofollow')
          relTokens.add('noopener')
          relTokens.add('noreferrer')
          token.attrSet('rel', Array.from(relTokens).join(' '))
          if (!token.attrGet('target')) {
            token.attrSet('target', '_blank')
          }
        }
        return defaultLinkOpen(tokens, idx, options, env, self)
      }
    },
  },

  vite: {
    resolve: {
      alias: {
        '@data': path.resolve(__dirname, '../../data'),
        '@components': path.resolve(__dirname, './components'),
      },
    },
    build: {
      chunkSizeWarningLimit: 1200,
    },
  },

  head: [
    ['link', { rel: 'icon', type: 'image/webp', href: '/avatar.webp' }],
    ['meta', { name: 'theme-color', content: '#102A43' }],
    ['meta', { property: 'og:site_name', content: 'NODE ATLAS｜节点推荐' }],
    ['meta', { property: 'og:locale', content: 'zh_CN' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ...getVerificationHeadTags(),
  ],

  transformHead({ pageData }) {
    const rawRel = pageData.relativePath.replace(/\.md$/, '')
    let cleanPath = rawRel === 'index' ? '/' : `/${rawRel.replace(/\/index$/, '')}`
    if (cleanPath !== '/' && !cleanPath.endsWith('/') && rawRel.endsWith('/index')) {
      cleanPath = `${cleanPath}/`
    }
    // 处理常规目录首页与具体页规范 URL
    const canonicalPath = cleanPath === '/404' ? '/404' : cleanPath
    const canonicalUrl = `${SITE_URL}${canonicalPath === '/' ? '/' : canonicalPath}`
    const title =
      cleanPath === '/'
        ? pageData.title || 'NODE ATLAS｜节点推荐'
        : pageData.title
          ? `${pageData.title}｜NODE ATLAS`
          : 'NODE ATLAS｜节点推荐'
    const description =
      pageData.description ||
      '专业节点知识库、IEPL/IPLC线路解析、实测性能数据中心与机场品牌消费决策平台。'
    const ogImagePath = typeof pageData.frontmatter?.ogImage === 'string' && pageData.frontmatter.ogImage.trim()
      ? pageData.frontmatter.ogImage.trim()
      : '/og-cover.png'
    const ogImageUrl = ogImagePath.startsWith('http')
      ? ogImagePath
      : `${SITE_URL}${ogImagePath.startsWith('/') ? ogImagePath : `/${ogImagePath}`}`

    const heads: HeadConfig[] = [
      ['link', { rel: 'canonical', href: canonicalUrl }],
      ['meta', { property: 'og:title', content: title }],
      ['meta', { property: 'og:description', content: description }],
      ['meta', { property: 'og:url', content: canonicalUrl }],
      ['meta', { property: 'og:type', content: cleanPath === '/' ? 'website' : 'article' }],
      ['meta', { property: 'og:image', content: ogImageUrl }],
      ['meta', { property: 'og:image:width', content: '1200' }],
      ['meta', { property: 'og:image:height', content: '630' }],
      ['meta', { property: 'og:image:alt', content: title }],
      ['meta', { name: 'twitter:title', content: title }],
      ['meta', { name: 'twitter:description', content: description }],
      ['meta', { name: 'twitter:image', content: ogImageUrl }],
    ]

    if (cleanPath === '/404') {
      heads.push(['meta', { name: 'robots', content: 'noindex, nofollow' }])
      return heads
    }

    const schemas: Record<string, unknown>[] = []

    if (cleanPath === '/') {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'NODE ATLAS｜节点推荐',
        alternateName: 'NODE ATLAS',
        url: SITE_URL,
        logo: `${SITE_URL}/avatar.webp`,
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'Editorial & Feedback',
          url: 'https://t.me/XXFF555333',
        },
      })
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'NODE ATLAS｜节点推荐',
        url: SITE_URL,
        inLanguage: 'zh-CN',
        potentialAction: {
          '@type': 'SearchAction',
          target: `${SITE_URL}/brands/?q={search_term_string}`,
          'query-input': 'required name=search_term_string',
        },
      })
    } else {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: title,
        description,
        url: canonicalUrl,
        inLanguage: 'zh-CN',
        isPartOf: { '@type': 'WebSite', url: SITE_URL, name: 'NODE ATLAS｜节点推荐' },
      })

      const segments = canonicalPath.split('/').filter(Boolean)
      const breadcrumbItems = [
        { '@type': 'ListItem', position: 1, name: '首页', item: `${SITE_URL}/` },
        ...segments.map((seg, idx) => {
          const isLast = idx === segments.length - 1
          return {
            '@type': 'ListItem',
            position: idx + 2,
            name: isLast ? pageData.title || SEGMENT_MAP[seg] || seg : SEGMENT_MAP[seg] || seg,
            item: isLast ? canonicalUrl : `${SITE_URL}/${segments.slice(0, idx + 1).join('/')}/`,
          }
        }),
      ]
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbItems,
      })

      const isContentDoc =
        cleanPath !== '/' &&
        cleanPath !== '/404' &&
        !cleanPath.startsWith('/tools') &&
        !cleanPath.startsWith('/about')

      if (
        isContentDoc ||
        pageData.frontmatter?.schemaType === 'Article' ||
        pageData.frontmatter?.pageType === 'review-editorial' ||
        pageData.frontmatter?.pageType === 'brand-dossier'
      ) {
        schemas.push({
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: pageData.title || title,
          description,
          image: [ogImageUrl],
          datePublished: pageData.frontmatter?.publishedAt || '2026-12-04',
          dateModified: pageData.frontmatter?.updatedAt || '2026-12-05',
          author: { '@type': 'Organization', name: 'NODE ATLAS 编辑与测试团队', url: SITE_URL },
          publisher: {
            '@type': 'Organization',
            name: 'NODE ATLAS｜节点推荐',
            url: SITE_URL,
            logo: {
              '@type': 'ImageObject',
              url: `${SITE_URL}/avatar.webp`,
            },
          },
          mainEntityOfPage: canonicalUrl,
        })
      }

      if (canonicalPath === '/brands' || canonicalPath === '/brands/') {
        schemas.push({
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: 'NODE ATLAS 机场品牌数据库（33家完整档案）',
          numberOfItems: allBrands.length,
          itemListElement: allBrands.map((b, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: b.brandName,
            url: `${SITE_URL}/brands/${b.slug}`,
          })),
        })
      }

      if (pageData.frontmatter?.schemaType === 'SoftwareApplication') {
        const isPaid = Boolean(pageData.frontmatter?.isPaidApp)
        const rawPrice = pageData.frontmatter?.appPrice
        const numericPrice =
          rawPrice !== undefined && rawPrice !== null && /^\d+(?:\.\d+)?$/.test(String(rawPrice).trim())
            ? String(rawPrice).trim()
            : isPaid
              ? undefined
              : '0'
        schemas.push({
          '@context': 'https://schema.org',
          '@type': 'SoftwareApplication',
          name: pageData.frontmatter?.appName || pageData.title,
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: pageData.frontmatter?.osList || 'Windows, macOS, Linux, Android, iOS',
          ...(numericPrice !== undefined
            ? {
                offers: {
                  '@type': 'Offer',
                  price: numericPrice,
                  priceCurrency: 'USD',
                },
              }
            : {}),
        })
      }

      if (Array.isArray(pageData.frontmatter?.faq) && pageData.frontmatter.faq.length > 0) {
        schemas.push({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: pageData.frontmatter.faq.map((item: { q: string; a: string }) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: { '@type': 'Answer', text: item.a },
          })),
        })
      }
    }

    for (const s of schemas) {
      heads.push(['script', { type: 'application/ld+json' }, JSON.stringify(s)])
    }
    return heads
  },

  themeConfig: {
    siteTitle: 'NODE ATLAS｜节点推荐',
    nav: [
      { text: '首页', link: '/' },
      {
        text: '节点指南',
        items: [
          { text: '节点推荐总指南', link: '/nodes/' },
          { text: '节点是什么', link: '/nodes/what-is-node' },
          { text: '节点如何选择', link: '/nodes/selection-guide' },
          { text: '节点地区大全 (14区)', link: '/regions/' },
          { text: '香港节点', link: '/regions/hong-kong' },
          { text: '日本节点', link: '/regions/japan' },
          { text: '新加坡节点', link: '/regions/singapore' },
          { text: '美国节点', link: '/regions/united-states' },
        ],
      },
      {
        text: '线路实验室',
        items: [
          { text: '线路技术总览', link: '/routes/' },
          { text: 'IEPL 专线详解', link: '/routes/iepl' },
          { text: 'IPLC 专线详解', link: '/routes/iplc' },
          { text: 'IEPL vs IPLC 区别', link: '/routes/iepl-vs-iplc' },
          { text: 'BGP 三网优化', link: '/routes/bgp' },
          { text: '原生 IP 与住宅 IP', link: '/routes/native-ip' },
          { text: '晚高峰降速机制', link: '/routes/peak-hour-drop' },
        ],
      },
      {
        text: '机场推荐',
        items: [
          { text: '机场推荐总览', link: '/recommend/' },
          { text: '商业顺位 vs 实测分层', link: '/recommend/rankings' },
          { text: '光速云深度评测（主推）', link: '/reviews/guangsuyun' },
          { text: '光速云套餐精算', link: '/pricing/guangsuyun-plans' },
          { text: '专线机场推荐', link: '/recommend/dedicated-line' },
          { text: 'AI 工具机场推荐', link: '/recommend/ai-tools' },
          { text: 'Clash 兼容机场', link: '/recommend/clash-compatible' },
        ],
      },
      { text: '品牌数据库', link: '/brands/' },
      {
        text: '测速与数据',
        items: [
          { text: '性能实验室总览', link: '/performance/' },
          { text: '2026-08 实测原档图库', link: '/performance/historical-archive' },
          { text: 'AI 工具可用性矩阵', link: '/streaming/ai-availability' },
          { text: '流媒体解锁矩阵', link: '/streaming/media-unlock' },
          { text: '网络拓扑观测原理', link: '/performance/topology' },
          { text: '测试方法与局限性', link: '/performance/methodology' },
        ],
      },
      {
        text: '客户端中心',
        items: [
          { text: '全平台客户端中心', link: '/clients/' },
          { text: 'Clash Verge Rev 百科', link: '/clients/clash-verge-rev' },
          { text: 'Windows 客户端', link: '/clients/windows' },
          { text: 'Android 客户端', link: '/clients/android' },
          { text: 'iOS / iPadOS 客户端', link: '/clients/ios' },
          { text: 'OpenWrt 软路由', link: '/clients/openwrt' },
          { text: '代理协议百科', link: '/protocols/' },
        ],
      },
      {
        text: '教程与诊断',
        items: [
          { text: '教程中心', link: '/tutorials/' },
          { text: '订阅导入与使用', link: '/tutorials/subscription-guide' },
          { text: '系统代理 vs TUN模式', link: '/tutorials/system-proxy-vs-tun' },
          { text: 'DNS 分流与防泄露', link: '/tutorials/dns-routing' },
          { text: '故障诊断中心', link: '/troubleshooting/' },
          { text: '节点超时排查', link: '/troubleshooting/node-timeout' },
          { text: '订阅失败修复', link: '/troubleshooting/subscription-failed' },
        ],
      },
      {
        text: '工具中心',
        items: [
          { text: '工具工作台总览', link: '/tools/' },
          { text: '节点选择助手', link: '/tools/node-selector' },
          { text: '机场套餐比较器', link: '/tools/package-comparator' },
          { text: '月流量计算器', link: '/tools/traffic-calculator' },
          { text: '客户端兼容性查询', link: '/tools/client-compatibility' },
          { text: '带宽与延迟换算', link: '/tools/performance-calc' },
          { text: '全库品牌筛选器', link: '/tools/brand-filter' },
        ],
      },
    ],

    sidebar: {
      '/nodes/': [
        {
          text: '节点基础与选择',
          items: [
            { text: '节点推荐总指南', link: '/nodes/' },
            { text: '节点是什么', link: '/nodes/what-is-node' },
            { text: '节点如何选择', link: '/nodes/selection-guide' },
            { text: '节点延迟详解', link: '/nodes/latency' },
            { text: '节点速度与带宽', link: '/nodes/speed-bandwidth' },
            { text: '如何判断节点稳定性', link: '/nodes/stability' },
            { text: '节点倍率是什么意思', link: '/nodes/multiplier' },
            { text: '节点常见问题 FAQ', link: '/nodes/faq' },
          ],
        },
        {
          text: '地区节点专题',
          items: [
            { text: '14 地区索引大全', link: '/regions/' },
            { text: '香港节点', link: '/regions/hong-kong' },
            { text: '日本节点', link: '/regions/japan' },
            { text: '台湾节点', link: '/regions/taiwan' },
            { text: '新加坡节点', link: '/regions/singapore' },
            { text: '美国节点', link: '/regions/united-states' },
            { text: '韩国节点', link: '/regions/south-korea' },
            { text: '欧洲节点 (英/德/法)', link: '/regions/europe' },
          ],
        },
      ],
      '/regions/': [
        {
          text: '节点地区知识库',
          items: [
            { text: '节点地区大全 (14区)', link: '/regions/' },
            { text: '香港节点', link: '/regions/hong-kong' },
            { text: '日本节点', link: '/regions/japan' },
            { text: '台湾节点', link: '/regions/taiwan' },
            { text: '新加坡节点', link: '/regions/singapore' },
            { text: '美国节点', link: '/regions/united-states' },
            { text: '韩国节点', link: '/regions/south-korea' },
            { text: '欧洲节点', link: '/regions/europe' },
          ],
        },
      ],
      '/routes/': [
        {
          text: '线路技术实验室',
          items: [
            { text: '线路技术总览', link: '/routes/' },
            { text: 'IEPL 专线', link: '/routes/iepl' },
            { text: 'IPLC 专线', link: '/routes/iplc' },
            { text: 'IEPL vs IPLC 区别', link: '/routes/iepl-vs-iplc' },
            { text: 'BGP 三网优化', link: '/routes/bgp' },
            { text: '中转线路与直连对比', link: '/routes/transit' },
            { text: '直连线路技术分析', link: '/routes/direct' },
            { text: '原生 IP 与住宅 IP', link: '/routes/native-ip' },
            { text: '独享原生 IP 与定制', link: '/routes/dedicated-ip' },
            { text: '晚高峰为什么会降速', link: '/routes/peak-hour-drop' },
            { text: '丢包率与抖动解析', link: '/routes/packet-loss-jitter' },
          ],
        },
      ],
      '/recommend/': [
        {
          text: '消费决策与场景推荐',
          items: [
            { text: '机场推荐总览', link: '/recommend/' },
            { text: '商业顺位 vs 实测分层榜', link: '/recommend/rankings' },
            { text: '稳定机场专题', link: '/recommend/stable' },
            { text: '高性价比机场', link: '/recommend/cost-effective' },
            { text: '低预算便宜机场', link: '/recommend/budget' },
            { text: '2020年起老牌机场', link: '/recommend/veteran' },
            { text: 'IEPL/IPLC 专线机场', link: '/recommend/dedicated-line' },
            { text: '大流量套餐机场', link: '/recommend/high-traffic' },
            { text: '灵活月付机场', link: '/recommend/monthly' },
            { text: '年付与不限时套餐', link: '/recommend/annual' },
            { text: 'AI 工具专用机场', link: '/recommend/ai-tools' },
            { text: '流媒体解锁机场', link: '/recommend/streaming' },
            { text: 'Clash 兼容机场', link: '/recommend/clash-compatible' },
            { text: '新手友好机场', link: '/recommend/beginners' },
            { text: '机场替代与容灾方案', link: '/recommend/alternatives' },
          ],
        },
      ],
      '/brands/': [
        {
          text: '数据库与价格',
          items: [
            { text: '33 家机场品牌库', link: '/brands/' },
            { text: '全库套餐价格总表', link: '/pricing/' },
            { text: '光速云套餐专题（主推）', link: '/pricing/guangsuyun-plans' },
          ],
        },
        {
          text: '商业展示顺位 (1–14)',
          items: allBrands
            .filter((b) => b.commercialRank !== null)
            .sort((a, b) => (a.commercialRank ?? 99) - (b.commercialRank ?? 99))
            .map((b) => ({
              text: `${b.commercialRank}. ${b.brandName}${b.isPrimaryRecommended ? ' ★主推' : ''}`,
              link: `/brands/${b.slug}`,
            })),
        },
        {
          text: '其余完整品牌档案 (15–33)',
          collapsed: false,
          items: allBrands
            .filter((b) => b.commercialRank === null)
            .map((b) => ({
              text: `${b.brandName}${b.isHistoricalArchive ? ' [历史]' : ''}`,
              link: `/brands/${b.slug}`,
            })),
        },
      ],
      '/reviews/': [
        {
          text: '深度评测报告',
          items: [
            { text: '评测中心总览', link: '/reviews/' },
            { text: '光速云深度评测（8000+字旗舰）', link: '/reviews/guangsuyun' },
            { text: '光速云 vs 同价位机场对比', link: '/reviews/guangsuyun-vs-competitors' },
            { text: '暮光加速深度评测', link: '/reviews/twilight' },
            { text: '飞猫云深度评测', link: '/reviews/flycat' },
            { text: '微风网络深度评测', link: '/reviews/breezenet' },
            { text: '星岛梦深度评测', link: '/reviews/xingdaomeng' },
            { text: '唯兔云深度评测', link: '/reviews/weituyun' },
          ],
        },
      ],
      '/pricing/': [
        {
          text: '套餐与计费数据库',
          items: [
            { text: '全库套餐价格总览', link: '/pricing/' },
            { text: '光速云套餐价格精算', link: '/pricing/guangsuyun-plans' },
            { text: '交互式套餐比较器', link: '/tools/package-comparator' },
          ],
        },
      ],
      '/performance/': [
        {
          text: 'Dark Performance Observatory',
          items: [
            { text: '性能实验室总览', link: '/performance/' },
            { text: '测试方法与局限说明', link: '/performance/methodology' },
            { text: '2026-08 实测截图原档库', link: '/performance/historical-archive' },
            { text: '延迟观测数据分析', link: '/performance/latency-data' },
            { text: '吞吐与下载速度分析', link: '/performance/speed-data' },
            { text: '晚高峰窗口观测', link: '/performance/peak-hour' },
            { text: '地区与运营商横向差异', link: '/performance/region-comparison' },
            { text: '网络拓扑观测原理', link: '/performance/topology' },
          ],
        },
        {
          text: 'AI 与流媒体矩阵',
          items: [
            { text: '可用性总览', link: '/streaming/' },
            { text: 'AI 工具可用性矩阵', link: '/streaming/ai-availability' },
            { text: '流媒体解锁矩阵', link: '/streaming/media-unlock' },
          ],
        },
      ],
      '/streaming/': [
        {
          text: 'AI 与流媒体矩阵',
          items: [
            { text: '可用性总览', link: '/streaming/' },
            { text: 'AI 工具可用性 (ChatGPT/Claude/Gemini)', link: '/streaming/ai-availability' },
            { text: '流媒体解锁 (Netflix/Disney+/TikTok)', link: '/streaming/media-unlock' },
            { text: '前往性能实验室', link: '/performance/' },
          ],
        },
      ],
      '/clients/': [
        {
          text: '按操作系统浏览',
          items: [
            { text: '客户端知识中心', link: '/clients/' },
            { text: 'Windows 客户端', link: '/clients/windows' },
            { text: 'Android 客户端', link: '/clients/android' },
            { text: 'iOS / iPadOS 客户端', link: '/clients/ios' },
            { text: 'macOS 客户端', link: '/clients/macos' },
            { text: 'Linux 客户端', link: '/clients/linux' },
            { text: 'OpenWrt 软路由', link: '/clients/openwrt' },
            { text: 'HarmonyOS / NAS / Docker', link: '/clients/other-devices' },
          ],
        },
        {
          text: '重点客户端实体百科',
          items: [
            { text: 'Clash Verge Rev（深度百科）', link: '/clients/clash-verge-rev' },
            { text: 'v2rayN', link: '/clients/v2rayn' },
            { text: 'FlClash', link: '/clients/flclash' },
            { text: 'Shadowrocket（小火箭）', link: '/clients/shadowrocket' },
            { text: 'v2rayNG', link: '/clients/v2rayng' },
            { text: 'Hiddify', link: '/clients/hiddify' },
            { text: 'Karing', link: '/clients/karing' },
            { text: 'OpenClash', link: '/clients/openclash' },
          ],
        },
      ],
      '/protocols/': [
        {
          text: '代理传输协议百科',
          items: [
            { text: '协议总览与选型', link: '/protocols/' },
            { text: 'VLESS & Reality', link: '/protocols/vless' },
            { text: 'Trojan', link: '/protocols/trojan' },
            { text: 'Shadowsocks', link: '/protocols/shadowsocks' },
            { text: 'Hysteria 2', link: '/protocols/hysteria2' },
          ],
        },
      ],
      '/tutorials/': [
        {
          text: '客户端使用与配置教程',
          items: [
            { text: '教程总览', link: '/tutorials/' },
            { text: '机场订阅导入入门', link: '/tutorials/subscription-guide' },
            { text: '单节点链接导入指南', link: '/tutorials/node-import' },
            { text: 'Clash 规则配置与覆写', link: '/tutorials/clash-config' },
            { text: '系统代理 vs TUN 模式', link: '/tutorials/system-proxy-vs-tun' },
            { text: 'DNS 分流与防泄露', link: '/tutorials/dns-routing' },
          ],
        },
      ],
      '/troubleshooting/': [
        {
          text: '连接故障诊断手册',
          items: [
            { text: '故障诊断总览', link: '/troubleshooting/' },
            { text: '节点超时/无法连接', link: '/troubleshooting/node-timeout' },
            { text: '订阅拉取更新失败', link: '/troubleshooting/subscription-failed' },
            { text: '速度慢与跑不满带宽', link: '/troubleshooting/slow-speed' },
            { text: '丢包与断流修复', link: '/troubleshooting/packet-loss-fix' },
            { text: '常见客户端报错排查', link: '/troubleshooting/client-errors' },
          ],
        },
      ],
      '/tools/': [
        {
          text: '交互工具工作台',
          items: [
            { text: '工具中心总览', link: '/tools/' },
            { text: '节点选择助手', link: '/tools/node-selector' },
            { text: '机场套餐比较器', link: '/tools/package-comparator' },
            { text: '月流量计算器', link: '/tools/traffic-calculator' },
            { text: '带宽与延迟知识换算', link: '/tools/performance-calc' },
            { text: '客户端兼容性查询', link: '/tools/client-compatibility' },
            { text: '全库品牌筛选器', link: '/tools/brand-filter' },
          ],
        },
      ],
    },

    outline: {
      level: [2, 3],
      label: '本页索引',
    },

    docFooter: {
      prev: '上一篇',
      next: '下一篇',
    },

    lastUpdated: {
      text: '最近更新',
    },
  },
})
