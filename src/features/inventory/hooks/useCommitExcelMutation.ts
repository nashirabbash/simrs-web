import { useMutation, useQueryClient } from '@tanstack/react-query'
import { commitExcelImportApi } from '@/api/excel-api'
import type { ExcelColumnMapping } from '@/features/inventory/inventory.types'

export function useCommitExcelMutation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (params: {
      file: File
      mapping?: Partial<ExcelColumnMapping>
      confirmReimport?: boolean
    }) =>
      commitExcelImportApi(
        params.file,
        params.mapping,
        params.confirmReimport ?? false,
      ),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['assets'] })
    },
  })
}
