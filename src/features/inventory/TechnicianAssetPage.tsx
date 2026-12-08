import { useRef, useState } from 'react'
import {
  AlertTriangleIcon,
  ArrowLeftIcon,
  CameraIcon,
  CheckIcon,
  ImageIcon,
  ImageOffIcon,
  PencilIcon,
  ScanLineIcon,
  XIcon,
} from 'lucide-react'
import { Link, useNavigate } from '@tanstack/react-router'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useAppDispatch, useAppSelector } from '@/store'
import { setStatusBanner } from '@/store/inventory-slice'
import { ConditionBadge } from './ConditionBadge'
import { useAssetDetailQuery } from './hooks/useAssetDetailQuery'
import { useUpdateAssetMutation } from './hooks/useUpdateAssetMutation'
import { useUploadPhotoMutation } from './hooks/useUploadPhotoMutation'
import { MobileAssetIdentityCard } from './MobileAssetIdentityCard'
import { TechnicianQuickActionsCard } from './TechnicianQuickActionsCard'

interface TechnicianAssetPageProps {
  assetId: string
}

export function TechnicianAssetPage({ assetId }: TechnicianAssetPageProps) {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const cameraInputRef = useRef<HTMLInputElement | null>(null)
  const galleryInputRef = useRef<HTMLInputElement | null>(null)
  const { statusBanner } = useAppSelector((state) => state.inventory)
  const [isEditing, setIsEditing] = useState(false)
  const [nameDraft, setNameDraft] = useState('')
  const [serialDraft, setSerialDraft] = useState('')

  const detailQuery = useAssetDetailQuery(assetId)
  const updateMutation = useUpdateAssetMutation()
  const photoMutation = useUploadPhotoMutation()
  const asset = detailQuery.data ?? null

  async function handlePhotoUpload(file: File) {
    if (!asset) return
    try {
      await photoMutation.mutateAsync({ assetId: asset.assetId, file })
      dispatch(setStatusBanner('Foto unit berhasil disimpan.'))
    } catch (err) {
      dispatch(
        setStatusBanner(
          err instanceof Error ? err.message : 'Gagal menyimpan foto.',
        ),
      )
    }
  }

  function startEditing() {
    if (!asset) return
    setNameDraft(asset.assetName)
    setSerialDraft(asset.serialNumber)
    setIsEditing(true)
  }

  async function saveEdits() {
    if (!asset) return
    const name = nameDraft.trim()
    if (!name) {
      dispatch(setStatusBanner('Nama alat tidak boleh kosong.'))
      return
    }
    try {
      await updateMutation.mutateAsync({
        assetId: asset.assetId,
        assetName: name,
        serialNumber: serialDraft.trim(),
      })
      setIsEditing(false)
      dispatch(setStatusBanner('Detail unit disimpan.'))
    } catch (err) {
      dispatch(
        setStatusBanner(
          err instanceof Error ? err.message : 'Gagal menyimpan detail unit.',
        ),
      )
    }
  }

  if (detailQuery.isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background p-6 text-sm text-muted-foreground">
        Memuat detail unit {assetId}...
      </div>
    )
  }

  if (!asset || asset.archivedAt !== null) {
    return (
      <div className="mx-auto flex min-h-screen max-w-md flex-col items-center justify-center gap-4 bg-background px-5 text-center">
        <div className="flex size-14 items-center justify-center rounded-2xl bg-status-warn-surface text-status-warn">
          <AlertTriangleIcon className="size-7" />
        </div>
        <h1 className="text-lg font-semibold">
          {asset?.archivedAt
            ? 'Unit Alat Telah Diarsipkan'
            : 'QR Code Tidak Dikenali'}
        </h1>
        <p className="text-xs text-muted-foreground">
          Kode <span className="font-mono font-semibold">{assetId}</span> tidak
          terdaftar sebagai unit aktif di RS Jiwa Menur.
        </p>
        <Link
          to="/mobile/scan"
          className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-2xl bg-brand px-4 text-sm font-semibold text-brand-foreground"
        >
          <ScanLineIcon className="size-4" />
          Kembali ke Scanner
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background pt-[max(0.75rem,env(safe-area-inset-top))] pb-28 text-foreground">
      <header className="sticky top-0 z-20 border-b border-border/60 bg-background/95 px-4 py-2.5 backdrop-blur-xs">
        <div className="mx-auto flex max-w-md items-center justify-between gap-2">
          <Link
            to="/mobile/scan"
            className="inline-flex h-10 items-center gap-1.5 rounded-xl px-2 text-sm font-medium text-brand active:bg-surface-subtle"
          >
            <ArrowLeftIcon className="size-4" />
            Scanner
          </Link>
          <span className="font-mono text-xs font-semibold text-muted-foreground">
            {asset.assetId}
          </span>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-md flex-col gap-5 px-4 pt-5">
        {statusBanner && (
          <div className="flex items-center justify-between gap-2 rounded-2xl bg-status-good-surface px-4 py-2.5 text-xs font-medium">
            <span>{statusBanner}</span>
            <button
              type="button"
              onClick={() => dispatch(setStatusBanner(null))}
              className="text-[11px] font-semibold underline"
            >
              Tutup
            </button>
          </div>
        )}

        <div className="flex w-full flex-col items-center gap-3 text-center">
          {isEditing ? (
            <Input
              value={nameDraft}
              onChange={(e) => setNameDraft(e.target.value)}
              aria-label="Nama alat"
              placeholder="Nama alat"
              autoFocus
              className="text-center text-lg font-semibold"
            />
          ) : (
            <h1 className="text-xl font-semibold tracking-tight text-foreground">
              {asset.assetName}
            </h1>
          )}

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
            ref={cameraInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            capture="environment"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0]
              if (file) {
                void handlePhotoUpload(file)
                e.target.value = ''
              }
            }}
          />
          <input
            ref={galleryInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0]
              if (file) {
                void handlePhotoUpload(file)
                e.target.value = ''
              }
            }}
          />
          <div className="flex items-center justify-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="xs"
              disabled={photoMutation.isPending}
              onClick={() => cameraInputRef.current?.click()}
              className="rounded-xl"
            >
              <CameraIcon data-icon="inline-start" />
              {photoMutation.isPending ? 'Menyimpan...' : 'Kamera'}
            </Button>
            <Button
              type="button"
              variant="outline"
              size="xs"
              disabled={photoMutation.isPending}
              onClick={() => galleryInputRef.current?.click()}
              className="rounded-xl"
            >
              <ImageIcon data-icon="inline-start" />
              Galeri
            </Button>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <span className="px-1 text-xs font-semibold text-muted-foreground">
            Detail
          </span>

          <div className="flex items-center justify-between gap-3 rounded-2xl bg-surface-subtle px-4 py-3.5">
            {isEditing ? (
              <Input
                value={serialDraft}
                onChange={(e) => setSerialDraft(e.target.value)}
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

          <MobileAssetIdentityCard asset={asset} />

          <TechnicianQuickActionsCard asset={asset} />

          <button
            type="button"
            disabled={updateMutation.isPending}
            onClick={() => {
              void updateMutation
                .mutateAsync({ assetId: asset.assetId, archived: true })
                .then(() => navigate({ to: '/mobile/scan' }))
            }}
            className="w-full rounded-2xl bg-surface-subtle px-4 py-3.5 text-center text-sm font-medium text-destructive transition-colors active:bg-destructive/10"
          >
            Arsipkan Unit
          </button>
        </div>
      </main>

      <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-border/70 bg-background/95 px-4 pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-xs">
        <div className="mx-auto flex max-w-md gap-2">
          {isEditing ? (
            <>
              <Button
                type="button"
                variant="outline"
                size="lg"
                disabled={updateMutation.isPending}
                onClick={() => setIsEditing(false)}
                className="h-11 flex-1 rounded-2xl"
              >
                <XIcon data-icon="inline-start" />
                Batal
              </Button>
              <Button
                type="button"
                size="lg"
                disabled={updateMutation.isPending}
                onClick={() => void saveEdits()}
                className="h-11 flex-1 rounded-2xl bg-brand text-brand-foreground shadow-xs"
              >
                <CheckIcon data-icon="inline-start" />
                Simpan
              </Button>
            </>
          ) : (
            <Button
              type="button"
              size="lg"
              onClick={startEditing}
              className="h-11 w-full rounded-2xl bg-brand text-brand-foreground shadow-xs"
            >
              <PencilIcon data-icon="inline-start" />
              Edit
            </Button>
          )}
        </div>
      </nav>
    </div>
  )
}
