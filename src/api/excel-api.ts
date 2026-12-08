import { z } from 'zod'
import type {
  ExcelColumnMapping,
  ExcelCommitResult,
  ExcelPreviewData,
} from '@/features/inventory/inventory.types'
import { apiClient, assetSchema, extractApiError } from './inventory-api'

const excelMappingSchema = z.object({
  assetNameCol: z.number().nullable(),
  brandModelCol: z.number().nullable(),
  brandCol: z.number().nullable(),
  modelCol: z.number().nullable(),
  serialNumberCol: z.number().nullable(),
  conditionSingleCol: z.number().nullable(),
  conditionBCol: z.number().nullable(),
  conditionRRCol: z.number().nullable(),
  conditionRBCol: z.number().nullable(),
  inventoryNumberCol: z.number().nullable(),
  locationCol: z.number().nullable(),
  notesCol: z.number().nullable(),
})

const excelPreviewSchema = z.object({
  fileName: z.string(),
  fileDigest: z.string(),
  alreadyImported: z.boolean(),
  headers: z.array(z.object({ index: z.number(), label: z.string() })),
  mapping: excelMappingSchema,
  rows: z.array(
    z.object({
      rowNumber: z.number(),
      assetName: z.string(),
      brand: z.string(),
      model: z.string(),
      serialNumber: z.string(),
      condition: z.enum(['B', 'RR', 'RB']).nullable(),
      inventoryNumber: z.string(),
      location: z.string().nullable(),
      rawLocation: z.string(),
      notes: z.string(),
      hasEmbeddedPhoto: z.boolean(),
      valid: z.boolean(),
      errors: z.array(z.string()),
      warnings: z.array(z.string()),
    }),
  ),
  summary: z.object({
    totalRows: z.number(),
    validRows: z.number(),
    rejectedRows: z.number(),
    warningCount: z.number(),
    duplicateInventoryNumbers: z.array(z.string()),
  }),
})

const excelCommitSchema = z.object({
  importId: z.string(),
  fileName: z.string(),
  savedCount: z.number(),
  rejectedCount: z.number(),
  savedAssets: z.array(assetSchema),
  rejectedRows: z.array(
    z.object({
      rowNumber: z.number(),
      assetName: z.string(),
      reasons: z.array(z.string()),
    }),
  ),
  warnings: z.array(z.string()),
})

export async function previewExcelImportApi(
  file: File,
  mapping?: Partial<ExcelColumnMapping>,
): Promise<ExcelPreviewData> {
  try {
    const formData = new FormData()
    formData.append('file', file)
    if (mapping) {
      formData.append('mapping', JSON.stringify(mapping))
    }
    const response = await apiClient.post('/imports/preview', formData)
    return excelPreviewSchema.parse(response.data)
  } catch (err) {
    throw extractApiError(err)
  }
}

export async function commitExcelImportApi(
  file: File,
  mapping?: Partial<ExcelColumnMapping>,
  confirmReimport = false,
): Promise<ExcelCommitResult> {
  try {
    const formData = new FormData()
    formData.append('file', file)
    if (mapping) {
      formData.append('mapping', JSON.stringify(mapping))
    }
    formData.append('confirmReimport', confirmReimport ? 'true' : 'false')
    const response = await apiClient.post('/imports/commit', formData)
    return excelCommitSchema.parse(response.data)
  } catch (err) {
    throw extractApiError(err)
  }
}
