import { useMemo, useRef } from 'react'
import { SearchIcon, XIcon } from 'lucide-react'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from '@/components/ui/input-group'
import { useAppDispatch, useAppSelector } from '@/store'
import {
  openQrForAsset,
  resetDraftAfterSave,
  resetFilters,
  selectAsset,
  setActiveFilter,
  setAddDialogOpen,
  setBulkQrDialogOpen,
  setDraftError,
  setDraftPhotoName,
  setQrDialogOpen,
  setSearchQuery,
  setStatusBanner,
  toggleSort,
  updateDraftField,
} from '@/store/inventory-slice'
import { setImportDialogOpen } from '@/store/workflow-slice'
import { AddAssetDialog } from './AddAssetDialog'
import { AssetDetailDialog } from './AssetDetailDialog'
import { AssetQrDialog } from './AssetQrDialog'
import { BulkQrDialog } from './BulkQrDialog'
import { useAssetsQuery } from './hooks/useAssetsQuery'
import { useCreateAssetMutation } from './hooks/useCreateAssetMutation'
import { useUpdateAssetMutation } from './hooks/useUpdateAssetMutation'
import { useUploadPhotoMutation } from './hooks/useUploadPhotoMutation'
import { ImportExcelDialog } from './ImportExcelDialog'
import { buildInventoryView } from './inventory.helper'
import { InventoryKpiGrid } from './InventoryKpiGrid'
import { InventoryTable } from './InventoryTable'
import { InventoryToolbar } from './InventoryToolbar'

export function InventoryPage() {
  const dispatch = useAppDispatch()
  const addPhotoRef = useRef<File | null>(null)
  const inv = useAppSelector((state) => state.inventory)

  const assetsQuery = useAssetsQuery()
  const createMutation = useCreateAssetMutation()
  const updateMutation = useUpdateAssetMutation()
  const uploadPhotoMutation = useUploadPhotoMutation()
  const assets = assetsQuery.data ?? []

  const view = useMemo(
    () =>
      buildInventoryView(
        assets,
        inv.searchQuery,
        inv.activeFilter,
        inv.sortColumn,
        inv.sortDirection,
      ),
    [
      assets,
      inv.searchQuery,
      inv.activeFilter,
      inv.sortColumn,
      inv.sortDirection,
    ],
  )
  const duplicateSet = useMemo(
    () => new Set(view.duplicateInventoryNumbers),
    [view.duplicateInventoryNumbers],
  )
  const selectedAsset =
    assets.find((a) => a.assetId === inv.selectedAssetId && !a.archivedAt) ??
    null
  const targetQrId = inv.qrTargetAssetId ?? inv.selectedAssetId
  const qrAsset =
    assets.find((a) => a.assetId === targetQrId && !a.archivedAt) ?? null
  const hasActiveFilters = Boolean(
    inv.searchQuery.trim() || inv.activeFilter !== 'all' || inv.sortColumn,
  )

  async function handleCreateSubmit() {
    if (!inv.draft.assetName.trim()) {
      dispatch(setDraftError('Nama barang wajib diisi.'))
      return
    }
    if (!inv.draft.location.trim()) {
      dispatch(setDraftError('Tempat wajib dipilih untuk entri manual baru.'))
      return
    }
    try {
      const created = await createMutation.mutateAsync({
        draft: inv.draft,
        photoFile: addPhotoRef.current,
      })
      addPhotoRef.current = null
      dispatch(resetDraftAfterSave())
      dispatch(
        setStatusBanner(
          `Unit ${created.assetId} (${created.assetName}) disimpan ke database.`,
        ),
      )
    } catch (err) {
      dispatch(
        setDraftError(
          err instanceof Error ? err.message : 'Gagal menyimpan unit baru.',
        ),
      )
    }
  }

  const archiveById = (assetId: string) => {
    void updateMutation.mutateAsync({ assetId, archived: true }).then(() => {
      if (inv.selectedAssetId === assetId) dispatch(selectAsset(null))
    })
  }

  return (
    <div className="min-h-screen bg-background pb-8 text-foreground">
      <div className="mx-auto flex w-full max-w-[1380px] flex-col gap-6 px-6 py-8">
        <InventoryToolbar
          visibleCount={view.visibleAssets.length}
          onOpenAdd={() => {
            addPhotoRef.current = null
            dispatch(setAddDialogOpen(true))
          }}
          onOpenImport={() => dispatch(setImportDialogOpen(true))}
          onOpenBulkQr={() => dispatch(setBulkQrDialogOpen(true))}
        />

        {inv.statusBanner && (
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-status-good/30 bg-status-good-surface px-4 py-3 text-xs font-medium">
            <span>{inv.statusBanner}</span>
            <button
              type="button"
              onClick={() => dispatch(setStatusBanner(null))}
              className="font-semibold underline"
            >
              Tutup
            </button>
          </div>
        )}

        {assetsQuery.isError && (
          <div className="rounded-2xl bg-destructive/10 px-4 py-3 text-xs font-medium text-destructive">
            Gagal memuat database:{' '}
            {assetsQuery.error instanceof Error
              ? assetsQuery.error.message
              : 'Koneksi bermasalah'}
          </div>
        )}

        <main className="flex flex-col gap-6">
          <section className="flex flex-col gap-4">
            <h1 className="text-[26px] font-semibold tracking-tight">
              Inventaris Alat Kesehatan
            </h1>
            <InventoryKpiGrid
              counts={view.counts}
              activeFilter={inv.activeFilter}
              isLoading={assetsQuery.isLoading}
              onSelectFilter={(filter) => dispatch(setActiveFilter(filter))}
            />
          </section>

          <section id="daftar-alkes" className="flex flex-col gap-4">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <h2 className="text-base font-semibold tracking-tight">
                  Daftar Inventaris Alkes
                </h2>
                {hasActiveFilters && (
                  <span className="text-xs text-muted-foreground tabular-nums">
                    ({view.visibleAssets.length} dari {view.counts.total} unit)
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={() => dispatch(resetFilters())}
                className="text-xs font-semibold tracking-wider text-brand uppercase hover:underline"
              >
                Lihat Semua
              </button>
            </div>

            <InputGroup className="h-11 rounded-xl border border-border bg-background">
              <InputGroupAddon align="inline-start">
                <SearchIcon />
              </InputGroupAddon>
              <InputGroupInput
                type="search"
                value={inv.searchQuery}
                onChange={(e) => dispatch(setSearchQuery(e.target.value))}
                placeholder="Cari ID, nama alat, merk, no. seri, no. inventaris, atau ruangan..."
                aria-label="Cari inventaris alat kesehatan"
              />
              {inv.searchQuery && (
                <InputGroupAddon align="inline-end">
                  <InputGroupButton
                    size="icon-xs"
                    aria-label="Hapus pencarian"
                    onClick={() => dispatch(setSearchQuery(''))}
                  >
                    <XIcon />
                  </InputGroupButton>
                </InputGroupAddon>
              )}
            </InputGroup>

            <InventoryTable
              assets={view.visibleAssets}
              duplicateInventoryNumbers={duplicateSet}
              sortColumn={inv.sortColumn}
              sortDirection={inv.sortDirection}
              sortAnnouncement={inv.sortAnnouncement}
              hasActiveFilters={hasActiveFilters}
              onToggleSort={(column) => dispatch(toggleSort(column))}
              onSelectAsset={(id) => dispatch(selectAsset(id))}
              onOpenQr={(id) => dispatch(openQrForAsset(id))}
              onChangeCondition={(assetId, condition) => {
                void updateMutation.mutateAsync({ assetId, condition })
              }}
              onArchiveAsset={archiveById}
              onResetFilters={() => dispatch(resetFilters())}
            />
          </section>
        </main>
      </div>

      <AddAssetDialog
        open={inv.isAddDialogOpen}
        draft={inv.draft}
        photoName={inv.draftPhotoName}
        error={inv.draftError}
        isSubmitting={createMutation.isPending}
        onOpenChange={(open) => {
          if (!open) addPhotoRef.current = null
          dispatch(setAddDialogOpen(open))
        }}
        onUpdateField={(field, value) =>
          dispatch(updateDraftField({ field, value }))
        }
        onSelectPhoto={(file) => {
          addPhotoRef.current = file
          dispatch(setDraftPhotoName(file ? file.name : null))
        }}
        onSubmit={() => void handleCreateSubmit()}
      />
      <AssetDetailDialog
        asset={selectedAsset}
        isUploadingPhoto={uploadPhotoMutation.isPending}
        onClose={() => dispatch(selectAsset(null))}
        onOpenQr={(id) => dispatch(openQrForAsset(id))}
        onUploadPhoto={(assetId, file) => {
          void uploadPhotoMutation
            .mutateAsync({ assetId, file })
            .then(() =>
              dispatch(setStatusBanner('Foto unit berhasil diperbarui.')),
            )
        }}
        onChangeCondition={(assetId, condition) => {
          void updateMutation.mutateAsync({ assetId, condition })
        }}
        onChangeLocation={(assetId, location) => {
          void updateMutation.mutateAsync({ assetId, location })
        }}
        onArchiveAsset={archiveById}
      />
      <AssetQrDialog
        asset={qrAsset}
        open={inv.isQrDialogOpen}
        onOpenChange={(open) => dispatch(setQrDialogOpen(open))}
      />
      <BulkQrDialog
        assets={view.visibleAssets}
        open={inv.isBulkQrDialogOpen}
        onOpenChange={(open) => dispatch(setBulkQrDialogOpen(open))}
      />
      <ImportExcelDialog />
    </div>
  )
}
