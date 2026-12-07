import { useMemo } from 'react'
import { DownloadIcon } from 'lucide-react'
import QRCode from 'qrcode'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import type { MedicalAsset } from './inventory.types'

interface AssetQrDialogProps {
  asset: MedicalAsset | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

function buildQrMatrix(value: string) {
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

function downloadQrSticker(asset: MedicalAsset) {
  const { modules, size } = buildQrMatrix(`/assets/${asset.assetId}`)
  const width = 600
  const height = 760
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

  const qrAreaSize = 440
  const cell = Math.floor(qrAreaSize / size)
  const actualQrSize = cell * size
  const offsetX = Math.floor((width - actualQrSize) / 2)
  const offsetY = 76

  ctx.fillStyle = '#000000'
  for (let row = 0; row < size; row += 1) {
    for (let col = 0; col < size; col += 1) {
      if (modules.get(row, col)) {
        ctx.fillRect(offsetX + col * cell, offsetY + row * cell, cell, cell)
      }
    }
  }

  ctx.textAlign = 'center'
  ctx.textBaseline = 'top'

  ctx.fillStyle = '#000000'
  ctx.font = '700 32px Inter, system-ui, sans-serif'
  ctx.fillText(asset.assetName, width / 2, offsetY + actualQrSize + 44, 512)

  ctx.fillStyle = '#111827'
  ctx.font = '500 26px ui-monospace, SFMono-Regular, Menlo, monospace'
  ctx.fillText(
    asset.serialNumber || '—',
    width / 2,
    offsetY + actualQrSize + 94,
    512,
  )

  ctx.fillStyle = '#4b5563'
  ctx.font = '400 24px ui-monospace, SFMono-Regular, Menlo, monospace'
  ctx.fillText(
    asset.inventoryNumber || '—',
    width / 2,
    offsetY + actualQrSize + 134,
    512,
  )

  const link = document.createElement('a')
  const namePart = slugifyFilePart(asset.assetName) || 'alkes'
  const idPart = slugifyFilePart(asset.serialNumber || asset.assetId)
  link.download = `qr-${namePart}-${idPart}.png`
  link.href = canvas.toDataURL('image/png')
  link.click()
}

export function AssetQrDialog({
  asset,
  open,
  onOpenChange,
}: AssetQrDialogProps) {
  const qrData = useMemo(() => {
    if (!asset) return null
    return buildQrMatrix(`/assets/${asset.assetId}`)
  }, [asset])

  return (
    <Dialog open={open && Boolean(asset)} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-xs">
        {asset && qrData && (
          <div className="flex flex-col gap-5">
            <DialogHeader className="items-center text-center">
              <DialogTitle>QR Code</DialogTitle>
              <DialogDescription className="sr-only">
                Template label QR Code untuk {asset.assetName}
              </DialogDescription>
            </DialogHeader>

            <div className="qr-sticker mx-auto flex w-full max-w-60 flex-col items-center rounded-2xl p-4 text-center">
              <svg
                role="img"
                aria-label={`QR Code ${asset.assetName}`}
                viewBox={`0 0 ${qrData.viewSize} ${qrData.viewSize}`}
                className="size-44 shrink-0"
                shapeRendering="crispEdges"
              >
                <rect
                  width={qrData.viewSize}
                  height={qrData.viewSize}
                  fill="#ffffff"
                />
                <path d={qrData.pathData} fill="#000000" />
              </svg>

              <div className="mt-3 flex flex-col gap-1">
                <span className="text-sm leading-tight font-bold">
                  {asset.assetName}
                </span>
                <span className="font-mono text-xs">
                  {asset.serialNumber || '—'}
                </span>
                <span className="qr-sticker-sub font-mono text-[11px]">
                  {asset.inventoryNumber || '—'}
                </span>
              </div>
            </div>

            <Button
              type="button"
              onClick={() => downloadQrSticker(asset)}
              className="h-10 w-full rounded-2xl bg-brand text-brand-foreground hover:bg-brand/90"
            >
              <DownloadIcon data-icon="inline-start" />
              Download QR Code
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
