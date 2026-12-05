import type { BrandProfile } from '../types'
import { brandsPart1 } from './brands-data-part1'
import { brandsPart2 } from './brands-data-part2'

export const allBrands: BrandProfile[] = [...brandsPart1, ...brandsPart2]

export const brandBySlug = new Map<string, BrandProfile>(
  allBrands.map((b) => [b.slug, b]),
)

export const commercialRecommendedBrands = allBrands
  .filter((b) => b.commercialRank !== null)
  .sort((a, b) => (a.commercialRank ?? 999) - (b.commercialRank ?? 999))

export const activeBrands = allBrands.filter((b) => !b.isHistoricalArchive)

export const historicalBrands = allBrands.filter((b) => b.isHistoricalArchive)

export const primaryBrand = allBrands.find((b) => b.isPrimaryRecommended)!

export function getBrandBySlug(slug: string): BrandProfile | undefined {
  return brandBySlug.get(slug)
}
