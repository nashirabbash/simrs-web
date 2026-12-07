import { useMemo } from 'react'
import { PlusIcon, SearchIcon, XIcon } from 'lucide-react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from '@/components/ui/input-group'
import { useAppDispatch, useAppSelector } from '@/store'
import {
  archiveAsset,
  resetFilters,
  selectAsset,
  setActiveFilter,
  setAddDialogOpen,
  setQrDialogOpen,
  setSearchQuery,
  submitNewAsset,
  toggleSort,
  updateAssetCondition,
  updateAssetLocation,
  updateDraftField,
} from '@/store/inventory-slice'
import { AddAssetDialog } from './AddAssetDialog'
import { AssetDetailDialog } from './AssetDetailDialog'
import { AssetQrDialog } from './AssetQrDialog'
import { buildInventoryView } from './inventory.helper'
import type { InventoryFilter } from './inventory.types'
import { InventoryTable } from './InventoryTable'

function BrandMark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 36 36"
      className="size-8 shrink-0"
      fill="none"
    >
      <path
        d="M8.5 18C8.5 12.75 12.75 8.5 18 8.5C21.55 8.5 24.64 10.45 26.27 13.34"
        stroke="var(--status-good)"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <path
        d="M27.5 18C27.5 23.25 23.25 27.5 18 27.5C14.45 27.5 11.36 25.55 9.73 22.66"
        stroke="var(--brand)"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function InventoryPage() {
  const dispatch = useAppDispatch()
  const {
    assets,
    searchQuery,
    activeFilter,
    sortColumn,
    sortDirection,
    sortAnnouncement,
    isAddDialogOpen,
    isQrDialogOpen,
    selectedAssetId,
    draft,
    draftError,
  } = useAppSelector((state) => state.inventory)

  const view = useMemo(
    () =>
      buildInventoryView(
        assets,
        searchQuery,
        activeFilter,
        sortColumn,
        sortDirection,
      ),
    [assets, searchQuery, activeFilter, sortColumn, sortDirection],
  )
  const duplicateSet = useMemo(
    () => new Set(view.duplicateInventoryNumbers),
    [view.duplicateInventoryNumbers],
  )
  const selectedAsset = useMemo(
    () =>
      assets.find(
        (asset) =>
          asset.assetId === selectedAssetId && asset.archivedAt === null,
      ) ?? null,
    [assets, selectedAssetId],
  )
  const hasActiveFilters =
    Boolean(searchQuery.trim()) || activeFilter !== 'all' || Boolean(sortColumn)

  const kpiItems: Array<[InventoryFilter, string, number, string]> = [
    ['all', 'Total Unit', view.counts.total, 'text-foreground'],
    ['B', 'Baik (B)', view.counts.good, 'text-status-good'],
    ['RR', 'Rusak Ringan (RR)', view.counts.minorDamage, 'text-foreground'],
    ['RB', 'Rusak Berat (RB)', view.counts.majorDamage, 'text-status-critical'],
    [
      'certified',
      'Sertifikat Terdata',
      view.counts.certified,
      'text-foreground',
    ],
  ]

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto flex w-full max-w-[1380px] flex-col gap-7 px-4 py-6 sm:px-6 sm:py-8">
        <header className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <BrandMark />
            <div className="flex flex-col">
              <span className="text-sm font-semibold tracking-tight text-foreground">
                RS Jiwa Menur
              </span>
              <span className="text-xs text-muted-foreground">
                IPSRS · Inventaris Alkes
              </span>
            </div>
          </div>
          <Button
            onClick={() => dispatch(setAddDialogOpen(true))}
            className="h-10 rounded-xl bg-brand px-4.5 text-sm font-medium text-brand-foreground shadow-[0_8px_20px_-6px_color-mix(in_oklch,var(--brand)_65%,transparent)] hover:bg-brand/90"
          >
            <PlusIcon data-icon="inline-start" />
            Tambah Alat
          </Button>
        </header>

        <main className="flex flex-col gap-7">
          <section className="flex flex-col gap-5">
            <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-[26px]">
              Inventaris Alat Kesehatan
            </h1>

            <div
              role="group"
              aria-label="Ringkasan kondisi inventaris alat kesehatan"
              className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5"
            >
              {kpiItems.map(([id, label, value, valueClassName]) => {
                const isSelected = activeFilter === id
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => dispatch(setActiveFilter(id))}
                    className={cn(
                      'flex flex-col gap-3 rounded-2xl bg-surface-subtle p-5 text-left transition-all hover:bg-muted/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
                      isSelected &&
                        id !== 'all' &&
                        'bg-background shadow-xs ring-2 ring-brand/45',
                    )}
                  >
                    <span className="text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
                      {label}
                    </span>
                    <span
                      className={cn(
                        'text-3xl font-semibold tracking-tight tabular-nums',
                        valueClassName,
                      )}
                    >
                      {value}
                    </span>
                  </button>
                )
              })}
            </div>
          </section>

          <section className="flex flex-col gap-4">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <h2 className="text-base font-semibold tracking-tight text-foreground">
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
                className="text-xs font-semibold tracking-wider text-brand uppercase transition-opacity hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-ring"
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
                value={searchQuery}
                onChange={(event) =>
                  dispatch(setSearchQuery(event.target.value))
                }
                placeholder="Cari nama barang, merk, model, no. seri, no. inventaris, atau tempat..."
                aria-label="Cari inventaris alat kesehatan"
              />
              {searchQuery && (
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
              sortColumn={sortColumn}
              sortDirection={sortDirection}
              sortAnnouncement={sortAnnouncement}
              hasActiveFilters={hasActiveFilters}
              onToggleSort={(column) => dispatch(toggleSort(column))}
              onSelectAsset={(assetId) => dispatch(selectAsset(assetId))}
              onChangeCondition={(assetId, condition) =>
                dispatch(updateAssetCondition({ assetId, condition }))
              }
              onArchiveAsset={(assetId) => dispatch(archiveAsset(assetId))}
              onResetFilters={() => dispatch(resetFilters())}
            />
          </section>
        </main>
      </div>

      <AddAssetDialog
        open={isAddDialogOpen}
        draft={draft}
        error={draftError}
        onOpenChange={(open) => dispatch(setAddDialogOpen(open))}
        onUpdateField={(field, value) =>
          dispatch(updateDraftField({ field, value }))
        }
        onSubmit={() => dispatch(submitNewAsset())}
      />

      <AssetDetailDialog
        asset={selectedAsset}
        onClose={() => dispatch(selectAsset(null))}
        onOpenQr={() => dispatch(setQrDialogOpen(true))}
        onChangeCondition={(assetId, condition) =>
          dispatch(updateAssetCondition({ assetId, condition }))
        }
        onChangeLocation={(assetId, location) =>
          dispatch(updateAssetLocation({ assetId, location }))
        }
        onArchiveAsset={(assetId) => dispatch(archiveAsset(assetId))}
      />

      <AssetQrDialog
        asset={selectedAsset}
        open={isQrDialogOpen}
        onOpenChange={(open) => dispatch(setQrDialogOpen(open))}
      />
    </div>
  )
}
