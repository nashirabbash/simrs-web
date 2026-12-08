import { useRef } from 'react'
import { CameraIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { CONDITION_META, HOSPITAL_LOCATIONS } from './inventory.constants'
import type { AssetCondition, NewAssetDraft } from './inventory.types'

interface AddAssetDialogProps {
  open: boolean
  draft: NewAssetDraft
  photoName: string | null
  error: string | null
  isSubmitting: boolean
  onOpenChange: (open: boolean) => void
  onUpdateField: <K extends keyof NewAssetDraft>(
    field: K,
    value: NewAssetDraft[K],
  ) => void
  onSelectPhoto: (file: File | null) => void
  onSubmit: () => void
}

const conditionOptions: AssetCondition[] = ['B', 'RR', 'RB']

export function AddAssetDialog({
  open,
  draft,
  photoName,
  error,
  isSubmitting,
  onOpenChange,
  onUpdateField,
  onSelectPhoto,
  onSubmit,
}: AddAssetDialogProps) {
  const photoInputRef = useRef<HTMLInputElement | null>(null)

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Tambah Unit Alat Kesehatan</DialogTitle>
          <DialogDescription>
            Satu entri mewakili satu unit fisik. Data dan foto langsung
            tersimpan ke database PostgreSQL.
          </DialogDescription>
        </DialogHeader>
        <form
          onSubmit={(event) => {
            event.preventDefault()
            onSubmit()
          }}
          className="flex flex-col gap-5"
        >
          <FieldGroup className="gap-4">
            <Field data-invalid={Boolean(error && !draft.assetName.trim())}>
              <FieldLabel htmlFor="asset-name">Nama Barang *</FieldLabel>
              <Input
                id="asset-name"
                value={draft.assetName}
                onChange={(event) =>
                  onUpdateField('assetName', event.target.value)
                }
                placeholder="Contoh: Patient Monitor"
                aria-invalid={Boolean(error && !draft.assetName.trim())}
                required
              />
            </Field>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field>
                <FieldLabel htmlFor="asset-brand">Merk</FieldLabel>
                <Input
                  id="asset-brand"
                  value={draft.brand}
                  onChange={(event) =>
                    onUpdateField('brand', event.target.value)
                  }
                  placeholder="Contoh: Mindray"
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="asset-model">Model</FieldLabel>
                <Input
                  id="asset-model"
                  value={draft.model}
                  onChange={(event) =>
                    onUpdateField('model', event.target.value)
                  }
                  placeholder="Contoh: BeneView T8"
                />
              </Field>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field>
                <FieldLabel htmlFor="asset-serial">Nomor Seri Alkes</FieldLabel>
                <Input
                  id="asset-serial"
                  value={draft.serialNumber}
                  onChange={(event) =>
                    onUpdateField('serialNumber', event.target.value)
                  }
                  placeholder="Opsional"
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="asset-inventory">
                  Nomor Inventaris
                </FieldLabel>
                <Input
                  id="asset-inventory"
                  value={draft.inventoryNumber}
                  onChange={(event) =>
                    onUpdateField('inventoryNumber', event.target.value)
                  }
                  placeholder="Contoh: 1.3.2.07.01.040"
                />
              </Field>
            </div>
            <Field>
              <FieldLabel>Kondisi Alat *</FieldLabel>
              <ToggleGroup
                variant="outline"
                value={[draft.condition]}
                onValueChange={(values) => {
                  const selected = values.at(-1) as AssetCondition | undefined
                  if (selected) onUpdateField('condition', selected)
                }}
                className="w-full"
              >
                {conditionOptions.map((code) => (
                  <ToggleGroupItem
                    key={code}
                    value={code}
                    className="flex-1 text-xs"
                  >
                    {CONDITION_META[code].shortLabel}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            </Field>
            <Field data-invalid={Boolean(error && !draft.location.trim())}>
              <FieldLabel htmlFor="asset-location">Tempat *</FieldLabel>
              <Select
                value={draft.location || null}
                onValueChange={(value) =>
                  onUpdateField('location', value ?? '')
                }
              >
                <SelectTrigger
                  id="asset-location"
                  className="w-full"
                  aria-invalid={Boolean(error && !draft.location.trim())}
                >
                  <SelectValue placeholder="Pilih ruangan / lokasi" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {HOSPITAL_LOCATIONS.map((location) => (
                      <SelectItem key={location} value={location}>
                        {location}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </Field>
            <Field>
              <FieldLabel>Foto Alat (Opsional)</FieldLabel>
              <input
                ref={photoInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                className="hidden"
                onChange={(event) => {
                  const picked = event.target.files?.[0] ?? null
                  onSelectPhoto(picked)
                }}
              />
              <div className="flex items-center justify-between gap-2 rounded-xl border border-border bg-surface-subtle px-3 py-2">
                <span className="truncate text-xs text-muted-foreground">
                  {photoName ?? 'Belum ada foto dipilih'}
                </span>
                <Button
                  type="button"
                  variant="outline"
                  size="xs"
                  onClick={() => photoInputRef.current?.click()}
                >
                  <CameraIcon data-icon="inline-start" />
                  Pilih / Ambil Foto
                </Button>
              </div>
            </Field>
            <Field>
              <FieldLabel htmlFor="asset-notes">Keterangan (Ket)</FieldLabel>
              <Textarea
                id="asset-notes"
                value={draft.notes}
                onChange={(event) => onUpdateField('notes', event.target.value)}
                placeholder="Catatan kondisi fisik, kelengkapan aksesoris, dll."
              />
            </Field>
            {error && <FieldError>{error}</FieldError>}
          </FieldGroup>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Batal
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="bg-brand text-brand-foreground hover:bg-brand/90"
            >
              {isSubmitting ? 'Menyimpan...' : 'Simpan Unit'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
