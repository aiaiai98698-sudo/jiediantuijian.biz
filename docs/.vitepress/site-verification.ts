import type { HeadConfig } from 'vitepress'

/**
 * 搜索引擎所有权验证配置（通过构建环境变量注入，禁止提交私密凭证或假占位符）。
 * 未配置或为空字符串时不会向 HTML <head> 输出任何验证 <meta> 标签。
 */
export const SITE_VERIFICATION = {
  google: (process.env.SITE_VERIFY_GOOGLE ?? '').trim(),
  bing: (process.env.SITE_VERIFY_BING ?? '').trim(),
  baidu: (process.env.SITE_VERIFY_BAIDU ?? '').trim(),
  shenma: (process.env.SITE_VERIFY_SHENMA ?? '').trim(),
} as const

export interface VerificationMetaSpec {
  platform: 'Google Search Console' | 'Bing Webmaster Tools' | '百度搜索资源平台' | '神马站长平台'
  envKey: string
  metaName: string
  value: string
  status: 'configured' | 'unconfigured'
}

export function getVerificationSpecs(): VerificationMetaSpec[] {
  return [
    {
      platform: 'Google Search Console',
      envKey: 'SITE_VERIFY_GOOGLE',
      metaName: 'google-site-verification',
      value: SITE_VERIFICATION.google,
      status: SITE_VERIFICATION.google ? 'configured' : 'unconfigured',
    },
    {
      platform: 'Bing Webmaster Tools',
      envKey: 'SITE_VERIFY_BING',
      metaName: 'msvalidate.01',
      value: SITE_VERIFICATION.bing,
      status: SITE_VERIFICATION.bing ? 'configured' : 'unconfigured',
    },
    {
      platform: '百度搜索资源平台',
      envKey: 'SITE_VERIFY_BAIDU',
      metaName: 'baidu-site-verification',
      value: SITE_VERIFICATION.baidu,
      status: SITE_VERIFICATION.baidu ? 'configured' : 'unconfigured',
    },
    {
      platform: '神马站长平台',
      envKey: 'SITE_VERIFY_SHENMA',
      metaName: 'shenma-site-verification',
      value: SITE_VERIFICATION.shenma,
      status: SITE_VERIFICATION.shenma ? 'configured' : 'unconfigured',
    },
  ]
}

export function getVerificationHeadTags(): HeadConfig[] {
  return getVerificationSpecs()
    .filter((spec) => spec.value.length > 0)
    .map((spec) => ['meta', { name: spec.metaName, content: spec.value }] satisfies HeadConfig)
}
