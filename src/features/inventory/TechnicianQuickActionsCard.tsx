import { ChevronRightIcon, FileTextIcon } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible'
import { Separator } from '@/components/ui/separator'
import { useAppDispatch } from '@/store'
import { openDocument, setStatusBanner } from '@/store/inventory-slice'
import { CertificateUploadSection } from './CertificateUploadSection'
import { useUpdateAssetMutation } from './hooks/useUpdateAssetMutation'
import { DocumentViewerSheet } from './DocumentViewerSheet'
import { CONDITION_META, HOSPITAL_LOCATIONS } from './inventory.constants'
import type { AssetCondition, MedicalAsset } from './inventory.types'

interface TechnicianQuickActionsCardProps {
  asset: MedicalAsset
}

const conditionOptions: AssetCondition[] = ['B', 'RR', 'RB']

export function TechnicianQuickActionsCard({
  asset,
}: TechnicianQuickActionsCardProps) {
  const dispatch = useAppDispatch()
  const updateMutation = useUpdateAssetMutation()

  return (
    <div className="flex flex-col rounded-2xl bg-surface-subtle px-4">
      <label className="flex min-h-12 items-center justify-between gap-3 py-2.5 text-sm">
        <span className="text-foreground">Kondisi</span>
        <select
          aria-label="Ubah kondisi alat"
          value={asset.condition}
          disabled={updateMutation.isPending}
          onChange={(event) => {
            const code = event.target.value as AssetCondition
            void updateMutation
              .mutateAsync({ assetId: asset.assetId, condition: code })
              .then(() =>
                dispatch(
                  setStatusBanner(
                    `Kondisi diperbarui ke ${CONDITION_META[code].shortLabel}.`,
                  ),
                ),
              )
          }}
          className="h-9 bg-transparent text-right text-sm font-medium text-muted-foreground focus:outline-none"
        >
          {conditionOptions.map((code) => (
            <option key={code} value={code}>
              {CONDITION_META[code].shortLabel}
            </option>
          ))}
        </select>
      </label>

      <Separator className="bg-border/60" />

      <label className="flex min-h-12 items-center justify-between gap-3 py-2.5 text-sm">
        <span className="text-foreground">Tempat</span>
        <select
          aria-label="Ubah tempat alat"
          value={asset.location ?? ''}
          disabled={updateMutation.isPending}
          onChange={(event) => {
            const value = event.target.value
            if (!value) return
            void updateMutation
              .mutateAsync({ assetId: asset.assetId, location: value })
              .then(() =>
                dispatch(setStatusBanner(`Tempat diperbarui ke ${value}.`)),
              )
          }}
          className="h-9 max-w-52 truncate bg-transparent text-right text-sm font-medium text-muted-foreground focus:outline-none"
        >
          <option value="" disabled>
            Belum ditentukan
          </option>
          {HOSPITAL_LOCATIONS.map((location) => (
            <option key={location} value={location}>
              {location}
            </option>
          ))}
        </select>
      </label>

      <Separator className="bg-border/60" />

      <Collapsible>
        <CollapsibleTrigger className="group flex min-h-12 w-full items-center justify-between gap-3 py-3 text-left text-sm text-foreground transition-colors focus-visible:outline-2 focus-visible:outline-ring">
          <span>Riwayat Sertifikat</span>
          <span className="flex items-center gap-1 text-muted-foreground">
            <span>{asset.certificates.length} dokumen</span>
            <ChevronRightIcon className="size-4 transition-transform group-data-panel-open:rotate-90" />
          </span>
        </CollapsibleTrigger>
        <CollapsibleContent className="flex flex-col gap-3 pb-3.5">
          {asset.certificates.length === 0 ? (
            <p className="rounded-xl bg-background/80 px-3 py-2.5 text-xs text-muted-foreground">
              Belum ada sertifikat kalibrasi terkonfirmasi.
            </p>
          ) : (
            <ul className="flex flex-col gap-2">
              {asset.certificates.map((cert) => (
                <li
                  key={cert.certificateId}
                  className="flex flex-col gap-1 rounded-xl bg-background px-3 py-2.5 text-xs"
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
                      className="inline-flex items-center gap-1 font-medium text-brand"
                    >
                      <FileTextIcon className="size-3.5" />
                      Lihat PDF
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}

          <div className="rounded-xl bg-background/80 p-3">
            <CertificateUploadSection
              assetId={asset.assetId}
              certificates={[]}
            />
          </div>
        </CollapsibleContent>
      </Collapsible>
      <DocumentViewerSheet />
    </div>
  )
}
