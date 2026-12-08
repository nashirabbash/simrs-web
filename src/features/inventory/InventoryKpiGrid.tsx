import { cn } from 'cn'
import type { InventoryCounts, InventoryFilter } from './inventory.types'

interface InventoryKpiGridProps {
  counts: InventoryCounts
  activeFilter: InventoryFilter
  isLoading: boolean
  onSelectFilter: (filter: InventoryFilter) => void
}

export function InventoryKpiGrid({
  counts,
  activeFilter,
  isLoading,
  onSelectFilter,
}: InventoryKpiGridProps) {
  const kpiItems: Array<[InventoryFilter, string, number, string]> = [
    ['all', 'Total Unit', counts.total, 'text-foreground'],
    ['B', 'Baik (B)', counts.good, 'text-status-good'],
    ['RR', 'Rusak Ringan (RR)', counts.minorDamage, 'text-foreground'],
    ['RB', 'Rusak Berat (RB)', counts.majorDamage, 'text-status-critical'],
    ['certified', 'Sertifikat Terdata', counts.certified, 'text-foreground'],
  ]

  return (
    <div
      role="group"
      aria-label="Ringkasan kondisi inventaris alat kesehatan"
      className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
    >
      {kpiItems.map(([id, label, value, valueClassName]) => {
        const isSelected = activeFilter === id
        return (
          <button
            key={id}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onSelectFilter(id)}
            className={cn(
              'flex flex-col gap-2 rounded-2xl bg-surface-subtle p-4 text-left transition-all hover:bg-muted/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:p-5',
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
                'text-2xl font-semibold tracking-tight tabular-nums sm:text-3xl',
                valueClassName,
              )}
            >
              {isLoading ? '…' : value}
            </span>
          </button>
        )
      })}
    </div>
  )
}
