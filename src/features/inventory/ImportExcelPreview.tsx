import { Badge } from '@/components/ui/badge'
import { ConditionBadge } from './ConditionBadge'
import type {
  ExcelColumnMapping,
  ExcelCommitResult,
  ExcelPreviewData,
  ExcelPreviewRow,
} from './inventory.types'

function renderValidationCell(row: ExcelPreviewRow) {
  if (row.errors.length > 0) {
    return <span className="text-destructive">{row.errors.join(' ')}</span>
  }
  if (row.warnings.length > 0) {
    return <span className="text-status-warn">{row.warnings[0]}</span>
  }
  return <span className="text-status-good">Siap disimpan</span>
}

interface ImportExcelPreviewProps {
  preview: ExcelPreviewData | null
  mapping: ExcelColumnMapping | null
  result: ExcelCommitResult | null
  onChangeMapping: (
    field: keyof ExcelColumnMapping,
    colIndex: number | null,
  ) => void
}

const mappingFields: Array<[keyof ExcelColumnMapping, string]> = [
  ['assetNameCol', 'Nama Barang *'],
  ['brandModelCol', 'Merk/Model (Gabung)'],
  ['brandCol', 'Merk (Terpisah)'],
  ['modelCol', 'Model (Terpisah)'],
  ['serialNumberCol', 'No. Seri Alkes'],
  ['conditionSingleCol', 'Kondisi (1 Kolom)'],
  ['conditionBCol', 'Kondisi B (Tanda)'],
  ['conditionRRCol', 'Kondisi RR (Tanda)'],
  ['conditionRBCol', 'Kondisi RB (Tanda)'],
  ['inventoryNumberCol', 'No. Inventaris'],
  ['locationCol', 'Tempat / Ruangan'],
  ['notesCol', 'Keterangan (Ket)'],
]

export function ImportExcelPreview({
  preview,
  mapping,
  result,
  onChangeMapping,
}: ImportExcelPreviewProps) {
  if (result) {
    return (
      <div className="flex flex-col gap-3 rounded-2xl bg-surface-subtle p-4 text-sm">
        <div className="flex flex-wrap items-center gap-2">
          <Badge className="bg-status-good text-white">
            {result.savedCount} unit tersimpan
          </Badge>
          {result.rejectedCount > 0 && (
            <Badge variant="destructive">
              {result.rejectedCount} baris ditolak
            </Badge>
          )}
          {result.warnings.length > 0 && (
            <Badge variant="outline" className="text-status-warn">
              {result.warnings.length} peringatan
            </Badge>
          )}
        </div>

        {result.rejectedRows.length > 0 && (
          <div className="flex flex-col gap-1 rounded-xl bg-background p-3 text-xs">
            <span className="font-semibold text-destructive">
              Baris tidak disimpan:
            </span>
            <ul className="list-disc space-y-1 pl-4 text-muted-foreground">
              {result.rejectedRows.map((row) => (
                <li key={row.rowNumber}>
                  Baris {row.rowNumber} ({row.assetName}):{' '}
                  {row.reasons.join(' ')}
                </li>
              ))}
            </ul>
          </div>
        )}

        {result.warnings.length > 0 && (
          <div className="max-h-36 overflow-y-auto rounded-xl bg-background p-3 text-xs">
            <span className="font-semibold text-status-warn">
              Peringatan yang perlu diperiksa:
            </span>
            <ul className="mt-1 list-disc space-y-1 pl-4 text-muted-foreground">
              {result.warnings.map((w, idx) => (
                <li key={idx}>{w}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    )
  }

  if (!preview || !mapping) return null

  return (
    <div className="flex flex-col gap-4">
      {preview.alreadyImported && (
        <div className="rounded-xl border border-status-warn/40 bg-status-warn-surface px-3.5 py-2.5 text-xs text-foreground">
          File ini terdeteksi pernah diimpor sebelumnya. Impor ulang akan
          membuat profil unit baru tanpa menimpa data lama.
        </div>
      )}

      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
        {mappingFields.map(([field, label]) => (
          <label key={field} className="flex flex-col gap-1 text-xs">
            <span className="font-medium text-muted-foreground">{label}</span>
            <select
              value={mapping[field] ?? ''}
              onChange={(event) => {
                const raw = event.target.value
                onChangeMapping(field, raw ? Number(raw) : null)
              }}
              className="h-8 rounded-lg border border-border bg-background px-2 text-xs text-foreground"
            >
              <option value="">— Tidak dipakai —</option>
              {preview.headers.map((h) => (
                <option key={h.index} value={h.index}>
                  Kol {h.index}: {h.label}
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2 text-xs">
        <Badge variant="outline">
          Total: {preview.summary.totalRows} baris
        </Badge>
        <Badge className="bg-status-good text-white">
          Valid: {preview.summary.validRows}
        </Badge>
        {preview.summary.rejectedRows > 0 && (
          <Badge variant="destructive">
            Ditolak: {preview.summary.rejectedRows}
          </Badge>
        )}
        {preview.summary.warningCount > 0 && (
          <Badge variant="outline" className="text-status-warn">
            Peringatan: {preview.summary.warningCount}
          </Badge>
        )}
      </div>

      <div className="max-h-56 overflow-auto rounded-xl border border-border">
        <table className="w-full min-w-[640px] text-left text-xs">
          <thead className="sticky top-0 bg-surface-subtle text-[10px] uppercase">
            <tr>
              <th className="px-2.5 py-2">Brs</th>
              <th className="px-2.5 py-2">Nama Barang</th>
              <th className="px-2.5 py-2">Merk / Model</th>
              <th className="px-2.5 py-2">Kondisi</th>
              <th className="px-2.5 py-2">Tempat</th>
              <th className="px-2.5 py-2">Status Validasi</th>
            </tr>
          </thead>
          <tbody>
            {preview.rows.slice(0, 50).map((row) => (
              <tr key={row.rowNumber} className="border-t border-border/60">
                <td className="px-2.5 py-2 font-mono">{row.rowNumber}</td>
                <td className="px-2.5 py-2 font-medium">
                  {row.assetName || '—'}
                  {row.hasEmbeddedPhoto && (
                    <span className="ml-1 text-[10px] text-brand">[Foto]</span>
                  )}
                </td>
                <td className="px-2.5 py-2">
                  {[row.brand, row.model].filter(Boolean).join(' / ') || '—'}
                </td>
                <td className="px-2.5 py-2">
                  {row.condition ? (
                    <ConditionBadge condition={row.condition} />
                  ) : (
                    <span className="text-destructive">Invalid</span>
                  )}
                </td>
                <td className="px-2.5 py-2">
                  {row.location ?? (
                    <span className="text-status-warn">
                      {row.rawLocation
                        ? `${row.rawLocation} (kosong)`
                        : 'Kosong'}
                    </span>
                  )}
                </td>
                <td className="px-2.5 py-2">{renderValidationCell(row)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
