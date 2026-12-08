import QRCode from 'qrcode'
import type { MedicalAsset } from '@/features/inventory/inventory.types'

export function buildAssetQrUrl(assetId: string): string {
  const path = `/mobile/assets/${encodeURIComponent(assetId)}`
  if (typeof window !== 'undefined' && window.location.origin) {
    return `${window.location.origin}${path}`
  }
  return path
}

export function parseScannedAssetId(rawValue: string): string | null {
  const trimmed = rawValue.trim()
  if (!trimmed) return null

  const directMatch = /^(AST-\d{3,8})$/i.exec(trimmed)
  if (directMatch?.[1]) {
    return directMatch[1].toUpperCase()
  }

  const relativeMatch = /^\/(?:mobile\/)?assets\/([A-Za-z0-9_-]+)\/?$/i.exec(
    trimmed,
  )
  if (relativeMatch?.[1]) {
    return decodeURIComponent(relativeMatch[1]).toUpperCase()
  }

  try {
    const parsed = new URL(trimmed)
    const pathMatch = /^\/(?:mobile\/)?assets\/([A-Za-z0-9_-]+)\/?$/i.exec(
      parsed.pathname,
    )
    if (pathMatch?.[1]) {
      return decodeURIComponent(pathMatch[1]).toUpperCase()
    }
  } catch {
    return null
  }

  return null
}

export function buildQrMatrix(value: string) {
  const qr = QRCode.create(value, { errorCorrectionLevel: 'M' })
  const size = qr.modules.size
  const quiet = 2
  const commands: string[] = []

  for (let row = 0; row < size; row += 1) {
    for (let col = 0; col < size; col += 1) {
      if (qr.modules.get(row, col)) {
        commands.push(`M${col + quiet},${row + quiet}h1v1h-1z`)
      }
    }
  }

  return {
    modules: qr.modules,
    size,
    quiet,
    pathData: commands.join(''),
    viewSize: size + quiet * 2,
  }
}

function slugifyFilePart(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

export function downloadQrSticker(asset: MedicalAsset) {
  const qrUrl = buildAssetQrUrl(asset.assetId)
  const { modules, size } = buildQrMatrix(qrUrl)
  const width = 600
  const height = 800
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, width, height)

  ctx.save()
  ctx.strokeStyle = '#9ca3af'
  ctx.lineWidth = 4
  ctx.setLineDash([12, 10])
  ctx.beginPath()
  ctx.roundRect(24, 24, width - 48, height - 48, 32)
  ctx.stroke()
  ctx.restore()

  ctx.textAlign = 'center'
  ctx.textBaseline = 'top'
  ctx.fillStyle = '#4b5563'
  ctx.font = '600 20px Inter, system-ui, sans-serif'
  ctx.fillText('RS JIWA MENUR · IPSRS', width / 2, 52, 512)

  const qrAreaSize = 420
  const cell = Math.floor(qrAreaSize / size)
  const actualQrSize = cell * size
  const offsetX = Math.floor((width - actualQrSize) / 2)
  const offsetY = 92

  ctx.fillStyle = '#000000'
  for (let row = 0; row < size; row += 1) {
    for (let col = 0; col < size; col += 1) {
      if (modules.get(row, col)) {
        ctx.fillRect(offsetX + col * cell, offsetY + row * cell, cell, cell)
      }
    }
  }

  ctx.fillStyle = '#000000'
  ctx.font = '700 30px Inter, system-ui, sans-serif'
  ctx.fillText(asset.assetName, width / 2, offsetY + actualQrSize + 34, 512)

  ctx.fillStyle = '#ea580c'
  ctx.font = '700 24px ui-monospace, SFMono-Regular, Menlo, monospace'
  ctx.fillText(asset.assetId, width / 2, offsetY + actualQrSize + 76, 512)

  ctx.fillStyle = '#111827'
  ctx.font = '500 22px ui-monospace, SFMono-Regular, Menlo, monospace'
  ctx.fillText(
    `SN: ${asset.serialNumber || '—'}`,
    width / 2,
    offsetY + actualQrSize + 112,
    512,
  )

  ctx.fillStyle = '#4b5563'
  ctx.font = '400 20px ui-monospace, SFMono-Regular, Menlo, monospace'
  ctx.fillText(
    `Inv: ${asset.inventoryNumber || '—'}`,
    width / 2,
    offsetY + actualQrSize + 146,
    512,
  )

  const link = document.createElement('a')
  const namePart = slugifyFilePart(asset.assetName) || 'alkes'
  const idPart = slugifyFilePart(asset.assetId)
  link.download = `qr-${idPart}-${namePart}.png`
  link.href = canvas.toDataURL('image/png')
  link.click()
}
