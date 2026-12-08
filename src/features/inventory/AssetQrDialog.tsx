import { useMemo } from 'react'
import { DownloadIcon, PrinterIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  buildAssetQrUrl,
  buildQrMatrix,
  downloadQrSticker,
} from '@/lib/qr-utils'
import type { MedicalAsset } from './inventory.types'

interface AssetQrDialogProps {
  asset: MedicalAsset | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function AssetQrDialog({
  asset,
  open,
  onOpenChange,
}: AssetQrDialogProps) {
  const qrPayload = useMemo(() => {
    if (!asset) return null
    const url = buildAssetQrUrl(asset.assetId)
    return {
      url,
      matrix: buildQrMatrix(url),
    }
  }, [asset])

  return (
    <Dialog open={open && Boolean(asset)} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-xs">
        {asset && qrPayload && (
          <div className="flex flex-col gap-4">
            <DialogHeader className="items-center text-center">
              <DialogTitle>QR Code</DialogTitle>
              <DialogDescription className="sr-only">
                Template label QR Code untuk {asset.assetName}
              </DialogDescription>
            </DialogHeader>

            <div className="qr-print-area mx-auto flex w-full justify-center">
              <div className="qr-sticker flex w-full max-w-60 flex-col items-center rounded-2xl p-4 text-center">
                <svg
                  role="img"
                  aria-label={`QR Code ${asset.assetName}`}
                  viewBox={`0 0 ${qrPayload.matrix.viewSize} ${qrPayload.matrix.viewSize}`}
                  className="size-44 shrink-0"
                  shapeRendering="crispEdges"
                >
                  <rect
                    width={qrPayload.matrix.viewSize}
                    height={qrPayload.matrix.viewSize}
                    fill="#ffffff"
                  />
                  <path d={qrPayload.matrix.pathData} fill="#000000" />
                </svg>

                <div className="mt-3 flex flex-col gap-1">
                  <span className="text-sm leading-tight font-bold text-black">
                    {asset.assetName}
                  </span>
                  <span className="font-mono text-xs text-neutral-900">
                    {asset.serialNumber || '—'}
                  </span>
                  <span className="qr-sticker-sub font-mono text-[11px]">
                    {asset.inventoryNumber || '—'}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <Button
                type="button"
                onClick={() => downloadQrSticker(asset)}
                className="h-10 w-full rounded-2xl bg-brand text-brand-foreground hover:bg-brand/90"
              >
                <DownloadIcon data-icon="inline-start" />
                Download QR Code
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => window.print()}
                className="h-9 w-full rounded-2xl"
              >
                <PrinterIcon data-icon="inline-start" />
                Cetak Label
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
