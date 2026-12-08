import { useMutation, useQueryClient } from '@tanstack/react-query'
import { uploadAssetPhotoApi } from '@/api/inventory-api'

export function useUploadPhotoMutation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (params: { assetId: string; file: File }) =>
      uploadAssetPhotoApi(params.assetId, params.file),
    onSuccess: async (updated) => {
      await queryClient.invalidateQueries({ queryKey: ['assets'] })
      await queryClient.invalidateQueries({
        queryKey: ['assets', updated.assetId],
      })
    },
  })
}
