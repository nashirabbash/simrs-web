import { getPhotoActionLabel } from './photoAction.helper'
import { useRef } from 'react'
import { Input } from '@/components/ui/input'
import { CameraIcon, ChevronRightIcon, ImageOffIcon } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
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
import { CertificateUploadSection } from './CertificateUploadSection'
import { ConditionBadge } from './ConditionBadge'
import {
  CONDITION_META,
  CONDITION_OPTIONS,
  HOSPITAL_LOCATIONS,
} from './inventory.constants'
import type {
  AssetCondition,
  DetailEditDraft,
  MedicalAsset,
} from './inventory.types'
import { AssetDetailEditActions } from './AssetDetailEditActions'

interface AssetDetailDialogProps {
  asset: MedicalAsset | null
  isUploadingPhoto: boolean
  onClose: () => void
  onOpenQr: (assetId: string) => void
  onUploadPhoto: (assetId: string, file: File) => void
  onChangeCondition: (assetId: string, condition: AssetCondition) => void
  onChangeLocation: (assetId: string, location: string) => void
  edit: DetailEditDraft | null
  isSaving: boolean
  onStartEdit: () => void
  onEditChange: (field: 'assetName' | 'serialNumber', value: string) => void
  onCancelEdit: () => void
  onSaveEdit: () => void
  onArchiveAsset: (assetId: string) => void
}

export function AssetDetailDialog({
  asset,
  isUploadingPhoto,
  onClose,
  onOpenQr,
  onUploadPhoto,
  onChangeCondition,
  onChangeLocation,
  edit,
  isSaving,
  onStartEdit,
  onEditChange,
  onCancelEdit,
  onSaveEdit,
  onArchiveAsset,
}: AssetDetailDialogProps) {
  const photoInputRef = useRef<HTMLInputElement | null>(null)
  const isEditing = edit !== null && edit.assetId === asset?.assetId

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
              <DialogTitle
                render={
                  isEditing ? (
                    <Input
                      value={edit.assetName}
                      onChange={(e) =>
                        onEditChange('assetName', e.target.value)
                      }
                      aria-label="Nama alat"
                      placeholder="Nama alat"
                      className="text-center text-lg font-semibold"
                    />
                  ) : (
                    <span className="text-lg font-semibold">
                      {asset.assetName}
                    </span>
                  )
                }
              />
              <DialogDescription className="sr-only">
                Detail profil unit alat kesehatan {asset.assetName}
              </DialogDescription>
            </DialogHeader>

            <div className="flex flex-col items-center gap-2.5 py-1">
              <Avatar className="size-32 rounded-3xl after:border-0">
                {asset.photoUrl && (
                  <AvatarImage
                    src={asset.photoUrl}
                    alt={`Foto ${asset.assetName}`}
                    className="rounded-3xl object-cover"
                  />
                )}
                <AvatarFallback className="rounded-3xl bg-surface-subtle text-muted-foreground">
                  <ImageOffIcon className="size-9" />
                </AvatarFallback>
              </Avatar>
              <input
                ref={photoInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                className="hidden"
                onChange={(event) => {
                  const picked = event.target.files?.[0]
                  if (picked) {
                    onUploadPhoto(asset.assetId, picked)
                    event.target.value = ''
                  }
                }}
              />
              <Button
                type="button"
                variant="outline"
                size="xs"
                disabled={isUploadingPhoto}
                onClick={() => photoInputRef.current?.click()}
              >
                <CameraIcon data-icon="inline-start" />
                {getPhotoActionLabel(isUploadingPhoto, Boolean(asset.photoUrl))}
              </Button>
            </div>

            <div className="flex flex-col gap-3">
              <span className="px-1 text-xs font-semibold text-muted-foreground">
                Detail
              </span>

              <div className="flex items-center justify-between gap-3 rounded-2xl bg-surface-subtle px-4 py-3.5">
                {isEditing ? (
                  <Input
                    value={edit.serialNumber}
                    onChange={(e) =>
                      onEditChange('serialNumber', e.target.value)
                    }
                    aria-label="Serial number"
                    placeholder="Serial number"
                    className="font-mono text-sm"
                  />
                ) : (
                  <span className="truncate font-mono text-sm font-medium text-foreground">
                    {asset.serialNumber || asset.inventoryNumber || '—'}
                  </span>
                )}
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
                  onClick={() => onOpenQr(asset.assetId)}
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
                        {CONDITION_OPTIONS.map((code) => (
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
                    value={asset.location ?? ''}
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
              </div>

              <CertificateUploadSection
                assetId={asset.assetId}
                certificates={asset.certificates}
              />

              <button
                type="button"
                onClick={() => onArchiveAsset(asset.assetId)}
                className="w-full rounded-2xl bg-surface-subtle px-4 py-3.5 text-center text-sm font-medium text-destructive transition-colors hover:bg-destructive/10 focus-visible:outline-2 focus-visible:outline-ring"
              >
                Arsipkan Unit
              </button>

              <div className="flex gap-2">
                <AssetDetailEditActions
                  isEditing={isEditing}
                  isSaving={isSaving}
                  canSave={Boolean(edit?.assetName.trim())}
                  onStart={onStartEdit}
                  onCancel={onCancelEdit}
                  onSave={onSaveEdit}
                />
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
