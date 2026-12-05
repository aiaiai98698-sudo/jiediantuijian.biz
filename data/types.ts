export type EvidenceStatus =
  | 'Verified'
  | 'Vendor Data'
  | 'User Provided'
  | 'Reported / Unverified'
  | 'Historical'
  | 'Measured Data'
  | 'Not Tested'
  | 'Unknown'
  | 'Conflicted'

export type MatrixCellStatus =
  | 'Measured Supported'
  | 'Measured Unavailable'
  | 'Partial'
  | 'Vendor Data'
  | 'Historical'
  | 'Not Tested'

export type BillingCycle =
  | '月付'
  | '季付'
  | '半年付'
  | '年付'
  | '两年付'
  | '三年付'
  | '一次性付费'

export interface PackageTier {
  name: string
  billingCycle: BillingCycle
  priceCny: number
  trafficLabel: string
  trafficGb: number | null
  trafficResetCycle: string
  isHistorical?: boolean
  note?: string
}

export interface SpeedRecordText {
  region: string
  latencyMs: number | null
  downloadMbps: number | null
  testedDateLabel: string
  periodLabel: string
  sourceType: EvidenceStatus
}

export interface StreamingSupportRecord {
  chatgpt: MatrixCellStatus
  claude: MatrixCellStatus
  gemini: MatrixCellStatus
  netflix: MatrixCellStatus
  disneyPlus: MatrixCellStatus
  youtube: MatrixCellStatus
  hboMax: MatrixCellStatus
  spotify: MatrixCellStatus
  tiktok: MatrixCellStatus
  note: string
  evidenceStatus: EvidenceStatus
}

export interface BrandClientPolicy {
  hasDedicatedClient: boolean
  supportsThirdPartySub: boolean | null // null = unknown/conflicted
  thirdPartyNote: string
  confirmedClients: string[]
}

export interface BrandProfile {
  brandId: string
  brandName: string
  slug: string
  archiveOrder: number
  commercialRank: number | null
  isPrimaryRecommended: boolean
  isHistoricalArchive: boolean
  completenessTier: 'A' | 'B' | 'C' | 'D'
  accentColor: string
  tagline: string
  officialWebsite: string | null
  promotionUrl: string
  altPromotionUrls?: string[]
  promotionCode: string | null
  altPromotionCodes?: string[]
  discountNote?: string
  operatingSince: string | null
  paymentMethods: string[]
  introduction: string
  routeTypes: string[]
  routeDetailNotes?: string[]
  nodeRegions: string[]
  nodeRegionCountsNote?: string
  nodeCountClaimed: string | null
  protocols: string[]
  observedTestProtocols?: string[]
  clientPolicy: BrandClientPolicy
  entrySummary: {
    monthlyMinPriceCny: number | null
    monthlyMinTrafficGb: number | null
    annualTotalPriceCny: number | null
    annualMonthlyTrafficGb: number | null
    annualizedEstimateCnyPerMonth: number | null
    oneTimeMinPriceCny: number | null
    label: string
  }
  packages: PackageTier[]
  historicalPackages?: PackageTier[]
  speedRecordsText: SpeedRecordText[]
  speedSnapshotId?: string
  streamingSupport: StreamingSupportRecord
  advantages: string[]
  limitations: string[]
  suitableUsers: string[]
  unsuitableUsers: string[]
  riskInformation: string[]
  comparisonClues: string[]
  sourceReferences: string[]
  evidenceStatus: EvidenceStatus
  verifiedAt: string
  updatedAt: string
}

export interface SpeedSnapshotAsset {
  id: string
  brandSlug: string
  brandName: string
  batchId: '2026-08-11' | '2026-08-19'
  imageUrl: string
  width?: number
  height?: number
  originalFilename: string
  testedAt: string
  testPeriod: string
  protocolDisplayed: string
  toolFamily: string
  backendNetwork: string
  threads?: string
  nodeSummary?: string
  dateConfidence: 'visible-in-image' | 'date-inferred-from-batch-time-visible-in-image'
  listedInManifest: boolean
  evidenceStatus: EvidenceStatus
  limitations: string[]
  reviewNote?: string
}

export interface NodeObservation {
  nodeId: string
  nodeName: string
  region: string
  country: string
  city: string
  brandId: string
  routeId: string
  protocol: string
  ipType: string
  latencyMs: number | null
  httpsPingMs: number | null
  downloadMbps: number | null
  downloadMBps: number | null
  peakMBps: number | null
  uploadMbps: number | null
  packetLossPct: number | null
  jitterMs: number | null
  udpType: string
  unlockSummary: string
  testedAt: string
  testPeriod: string
  testLocation: string
  networkProvider: string
  testClient: string
  testMethod: string
  sourceType: EvidenceStatus
  evidence: string
  verificationStatus: EvidenceStatus
  lastUpdated: string
}

export interface RouteEntity {
  routeId: string
  slug: string
  name: string
  shortName: string
  category: 'dedicated' | 'bgp' | 'transit' | 'direct' | 'ip'
  summary: string
  mechanism: string
  pros: string[]
  limitations: string[]
  costLevel: string
  commonMyths: string[]
  suitableScenarios: string[]
}

export interface RegionEntity {
  regionId: string
  slug: string
  name: string
  englishName: string
  macroArea: '亚太东亚' | '东南亚' | '北美' | '欧洲' | '跨洲其他'
  hasDedicatedGuide: boolean
  typicalLatencyRangeMs: string
  distanceFactor: string
  cableAndRoutingNotes: string
  useCases: string[]
  aiAndMediaNotes: string
  cautions: string[]
}

export interface ClientEntity {
  clientId: string
  slug: string
  name: string
  developer: string
  repoUrl: string
  officialSourceLabel: string
  platforms: Array<'Windows' | 'Android' | 'iOS' | 'iPadOS' | 'macOS' | 'Linux' | 'OpenWrt' | 'HarmonyOS' | 'NAS' | 'Docker'>
  architectures: string[]
  cores: string[]
  protocols: string[]
  subscriptionFormats: string[]
  features: string[]
  maintenanceStatus: 'Active' | 'Limited / Caution' | 'Check Upstream' | 'Paid App Store'
  pricingModel: '免费开源' | '免费/含内购' | '付费应用'
  limitationsAndWarnings: string[]
  hasDeepGuide: boolean
  verifiedAt: string
  sourceRef: string
}

export interface KeywordRecord {
  keyword: string
  searchIntent: 'Informational' | 'Commercial' | 'Transactional' | 'Navigational'
  priority: 'P0' | 'P1' | 'P2'
  topicCluster: string
  entity: string
  targetUrl: string
  contentType: string
  parentTopic: string
  relatedQueries: string
  internalLinks: string
  conversionDestination: string
  evidenceStatus: EvidenceStatus
  updateStatus: 'Published' | 'Planned'
}
