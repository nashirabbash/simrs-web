import { useMutation, useQueryClient } from '@tanstack/react-query'
import { uploadAssetCertificateApi } from '@/api/inventory-api'
import type { NewCertificateDraft } from '@/features/inventory/inventory.types'

export function useUploadCertificateMutation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (params: {
      assetId: string
      meta: NewCertificateDraft
      file: File | null
    }) => uploadAssetCertificateApi(params.assetId, params.meta, params.file),
    onSuccess: async (updated) => {
      await queryClient.invalidateQueries({ queryKey: ['assets'] })
      await queryClient.invalidateQueries({
        queryKey: ['assets', updated.assetId],
      })
    },
  })
}
