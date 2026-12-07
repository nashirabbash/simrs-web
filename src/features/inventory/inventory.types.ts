export type AssetCondition = 'B' | 'RR' | 'RB'

export type InventoryFilter = 'all' | AssetCondition | 'certified'

export type SortColumn =
  | 'assetName'
  | 'brand'
  | 'model'
  | 'serialNumber'
  | 'condition'
  | 'inventoryNumber'
  | 'location'

export type SortDirection = 'ascending' | 'descending'

export interface CalibrationCertificate {
  certificateId: string
  certificateNumber: string
  calibrationDate: string
  nextCalibrationDate: string | null
  issuer: string
  statedResult: string
  matchingStatus: 'confirmed' | 'pending' | 'needs_review'
}

export interface MedicalAsset {
  assetId: string
  assetName: string
  brand: string
  model: string
  serialNumber: string
  condition: AssetCondition
  inventoryNumber: string
  photoUrl: string | null
  location: string | null
  notes: string
  archivedAt: string | null
  certificates: CalibrationCertificate[]
}

export interface NewAssetDraft {
  assetName: string
  brand: string
  model: string
  serialNumber: string
  condition: AssetCondition
  inventoryNumber: string
  location: string
  notes: string
}

export interface InventoryCounts {
  total: number
  good: number
  minorDamage: number
  majorDamage: number
  certified: number
}

export interface InventoryView {
  visibleAssets: MedicalAsset[]
  counts: InventoryCounts
  duplicateInventoryNumbers: string[]
}
