import { useId } from 'react'
import { RotateCcwIcon, SearchXIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty'
import { InventoryTableRow } from './InventoryTableRow'
import type {
  AssetCondition,
  MedicalAsset,
  SortColumn,
  SortDirection,
} from './inventory.types'

interface InventoryTableProps {
  assets: MedicalAsset[]
  duplicateInventoryNumbers: Set<string>
  sortColumn: SortColumn | null
  sortDirection: SortDirection
  sortAnnouncement: string
  hasActiveFilters: boolean
  onToggleSort: (column: SortColumn) => void
  onSelectAsset: (assetId: string) => void
  onOpenQr: (assetId: string) => void
  onChangeCondition: (assetId: string, condition: AssetCondition) => void
  onArchiveAsset: (assetId: string) => void
  onResetFilters: () => void
}

function SortIcon() {
  return (
    <svg
      aria-hidden="true"
      data-slot="sort-indicator"
      viewBox="0 0 12 14"
      className="size-3 shrink-0 text-muted-foreground/60 transition-colors"
      fill="none"
    >
      <path
        data-slot="sort-up"
        d="M6 1.5L9.2 5H2.8L6 1.5Z"
        fill="currentColor"
      />
      <path
        data-slot="sort-down"
        d="M6 12.5L2.8 9H9.2L6 12.5Z"
        fill="currentColor"
      />
    </svg>
  )
}

interface SortableHeaderProps {
  label: string
  column: SortColumn
  activeColumn: SortColumn | null
  direction: SortDirection
  onToggle: (column: SortColumn) => void
}

function SortableHeader({
  label,
  column,
  activeColumn,
  direction,
  onToggle,
}: SortableHeaderProps) {
  const ariaSort = activeColumn === column ? direction : undefined
  return (
    <th
      scope="col"
      aria-sort={ariaSort}
      className="h-11 border-b border-border text-left align-middle text-[11px] font-semibold tracking-wider whitespace-nowrap text-muted-foreground uppercase"
    >
      <button
        type="button"
        aria-description="Sortable"
        onClick={() => onToggle(column)}
        className="flex min-h-10 w-full items-center gap-1 px-3 py-2 text-left text-[11px] font-semibold tracking-wider text-muted-foreground uppercase transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
      >
        <span>{label}</span>
        <SortIcon />
      </button>
    </th>
  )
}

export function InventoryTable({
  assets,
  duplicateInventoryNumbers,
  sortColumn,
  sortDirection,
  sortAnnouncement,
  hasActiveFilters,
  onToggleSort,
  onSelectAsset,
  onOpenQr,
  onChangeCondition,
  onArchiveAsset,
  onResetFilters,
}: InventoryTableProps) {
  const captionId = useId()

  if (assets.length === 0) {
    return (
      <div className="rounded-2xl border border-border bg-card">
        <Empty className="py-14">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <SearchXIcon />
            </EmptyMedia>
            <EmptyTitle>Data alat tidak ditemukan</EmptyTitle>
            <EmptyDescription>
              Tidak ada unit alat kesehatan yang cocok dengan pencarian atau
              filter kondisi saat ini.
            </EmptyDescription>
          </EmptyHeader>
          {hasActiveFilters && (
            <EmptyContent>
              <Button variant="outline" size="sm" onClick={onResetFilters}>
                <RotateCcwIcon data-icon="inline-start" />
                Tampilkan Semua Unit
              </Button>
            </EmptyContent>
          )}
        </Empty>
      </div>
    )
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card">
      <div role="status" className="sr-only">
        {sortAnnouncement}
      </div>
      <div
        tabIndex={0}
        role="region"
        aria-labelledby={captionId}
        className="w-full overflow-x-auto focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
      >
        <table className="inventory-table w-full min-w-[860px] border-separate border-spacing-0 text-sm">
          <caption id={captionId} className="sr-only">
            Daftar inventaris alat kesehatan RS Jiwa Menur
          </caption>
          <thead className="sticky top-0 z-10 bg-surface-subtle/90 backdrop-blur-xs">
            <tr>
              <SortableHeader
                label="Nama Barang"
                column="assetName"
                activeColumn={sortColumn}
                direction={sortDirection}
                onToggle={onToggleSort}
              />
              <SortableHeader
                label="Merk"
                column="brand"
                activeColumn={sortColumn}
                direction={sortDirection}
                onToggle={onToggleSort}
              />
              <SortableHeader
                label="Model"
                column="model"
                activeColumn={sortColumn}
                direction={sortDirection}
                onToggle={onToggleSort}
              />
              <SortableHeader
                label="No. Seri Alkes"
                column="serialNumber"
                activeColumn={sortColumn}
                direction={sortDirection}
                onToggle={onToggleSort}
              />
              <SortableHeader
                label="Kondisi"
                column="condition"
                activeColumn={sortColumn}
                direction={sortDirection}
                onToggle={onToggleSort}
              />
              <SortableHeader
                label="No. Inventaris"
                column="inventoryNumber"
                activeColumn={sortColumn}
                direction={sortDirection}
                onToggle={onToggleSort}
              />
              <SortableHeader
                label="Tempat"
                column="location"
                activeColumn={sortColumn}
                direction={sortDirection}
                onToggle={onToggleSort}
              />
              <th
                scope="col"
                className="h-11 w-24 border-b border-border px-2 text-right text-[11px] font-semibold tracking-wider text-muted-foreground uppercase"
              >
                QR / Aksi
              </th>
            </tr>
          </thead>
          <tbody>
            {assets.map((asset) => (
              <InventoryTableRow
                key={asset.assetId}
                asset={asset}
                isDuplicateInventory={
                  asset.inventoryNumber.trim().length > 0 &&
                  duplicateInventoryNumbers.has(asset.inventoryNumber.trim())
                }
                onSelectAsset={onSelectAsset}
                onOpenQr={onOpenQr}
                onChangeCondition={onChangeCondition}
                onArchiveAsset={onArchiveAsset}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
