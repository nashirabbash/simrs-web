import { ExternalLinkIcon, FileTextIcon } from 'lucide-react'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { useAppDispatch, useAppSelector } from '@/store'
import { closeDocument } from '@/store/inventory-slice'

export function DocumentViewerSheet() {
  const dispatch = useAppDispatch()
  const doc = useAppSelector((state) => state.inventory.viewingDocument)
  const fileUrl = doc?.fileUrl ?? null

  return (
    <Sheet
      open={doc !== null}
      onOpenChange={(open) => {
        if (!open) dispatch(closeDocument())
      }}
    >
      <SheetContent
        side="right"
        className="w-full gap-0 p-0 sm:w-[46rem] sm:max-w-[92vw]"
      >
        <SheetHeader className="shrink-0 border-b border-border/60 pr-16">
          <SheetTitle className="flex items-center gap-2">
            <FileTextIcon className="size-4 shrink-0" />
            <span className="truncate">{doc?.title}</span>
          </SheetTitle>
          <SheetDescription className="sr-only">
            Pratinjau dokumen PDF tanpa unduh
          </SheetDescription>
        </SheetHeader>
        {fileUrl ? (
          <>
            <iframe
              src={fileUrl}
              title={doc?.title}
              className="min-h-0 flex-1 border-0 bg-surface-subtle"
              onLoad={(event) => {
                const frame = event.currentTarget
                const text = frame.contentDocument?.body.textContent ?? ''
                if (!text.startsWith('{"error"')) return
                frame.srcdoc =
                  '<p style="font: 14px system-ui; padding: 24px; color: #6b7280">Dokumen PDF belum tersedia untuk sertifikat ini. Unggah PDF lewat Tambah Sertifikat.</p>'
              }}
            />
            <div className="shrink-0 border-t border-border/60 p-4">
              <a
                href={fileUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-brand hover:underline"
              >
                <ExternalLinkIcon className="size-4" />
                Buka di tab baru
              </a>
            </div>
          </>
        ) : (
          <p className="p-6 text-sm text-muted-foreground">
            Dokumen tidak tersedia.
          </p>
        )}
      </SheetContent>
    </Sheet>
  )
}
