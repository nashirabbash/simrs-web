import { useMemo } from 'react'
import { ChevronRightIcon, SearchIcon } from 'lucide-react'
import { Link } from '@tanstack/react-router'
import { Input } from '@/components/ui/input'
import { ConditionBadge } from './ConditionBadge'
import { buildInventoryView } from './inventory.helper'
import type { MedicalAsset } from './inventory.types'

interface ScannerManualSearchProps {
  assets: MedicalAsset[]
  query: string
  onChangeQuery: (value: string) => void
}

export function ScannerManualSearch({
  assets,
  query,
  onChangeQuery,
}: ScannerManualSearchProps) {
  const filteredManual = useMemo(() => {
    if (!query.trim()) return []
    const view = buildInventoryView(
      assets,
      query,
      'all',
      'assetName',
      'ascending',
    )
    return view.visibleAssets.slice(0, 8)
  }, [assets, query])

  return (
    <section className="flex flex-col gap-3">
      <div className="flex items-center gap-2 px-1">
        <SearchIcon className="size-4 text-muted-foreground" />
        <h2 className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
          Cari Manual bila Stiker QR Rusak
        </h2>
      </div>
      <Input
        type="search"
        value={query}
        onChange={(e) => onChangeQuery(e.target.value)}
        placeholder="Ketik ID unit, nama alat, atau no. seri..."
        className="h-11 rounded-2xl bg-surface-subtle border-0 px-4 text-sm"
      />
      {filteredManual.length > 0 && (
        <div className="flex flex-col overflow-hidden rounded-2xl bg-surface-subtle">
          {filteredManual.map((asset, idx) => (
            <Link
              key={asset.assetId}
              to="/mobile/assets/$assetId"
              params={{ assetId: asset.assetId }}
              className={`flex items-center justify-between gap-3 px-4 py-3.5 active:bg-muted ${
                idx > 0 ? 'border-t border-border/60' : ''
              }`}
            >
              <div className="flex min-w-0 flex-col gap-0.5">
                <span className="truncate text-sm font-medium text-foreground">
                  {asset.assetName}
                </span>
                <span className="truncate font-mono text-xs text-muted-foreground">
                  {asset.serialNumber || asset.inventoryNumber || asset.assetId}
                </span>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <ConditionBadge condition={asset.condition} />
                <ChevronRightIcon className="size-4 text-muted-foreground" />
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  )
}
