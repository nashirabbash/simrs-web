import { CONDITION_META } from './inventory.constants'
import type {
  InventoryFilter,
  InventoryView,
  MedicalAsset,
  SortColumn,
  SortDirection,
} from './inventory.types'

const textCollator = new Intl.Collator('id', {
  numeric: true,
  sensitivity: 'base',
})

function hasConfirmedCertificate(asset: MedicalAsset): boolean {
  return asset.certificates.some((cert) => cert.matchingStatus === 'confirmed')
}

function matchesFilter(asset: MedicalAsset, filter: InventoryFilter): boolean {
  if (filter === 'all') return true
  if (filter === 'certified') return hasConfirmedCertificate(asset)
  return asset.condition === filter
}

function matchesQuery(asset: MedicalAsset, normalizedQuery: string): boolean {
  if (!normalizedQuery) return true
  const searchableFields = [
    asset.assetId,
    asset.assetName,
    asset.brand,
    asset.model,
    asset.serialNumber,
    asset.inventoryNumber,
    asset.location ?? '',
    asset.notes,
    CONDITION_META[asset.condition].label,
    asset.condition,
  ]
  return searchableFields.some((field) =>
    field.toLowerCase().includes(normalizedQuery),
  )
}

function compareAssets(
  first: MedicalAsset,
  second: MedicalAsset,
  column: SortColumn,
  direction: SortDirection,
): number {
  const factor = direction === 'ascending' ? 1 : -1

  if (column === 'condition') {
    return (
      factor *
      (CONDITION_META[first.condition].sortRank -
        CONDITION_META[second.condition].sortRank)
    )
  }

  const getValue = (asset: MedicalAsset): string => {
    switch (column) {
      case 'assetName':
        return asset.assetName
      case 'brand':
        return asset.brand
      case 'model':
        return asset.model
      case 'serialNumber':
        return asset.serialNumber
      case 'inventoryNumber':
        return asset.inventoryNumber
      case 'location':
        return asset.location ?? ''
    }
  }

  return factor * textCollator.compare(getValue(first), getValue(second))
}

export function buildInventoryView(
  assets: MedicalAsset[],
  searchQuery: string,
  activeFilter: InventoryFilter,
  sortColumn: SortColumn | null,
  sortDirection: SortDirection,
): InventoryView {
  const activeAssets = assets.filter((asset) => asset.archivedAt === null)

  const inventoryCounts = new Map<string, number>()
  let good = 0
  let minorDamage = 0
  let majorDamage = 0
  let certified = 0

  for (const asset of activeAssets) {
    if (asset.condition === 'B') good += 1
    if (asset.condition === 'RR') minorDamage += 1
    if (asset.condition === 'RB') majorDamage += 1
    if (hasConfirmedCertificate(asset)) certified += 1

    const trimmedInventoryNumber = asset.inventoryNumber.trim()
    if (trimmedInventoryNumber) {
      inventoryCounts.set(
        trimmedInventoryNumber,
        (inventoryCounts.get(trimmedInventoryNumber) ?? 0) + 1,
      )
    }
  }

  const duplicateInventoryNumbers = [...inventoryCounts.entries()]
    .filter(([, count]) => count > 1)
    .map(([inventoryNumber]) => inventoryNumber)

  const normalizedQuery = searchQuery.trim().toLowerCase()
  const filtered = activeAssets.filter(
    (asset) =>
      matchesFilter(asset, activeFilter) &&
      matchesQuery(asset, normalizedQuery),
  )

  const visibleAssets = sortColumn
    ? [...filtered].sort((first, second) =>
        compareAssets(first, second, sortColumn, sortDirection),
      )
    : filtered

  return {
    visibleAssets,
    counts: {
      total: activeAssets.length,
      good,
      minorDamage,
      majorDamage,
      certified,
    },
    duplicateInventoryNumbers,
  }
}
