import axios, { AxiosError } from 'axios'
import { z } from 'zod'
import type {
  AssetCondition,
  MedicalAsset,
  NewAssetDraft,
  NewCertificateDraft,
} from '@/features/inventory/inventory.types'

export const apiClient = axios.create({
  baseURL: '/api',
  timeout: 30000,
})

const certificateSchema = z.object({
  certificateId: z.string(),
  certificateNumber: z.string(),
  calibrationDate: z.string(),
  nextCalibrationDate: z.string().nullable(),
  issuer: z.string(),
  statedResult: z.string(),
  fileUrl: z.string().nullable().optional(),
  matchingStatus: z.enum(['confirmed', 'pending', 'needs_review']),
})

export const assetSchema = z.object({
  assetId: z.string(),
  assetName: z.string(),
  brand: z.string(),
  model: z.string(),
  serialNumber: z.string(),
  condition: z.enum(['B', 'RR', 'RB']),
  inventoryNumber: z.string(),
  photoUrl: z.string().nullable(),
  location: z.string().nullable(),
  notes: z.string(),
  archivedAt: z.string().nullable(),
  certificates: z.array(certificateSchema),
})

const assetListResponseSchema = z.object({
  assets: z.array(assetSchema),
})

const singleAssetResponseSchema = z.object({
  asset: assetSchema,
})

const createInputSchema = z.object({
  assetName: z.string().trim().min(1, 'Nama barang wajib diisi.'),
  brand: z.string().trim(),
  model: z.string().trim(),
  serialNumber: z.string().trim(),
  condition: z.enum(['B', 'RR', 'RB']),
  inventoryNumber: z.string().trim(),
  location: z
    .string()
    .trim()
    .min(1, 'Tempat wajib dipilih untuk entri manual baru.'),
  notes: z.string().trim(),
})

export function extractApiError(err: unknown): Error {
  if (err instanceof AxiosError) {
    const data = err.response?.data as
      { error?: string; code?: string } | undefined
    if (data?.code === 'REIMPORT_CONFIRM_REQUIRED') {
      return new Error(`REIMPORT_CONFIRM_REQUIRED:${data.error ?? ''}`)
    }
    if (data?.error) {
      return new Error(data.error)
    }
  }
  if (err instanceof z.ZodError) {
    return new Error(err.issues.map((item) => item.message).join(' '))
  }
  if (err instanceof Error) return err
  return new Error('Permintaan ke server gagal.')
}

export async function fetchAssets(): Promise<MedicalAsset[]> {
  try {
    const response = await apiClient.get('/assets')
    return assetListResponseSchema.parse(response.data).assets
  } catch (err) {
    throw extractApiError(err)
  }
}

export async function fetchAssetById(
  assetId: string,
): Promise<MedicalAsset | null> {
  try {
    const response = await apiClient.get(
      `/assets/${encodeURIComponent(assetId)}`,
    )
    return singleAssetResponseSchema.parse(response.data).asset
  } catch (err) {
    if (err instanceof AxiosError && err.response?.status === 404) {
      return null
    }
    throw extractApiError(err)
  }
}

export async function postNewAsset(
  input: NewAssetDraft,
): Promise<MedicalAsset> {
  try {
    const validated = createInputSchema.parse(input)
    const response = await apiClient.post('/assets', validated)
    return singleAssetResponseSchema.parse(response.data).asset
  } catch (err) {
    throw extractApiError(err)
  }
}

export interface PatchAssetInput {
  assetId: string
  assetName?: string
  brand?: string
  model?: string
  serialNumber?: string
  condition?: AssetCondition
  inventoryNumber?: string
  location?: string | null
  notes?: string
  archived?: boolean
}

export async function patchAssetApi(
  input: PatchAssetInput,
): Promise<MedicalAsset> {
  try {
    const { assetId, ...fields } = input
    const response = await apiClient.patch(
      `/assets/${encodeURIComponent(assetId)}`,
      fields,
    )
    return singleAssetResponseSchema.parse(response.data).asset
  } catch (err) {
    throw extractApiError(err)
  }
}

export async function uploadAssetPhotoApi(
  assetId: string,
  file: File,
): Promise<MedicalAsset> {
  try {
    const formData = new FormData()
    formData.append('file', file)
    const response = await apiClient.post(
      `/assets/${encodeURIComponent(assetId)}/photo`,
      formData,
    )
    return singleAssetResponseSchema.parse(response.data).asset
  } catch (err) {
    throw extractApiError(err)
  }
}

export async function uploadAssetCertificateApi(
  assetId: string,
  meta: NewCertificateDraft,
  file: File | null,
): Promise<MedicalAsset> {
  try {
    const formData = new FormData()
    formData.append('certificateNumber', meta.certificateNumber.trim())
    formData.append('calibrationDate', meta.calibrationDate.trim())
    formData.append('nextCalibrationDate', meta.nextCalibrationDate.trim())
    formData.append('issuer', meta.issuer.trim())
    formData.append('statedResult', meta.statedResult.trim())
    if (file) {
      formData.append('file', file)
    }
    const response = await apiClient.post(
      `/assets/${encodeURIComponent(assetId)}/certificates`,
      formData,
    )
    return singleAssetResponseSchema.parse(response.data).asset
  } catch (err) {
    throw extractApiError(err)
  }
}
