import jsQR from 'jsqr'
import { parseScannedAssetId } from '@/lib/qr-utils'
import type { DecodedQrImage } from './inventory.types'

const MAX_DECODE_DIMENSION = 1600

export async function decodeQrImageFile(file: File): Promise<DecodedQrImage> {
  let bitmap: ImageBitmap
  try {
    bitmap = await createImageBitmap(file)
  } catch {
    return { assetId: null, error: 'Format gambar tidak didukung browser ini.' }
  }

  const scale = Math.min(
    1,
    MAX_DECODE_DIMENSION / Math.max(bitmap.width, bitmap.height),
  )
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(bitmap.width * scale)
  canvas.height = Math.round(bitmap.height * scale)
  const ctx = canvas.getContext('2d')
  if (!ctx) {
    bitmap.close()
    return { assetId: null, error: 'Gambar tidak dapat dibaca.' }
  }
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
  bitmap.close()

  const data = ctx.getImageData(0, 0, canvas.width, canvas.height)
  const found = jsQR(data.data, data.width, data.height)
  if (!found?.data) {
    return {
      assetId: null,
      error: 'QR Code tidak terbaca pada gambar. Coba foto lebih dekat.',
    }
  }
  return { assetId: parseScannedAssetId(found.data), error: null }
}
