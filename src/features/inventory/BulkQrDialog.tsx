import { useMemo } from 'react'
import { PrinterIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { buildAssetQrUrl, buildQrMatrix } from '@/lib/qr-utils'
import type { MedicalAsset } from './inventory.types'

interface BulkQrDialogProps {
  assets: MedicalAsset[]
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function BulkQrDialog({
  assets,
  open,
  onOpenChange,
}: BulkQrDialogProps) {
  const stickers = useMemo(() => {
    if (!open) return []
    return assets.map((asset) => {
      const url = buildAssetQrUrl(asset.assetId)
      return {
        asset,
        matrix: buildQrMatrix(url),
      }
    })
  }, [assets, open])

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle>Cetak QR Code Massal ({assets.length} Unit)</DialogTitle>
          <DialogDescription>
            Pastikan identitas unit sesuai sebelum menempelkan stiker QR pada
            alat fisik.
          </DialogDescription>
        </DialogHeader>

        <div className="qr-print-area">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {stickers.map(({ asset, matrix }) => (
              <div
                key={asset.assetId}
                className="qr-sticker flex flex-col items-center rounded-xl p-3 text-center break-inside-avoid"
              >
                <span className="mb-1 text-[9px] font-semibold tracking-wider text-neutral-600 uppercase">
                  RS Jiwa Menur · IPSRS
                </span>
                <svg
                  role="img"
                  aria-label={`QR ${asset.assetName}`}
                  viewBox={`0 0 ${matrix.viewSize} ${matrix.viewSize}`}
                  className="size-28 shrink-0"
                  shapeRendering="crispEdges"
                >
                  <rect
                    width={matrix.viewSize}
                    height={matrix.viewSize}
                    fill="#ffffff"
                  />
                  <path d={matrix.pathData} fill="#000000" />
                </svg>
                <span className="mt-1.5 line-clamp-1 text-xs font-bold text-black">
                  {asset.assetName}
                </span>
                <span className="font-mono text-[11px] font-bold text-orange-600">
                  {asset.assetId}
                </span>
                <span className="line-clamp-1 font-mono text-[10px] text-neutral-700">
                  SN: {asset.serialNumber || '—'}
                </span>
                <span className="qr-sticker-sub line-clamp-1 font-mono text-[10px]">
                  Inv: {asset.inventoryNumber || '—'}
                </span>
              </div>
            ))}
          </div>
        </div>

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
          >
            Tutup
          </Button>
          <Button
            type="button"
            onClick={() => window.print()}
            className="bg-brand text-brand-foreground hover:bg-brand/90"
          >
            <PrinterIcon data-icon="inline-start" />
            Cetak Semua Label ({assets.length})
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
