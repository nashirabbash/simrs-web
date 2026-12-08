import { useRef } from 'react'
import { FileSpreadsheetIcon, RefreshCwIcon, UploadIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { useAppDispatch, useAppSelector } from '@/store'
import { setStatusBanner } from '@/store/inventory-slice'
import {
  setConfirmReimportOpen,
  setImportDialogOpen,
  setImportError,
  setImportPreview,
  setImportResult,
  updateImportMappingField,
} from '@/store/workflow-slice'
import { useCommitExcelMutation } from './hooks/useCommitExcelMutation'
import { usePreviewExcelMutation } from './hooks/usePreviewExcelMutation'
import { ImportExcelPreview } from './ImportExcelPreview'
import type { ExcelColumnMapping } from './inventory.types'

export function ImportExcelDialog() {
  const dispatch = useAppDispatch()
  const fileRef = useRef<File | null>(null)
  const inputRef = useRef<HTMLInputElement | null>(null)
  const {
    isImportDialogOpen,
    importPreview,
    importMapping,
    importResult,
    importError,
    confirmReimportOpen,
  } = useAppSelector((state) => state.workflow)

  const previewMutation = usePreviewExcelMutation()
  const commitMutation = useCommitExcelMutation()

  async function runPreview(file: File, mapping?: Partial<ExcelColumnMapping>) {
    try {
      dispatch(setImportError(null))
      const data = await previewMutation.mutateAsync({ file, mapping })
      dispatch(setImportPreview(data))
    } catch (err) {
      dispatch(
        setImportError(
          err instanceof Error ? err.message : 'Gagal membaca file XLSX.',
        ),
      )
    }
  }

  async function handleCommit(forceReimport = false) {
    const file = fileRef.current
    if (!file || !importPreview) return
    if (
      importPreview.alreadyImported &&
      !forceReimport &&
      !confirmReimportOpen
    ) {
      dispatch(setConfirmReimportOpen(true))
      return
    }
    try {
      dispatch(setImportError(null))
      const result = await commitMutation.mutateAsync({
        file,
        mapping: importMapping ?? undefined,
        confirmReimport: forceReimport || confirmReimportOpen,
      })
      dispatch(setImportResult(result))
      dispatch(
        setStatusBanner(
          `Impor Excel selesai: ${result.savedCount} unit berhasil disimpan ke database.`,
        ),
      )
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Impor gagal.'
      if (msg.startsWith('REIMPORT_CONFIRM_REQUIRED:')) {
        dispatch(setConfirmReimportOpen(true))
        return
      }
      dispatch(setImportError(msg))
    }
  }

  return (
    <Dialog
      open={isImportDialogOpen}
      onOpenChange={(open) => {
        if (!open) fileRef.current = null
        dispatch(setImportDialogOpen(open))
      }}
    >
      <DialogContent className="max-h-[92vh] overflow-y-auto sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle>Impor Inventaris dari Excel (.xlsx)</DialogTitle>
          <DialogDescription>
            Unggah lembar Excel RS Jiwa Menur. Sistem menyarankan pemetaan
            kolom, memvalidasi kondisi (B/RR/RB), dan mengekstrak foto tertanam.
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-4">
          {!importResult && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-dashed border-border bg-surface-subtle p-4">
              <div className="flex items-center gap-3">
                <FileSpreadsheetIcon className="size-6 text-brand" />
                <div className="flex flex-col">
                  <span className="text-sm font-medium">
                    {importPreview
                      ? importPreview.fileName
                      : 'Pilih file Excel (.xlsx)'}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    1 baris = 1 unit fisik. ID internal dibuat otomatis.
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <input
                  ref={inputRef}
                  type="file"
                  accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
                  className="hidden"
                  onChange={(event) => {
                    const picked = event.target.files?.[0] ?? null
                    if (picked) {
                      fileRef.current = picked
                      void runPreview(picked)
                    }
                  }}
                />
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => inputRef.current?.click()}
                  disabled={previewMutation.isPending}
                >
                  <UploadIcon data-icon="inline-start" />
                  {importPreview ? 'Ganti File' : 'Pilih XLSX'}
                </Button>
                {importPreview && importMapping && (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={previewMutation.isPending}
                    onClick={() => {
                      if (fileRef.current) {
                        void runPreview(fileRef.current, importMapping)
                      }
                    }}
                  >
                    <RefreshCwIcon data-icon="inline-start" />
                    Uji Ulang Mapping
                  </Button>
                )}
              </div>
            </div>
          )}

          {importError && (
            <div className="rounded-xl bg-destructive/10 px-3.5 py-2.5 text-xs font-medium text-destructive">
              {importError}
            </div>
          )}

          <ImportExcelPreview
            preview={importPreview}
            mapping={importMapping}
            result={importResult}
            onChangeMapping={(field, colIndex) =>
              dispatch(updateImportMappingField({ field, colIndex }))
            }
          />

          {confirmReimportOpen && !importResult && (
            <div className="flex flex-col gap-2 rounded-xl border border-status-warn bg-status-warn-surface p-3.5 text-xs">
              <span className="font-semibold">
                Konfirmasi Impor Ulang File yang Sama
              </span>
              <span>
                File ini sudah pernah diimpor. Melanjutkan akan menambahkan{' '}
                {importPreview?.summary.validRows ?? 0} unit baru tanpa menimpa
                unit lama.
              </span>
              <div className="flex justify-end gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="xs"
                  onClick={() => dispatch(setConfirmReimportOpen(false))}
                >
                  Batal
                </Button>
                <Button
                  type="button"
                  size="xs"
                  className="bg-brand text-brand-foreground"
                  disabled={commitMutation.isPending}
                  onClick={() => void handleCommit(true)}
                >
                  Ya, Tetap Impor
                </Button>
              </div>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              fileRef.current = null
              dispatch(setImportDialogOpen(false))
            }}
          >
            {importResult ? 'Selesai' : 'Batal'}
          </Button>
          {!importResult && importPreview && (
            <Button
              type="button"
              disabled={
                commitMutation.isPending ||
                importPreview.summary.validRows === 0
              }
              onClick={() => void handleCommit(false)}
              className="bg-brand text-brand-foreground hover:bg-brand/90"
            >
              Simpan {importPreview.summary.validRows} Baris Valid
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
