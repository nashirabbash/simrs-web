import { ChevronRightIcon, ImageOffIcon } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { ConditionBadge } from './ConditionBadge'
import { CONDITION_META, HOSPITAL_LOCATIONS } from './inventory.constants'
import type { AssetCondition, MedicalAsset } from './inventory.types'

interface AssetDetailDialogProps {
  asset: MedicalAsset | null
  onClose: () => void
  onOpenQr: () => void
  onChangeCondition: (assetId: string, condition: AssetCondition) => void
  onChangeLocation: (assetId: string, location: string) => void
  onArchiveAsset: (assetId: string) => void
}

const conditionOptions: AssetCondition[] = ['B', 'RR', 'RB']

export function AssetDetailDialog({
  asset,
  onClose,
  onOpenQr,
  onChangeCondition,
  onChangeLocation,
  onArchiveAsset,
}: AssetDetailDialogProps) {
  return (
    <Dialog
      open={Boolean(asset)}
      onOpenChange={(open) => {
        if (!open) onClose()
      }}
    >
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-md">
        {asset && (
          <div className="flex flex-col gap-5">
            <DialogHeader className="items-center text-center">
              <DialogTitle className="text-lg font-semibold">
                {asset.assetName}
              </DialogTitle>
              <DialogDescription className="sr-only">
                Detail profil unit alat kesehatan {asset.assetName}
              </DialogDescription>
            </DialogHeader>

            <div className="flex justify-center py-2">
              <Avatar className="size-32 rounded-3xl after:border-0">
                {asset.photoUrl && (
                  <AvatarImage
                    src={asset.photoUrl}
                    alt={`Foto ${asset.assetName}`}
                    className="rounded-3xl"
                  />
                )}
                <AvatarFallback className="rounded-3xl bg-surface-subtle text-muted-foreground">
                  <ImageOffIcon className="size-9" />
                </AvatarFallback>
              </Avatar>
            </div>

            <div className="flex flex-col gap-3">
              <span className="px-1 text-xs font-semibold text-muted-foreground">
                Detail
              </span>

              <div className="flex items-center justify-between gap-3 rounded-2xl bg-surface-subtle px-4 py-3.5">
                <span className="truncate font-mono text-sm font-medium text-foreground">
                  {asset.serialNumber || asset.inventoryNumber || '—'}
                </span>
                <ConditionBadge condition={asset.condition} />
              </div>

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
                <button
                  type="button"
                  onClick={onOpenQr}
                  className="flex w-full items-center justify-between gap-4 py-3 text-left text-sm transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
                >
                  <span className="text-muted-foreground">QR Code</span>
                  <ChevronRightIcon className="size-4 text-muted-foreground" />
                </button>
                <Separator className="bg-border/60" />
                <div className="flex items-start justify-between gap-4 py-3 text-sm">
                  <span className="shrink-0 text-muted-foreground">
                    Keterangan
                  </span>
                  <span className="text-right text-foreground/90">
                    {asset.notes || '—'}
                  </span>
                </div>
              </div>

              <div className="flex flex-col rounded-2xl bg-surface-subtle px-4">
                <div className="flex items-center justify-between gap-3 py-2 text-sm">
                  <span className="text-foreground">Kondisi</span>
                  <Select
                    value={asset.condition}
                    onValueChange={(value) => {
                      if (value) onChangeCondition(asset.assetId, value)
                    }}
                  >
                    <SelectTrigger
                      aria-label="Ubah kondisi alat"
                      className="h-8 w-auto gap-1 border-0 bg-transparent px-1 text-right text-sm text-muted-foreground shadow-none hover:text-foreground"
                    >
                      <SelectValue>
                        {CONDITION_META[asset.condition].shortLabel}
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent align="end">
                      <SelectGroup>
                        {conditionOptions.map((code) => (
                          <SelectItem key={code} value={code}>
                            {CONDITION_META[code].shortLabel}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </div>

                <Separator className="bg-border/60" />

                <div className="flex items-center justify-between gap-3 py-2 text-sm">
                  <span className="text-foreground">Tempat</span>
                  <Select
                    value={asset.location}
                    onValueChange={(value) => {
                      if (value) onChangeLocation(asset.assetId, value)
                    }}
                  >
                    <SelectTrigger
                      aria-label="Ubah tempat alat"
                      className="h-8 w-auto max-w-52 gap-1 border-0 bg-transparent px-1 text-right text-sm text-muted-foreground shadow-none hover:text-foreground"
                    >
                      <SelectValue placeholder="Belum ditentukan" />
                    </SelectTrigger>
                    <SelectContent align="end">
                      <SelectGroup>
                        {HOSPITAL_LOCATIONS.map((location) => (
                          <SelectItem key={location} value={location}>
                            {location}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </div>

                <Separator className="bg-border/60" />

                <Collapsible>
                  <CollapsibleTrigger className="group flex w-full items-center justify-between gap-3 py-3 text-left text-sm text-foreground transition-colors hover:text-foreground/80 focus-visible:outline-2 focus-visible:outline-ring">
                    <span>Riwayat Sertifikat</span>
                    <span className="flex items-center gap-1 text-muted-foreground">
                      <span>{asset.certificates.length} dokumen</span>
                      <ChevronRightIcon className="size-4 transition-transform group-data-panel-open:rotate-90" />
                    </span>
                  </CollapsibleTrigger>
                  <CollapsibleContent className="pb-3">
                    {asset.certificates.length === 0 ? (
                      <p className="rounded-xl bg-background/70 px-3 py-2.5 text-xs text-muted-foreground">
                        Belum ada sertifikat kalibrasi terkonfirmasi.
                      </p>
                    ) : (
                      <ul className="flex flex-col gap-2">
                        {asset.certificates.map((cert) => (
                          <li
                            key={cert.certificateId}
                            className="flex flex-col gap-1 rounded-xl bg-background px-3 py-2.5 text-xs"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-mono font-medium text-foreground">
                                {cert.certificateNumber}
                              </span>
                              <Badge variant="outline">
                                {cert.statedResult}
                              </Badge>
                            </div>
                            <span className="text-muted-foreground">
                              {cert.issuer} · {cert.calibrationDate}
                              {cert.nextCalibrationDate
                                ? ` → ${cert.nextCalibrationDate}`
                                : ''}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </CollapsibleContent>
                </Collapsible>
              </div>

              <button
                type="button"
                onClick={() => onArchiveAsset(asset.assetId)}
                className="w-full rounded-2xl bg-surface-subtle px-4 py-3.5 text-center text-sm font-medium text-destructive transition-colors hover:bg-destructive/10 focus-visible:outline-2 focus-visible:outline-ring"
              >
                Arsipkan Unit
              </button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
