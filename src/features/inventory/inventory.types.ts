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
  fileUrl?: string | null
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

export interface NewCertificateDraft {
  certificateNumber: string
  calibrationDate: string
  nextCalibrationDate: string
  issuer: string
  statedResult: string
}

export interface AssetEditDraft {
  assetId: string
  assetName: string
  serialNumber: string
}

export type ViewingDocument = {
  title: string
  fileUrl: string | null
}

export interface DecodedQrImage {
  assetId: string | null
  error: string | null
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

export interface ExcelColumnMapping {
  assetNameCol: number | null
  brandModelCol: number | null
  brandCol: number | null
  modelCol: number | null
  serialNumberCol: number | null
  conditionSingleCol: number | null
  conditionBCol: number | null
  conditionRRCol: number | null
  conditionRBCol: number | null
  inventoryNumberCol: number | null
  locationCol: number | null
  notesCol: number | null
}

export interface ExcelHeaderOption {
  index: number
  label: string
}

export interface ExcelPreviewRow {
  rowNumber: number
  assetName: string
  brand: string
  model: string
  serialNumber: string
  condition: AssetCondition | null
  inventoryNumber: string
  location: string | null
  rawLocation: string
  notes: string
  hasEmbeddedPhoto: boolean
  valid: boolean
  errors: string[]
  warnings: string[]
}

export interface ExcelPreviewData {
  fileName: string
  fileDigest: string
  alreadyImported: boolean
  headers: ExcelHeaderOption[]
  mapping: ExcelColumnMapping
  rows: ExcelPreviewRow[]
  summary: {
    totalRows: number
    validRows: number
    rejectedRows: number
    warningCount: number
    duplicateInventoryNumbers: string[]
  }
}

export interface ExcelCommitResult {
  importId: string
  fileName: string
  savedCount: number
  rejectedCount: number
  savedAssets: MedicalAsset[]
  rejectedRows: Array<{
    rowNumber: number
    assetName: string
    reasons: string[]
  }>
  warnings: string[]
}
