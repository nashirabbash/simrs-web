import { useRef } from 'react'
import { FileTextIcon, PlusIcon, UploadIcon } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useAppDispatch, useAppSelector } from '@/store'
import { openDocument, setStatusBanner } from '@/store/inventory-slice'
import {
  setCertError,
  setCertFileName,
  setCertFormOpen,
  updateCertDraftField,
} from '@/store/workflow-slice'
import { useUploadCertificateMutation } from './hooks/useUploadCertificateMutation'
import { DocumentViewerSheet } from './DocumentViewerSheet'
import type { CalibrationCertificate } from './inventory.types'

interface CertificateUploadSectionProps {
  assetId: string
  certificates: CalibrationCertificate[]
}

export function CertificateUploadSection({
  assetId,
  certificates,
}: CertificateUploadSectionProps) {
  const dispatch = useAppDispatch()
  const pdfFileRef = useRef<File | null>(null)
  const pdfInputRef = useRef<HTMLInputElement | null>(null)
  const { isCertFormOpen, certDraft, certFileName, certError } = useAppSelector(
    (state) => state.workflow,
  )
  const uploadMutation = useUploadCertificateMutation()

  async function handleSaveCertificate() {
    if (!certDraft.certificateNumber.trim() || !certDraft.calibrationDate) {
      dispatch(
        setCertError('Nomor sertifikat dan tanggal kalibrasi wajib diisi.'),
      )
      return
    }
    try {
      await uploadMutation.mutateAsync({
        assetId,
        meta: certDraft,
        file: pdfFileRef.current,
      })
      pdfFileRef.current = null
      dispatch(setCertFormOpen(false))
      dispatch(setStatusBanner('Sertifikat kalibrasi berhasil disimpan.'))
    } catch (err) {
      dispatch(
        setCertError(
          err instanceof Error ? err.message : 'Gagal menyimpan sertifikat.',
        ),
      )
    }
  }

  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-muted-foreground uppercase">
          Sertifikat Kalibrasi ({certificates.length})
        </span>
        <Button
          type="button"
          variant="outline"
          size="xs"
          onClick={() => {
            pdfFileRef.current = null
            dispatch(setCertFormOpen(!isCertFormOpen))
          }}
        >
          <PlusIcon data-icon="inline-start" />
          {isCertFormOpen ? 'Tutup Form' : 'Tambah Sertifikat'}
        </Button>
      </div>

      {isCertFormOpen && (
        <div className="flex flex-col gap-2.5 rounded-2xl border border-border bg-background p-3.5 text-xs">
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <Input
              placeholder="No. Sertifikat *"
              value={certDraft.certificateNumber}
              onChange={(e) =>
                dispatch(
                  updateCertDraftField({
                    field: 'certificateNumber',
                    value: e.target.value,
                  }),
                )
              }
            />
            <Input
              placeholder="Penerbit (mis. BPFK Surabaya) *"
              value={certDraft.issuer}
              onChange={(e) =>
                dispatch(
                  updateCertDraftField({
                    field: 'issuer',
                    value: e.target.value,
                  }),
                )
              }
            />
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            <label className="flex flex-col gap-1">
              <span className="text-[11px] text-muted-foreground">
                Tgl Kalibrasi *
              </span>
              <Input
                type="date"
                value={certDraft.calibrationDate}
                onChange={(e) =>
                  dispatch(
                    updateCertDraftField({
                      field: 'calibrationDate',
                      value: e.target.value,
                    }),
                  )
                }
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-[11px] text-muted-foreground">
                Kalibrasi Berikutnya
              </span>
              <Input
                type="date"
                value={certDraft.nextCalibrationDate}
                onChange={(e) =>
                  dispatch(
                    updateCertDraftField({
                      field: 'nextCalibrationDate',
                      value: e.target.value,
                    }),
                  )
                }
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-[11px] text-muted-foreground">Hasil *</span>
              <Input
                placeholder="Laik Pakai"
                value={certDraft.statedResult}
                onChange={(e) =>
                  dispatch(
                    updateCertDraftField({
                      field: 'statedResult',
                      value: e.target.value,
                    }),
                  )
                }
              />
            </label>
          </div>
          <div className="flex items-center justify-between gap-2 rounded-xl bg-surface-subtle px-3 py-2">
            <input
              ref={pdfInputRef}
              type="file"
              accept="application/pdf,.pdf"
              className="hidden"
              onChange={(e) => {
                const picked = e.target.files?.[0] ?? null
                pdfFileRef.current = picked
                dispatch(setCertFileName(picked ? picked.name : null))
              }}
            />
            <span className="truncate text-muted-foreground">
              {certFileName ?? 'Lampiran PDF (opsional)'}
            </span>
            <Button
              type="button"
              variant="outline"
              size="xs"
              onClick={() => pdfInputRef.current?.click()}
            >
              <UploadIcon data-icon="inline-start" />
              Pilih PDF
            </Button>
          </div>
          {certError && (
            <span className="font-medium text-destructive">{certError}</span>
          )}
          <Button
            type="button"
            size="sm"
            disabled={uploadMutation.isPending}
            onClick={() => void handleSaveCertificate()}
            className="bg-brand text-brand-foreground hover:bg-brand/90"
          >
            {uploadMutation.isPending ? 'Menyimpan...' : 'Simpan Sertifikat'}
          </Button>
        </div>
      )}

      {certificates.length === 0 ? (
        <p className="rounded-xl bg-surface-subtle px-3.5 py-3 text-xs text-muted-foreground">
          Belum ada sertifikat kalibrasi terdata pada unit ini.
        </p>
      ) : (
        <ul className="flex flex-col gap-2">
          {certificates.map((cert) => (
            <li
              key={cert.certificateId}
              className="flex flex-col gap-1.5 rounded-xl bg-surface-subtle px-3.5 py-2.5 text-xs"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono font-medium text-foreground">
                  {cert.certificateNumber}
                </span>
                <Badge variant="outline">{cert.statedResult}</Badge>
              </div>
              <div className="flex items-center justify-between gap-2 text-muted-foreground">
                <span>
                  {cert.issuer} · {cert.calibrationDate}
                  {cert.nextCalibrationDate
                    ? ` → ${cert.nextCalibrationDate}`
                    : ''}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    dispatch(
                      openDocument({
                        title: `Sertifikat ${cert.certificateNumber}`,
                        fileUrl:
                          cert.fileUrl ??
                          `/api/certificates/${encodeURIComponent(cert.certificateId)}/file`,
                      }),
                    )
                  }
                  className="inline-flex items-center gap-1 font-medium text-brand hover:underline"
                >
                  <FileTextIcon className="size-3.5" />
                  Lihat PDF
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
      <DocumentViewerSheet />
    </div>
  )
}
