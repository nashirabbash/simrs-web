import { useMemo } from 'react'
import { CheckIcon, ChevronRightIcon, DownloadIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible'
import { Separator } from '@/components/ui/separator'
import { Textarea } from '@/components/ui/textarea'
import {
  buildAssetQrUrl,
  buildQrMatrix,
  downloadQrSticker,
} from '@/lib/qr-utils'
import { useAppDispatch, useAppSelector } from '@/store'
import { setStatusBanner } from '@/store/inventory-slice'
import {
  cancelEditingNotes,
  setNotesDraft,
  startEditingNotes,
} from '@/store/workflow-slice'
import { useUpdateAssetMutation } from './hooks/useUpdateAssetMutation'
import type { MedicalAsset } from './inventory.types'

interface MobileAssetIdentityCardProps {
  asset: MedicalAsset
}

export function MobileAssetIdentityCard({
  asset,
}: MobileAssetIdentityCardProps) {
  const dispatch = useAppDispatch()
  const { notesAssetId, notesDraft } = useAppSelector((state) => state.workflow)
  const updateMutation = useUpdateAssetMutation()
  const isEditingNotes = notesAssetId === asset.assetId

  const qrMatrix = useMemo(
    () => buildQrMatrix(buildAssetQrUrl(asset.assetId)),
    [asset.assetId],
  )

  return (
    <div className="flex flex-col rounded-2xl bg-surface-subtle px-4">
      <div className="flex items-center justify-between gap-4 py-3 text-sm">
        <span className="text-muted-foreground">Merk</span>
        <span className="text-right font-medium text-foreground">
          {asset.brand || '—'}
        </span>
      </div>
      <Separator className="bg-border/60" />
      <div className="flex items-center justify-between gap-4 py-3 text-sm">
        <span className="text-muted-foreground">Model</span>
        <span className="text-right font-medium text-foreground">
          {asset.model || '—'}
        </span>
      </div>
      <Separator className="bg-border/60" />
      <div className="flex items-center justify-between gap-4 py-3 text-sm">
        <span className="text-muted-foreground">No. Inventaris</span>
        <span className="font-mono text-xs font-medium text-foreground">
          {asset.inventoryNumber || '—'}
        </span>
      </div>
      <Separator className="bg-border/60" />

      <Collapsible>
        <CollapsibleTrigger className="group flex w-full items-center justify-between gap-4 py-3 text-left text-sm">
          <span className="text-muted-foreground">QR Code</span>
          <ChevronRightIcon className="size-4 text-muted-foreground transition-transform group-data-panel-open:rotate-90" />
        </CollapsibleTrigger>
        <CollapsibleContent className="flex flex-col items-center gap-3 pb-3.5">
          <div className="qr-sticker flex w-full max-w-52 flex-col items-center rounded-2xl p-3.5 text-center">
            <svg
              role="img"
              aria-label={`QR Code ${asset.assetName}`}
              viewBox={`0 0 ${qrMatrix.viewSize} ${qrMatrix.viewSize}`}
              className="size-36 shrink-0"
              shapeRendering="crispEdges"
            >
              <rect
                width={qrMatrix.viewSize}
                height={qrMatrix.viewSize}
                fill="#ffffff"
              />
              <path d={qrMatrix.pathData} fill="#000000" />
            </svg>
            <span className="mt-2 text-xs font-bold text-black">
              {asset.assetName}
            </span>
            <span className="font-mono text-[11px] text-neutral-800">
              {asset.serialNumber || '—'}
            </span>
          </div>
          <Button
            type="button"
            size="sm"
            onClick={() => downloadQrSticker(asset)}
            className="w-full max-w-52 rounded-xl bg-brand text-brand-foreground"
          >
            <DownloadIcon data-icon="inline-start" />
            Download QR Code
          </Button>
        </CollapsibleContent>
      </Collapsible>
      <Separator className="bg-border/60" />

      <div className="flex flex-col gap-2 py-3 text-sm">
        <div className="flex items-start justify-between gap-4">
          <span className="shrink-0 text-muted-foreground">Keterangan</span>
          {!isEditingNotes && (
            <button
              type="button"
              onClick={() =>
                dispatch(
                  startEditingNotes({
                    assetId: asset.assetId,
                    notes: asset.notes,
                  }),
                )
              }
              className="text-right text-foreground/90"
            >
              {asset.notes || '—'}
            </button>
          )}
        </div>
        {isEditingNotes && (
          <div className="flex flex-col gap-2">
            <Textarea
              value={notesDraft}
              onChange={(e) => dispatch(setNotesDraft(e.target.value))}
              rows={3}
              className="bg-background"
            />
            <div className="flex justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                size="xs"
                onClick={() => dispatch(cancelEditingNotes())}
              >
                Batal
              </Button>
              <Button
                type="button"
                size="xs"
                disabled={updateMutation.isPending}
                onClick={() => {
                  void updateMutation
                    .mutateAsync({
                      assetId: asset.assetId,
                      notes: notesDraft.trim(),
                    })
                    .then(() => {
                      dispatch(cancelEditingNotes())
                      dispatch(setStatusBanner('Keterangan disimpan.'))
                    })
                }}
                className="bg-brand text-brand-foreground"
              >
                <CheckIcon data-icon="inline-start" />
                Simpan
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
