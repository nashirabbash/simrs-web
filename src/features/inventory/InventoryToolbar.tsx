import {
  DownloadIcon,
  FileSpreadsheetIcon,
  PlusIcon,
  PrinterIcon,
} from 'lucide-react'
import { Button } from '@/components/ui/button'

interface InventoryToolbarProps {
  visibleCount: number
  onOpenAdd: () => void
  onOpenImport: () => void
  onOpenBulkQr: () => void
}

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

export function InventoryToolbar({
  visibleCount,
  onOpenAdd,
  onOpenImport,
  onOpenBulkQr,
}: InventoryToolbarProps) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-3">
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

      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          variant="outline"
          onClick={onOpenImport}
          className="h-10 rounded-xl text-xs"
        >
          <FileSpreadsheetIcon data-icon="inline-start" />
          Impor Excel
        </Button>
        <a
          href="/api/assets/export.xlsx"
          className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-border bg-background px-3 text-xs font-medium text-foreground transition-colors hover:bg-muted"
        >
          <DownloadIcon className="size-3.5" />
          Ekspor XLSX
        </a>
        <Button
          type="button"
          variant="outline"
          disabled={visibleCount === 0}
          onClick={onOpenBulkQr}
          className="h-10 rounded-xl text-xs"
        >
          <PrinterIcon data-icon="inline-start" />
          Cetak QR ({visibleCount})
        </Button>
        <Button
          type="button"
          onClick={onOpenAdd}
          className="h-10 rounded-xl bg-brand px-4 text-sm font-medium text-brand-foreground shadow-[0_8px_20px_-6px_color-mix(in_oklch,var(--brand)_65%,transparent)] hover:bg-brand/90"
        >
          <PlusIcon data-icon="inline-start" />
          Tambah Alat
        </Button>
      </div>
    </header>
  )
}
