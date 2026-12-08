import { useMutation } from '@tanstack/react-query'
import { previewExcelImportApi } from '@/api/excel-api'
import type { ExcelColumnMapping } from '@/features/inventory/inventory.types'

export function usePreviewExcelMutation() {
  return useMutation({
    mutationFn: (params: {
      file: File
      mapping?: Partial<ExcelColumnMapping>
    }) => previewExcelImportApi(params.file, params.mapping),
  })
}
