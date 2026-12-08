import { useMutation, useQueryClient } from '@tanstack/react-query'
import { postNewAsset, uploadAssetPhotoApi } from '@/api/inventory-api'
import type { NewAssetDraft } from '@/features/inventory/inventory.types'

export function useCreateAssetMutation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (params: {
      draft: NewAssetDraft
      photoFile: File | null
    }) => {
      const created = await postNewAsset(params.draft)
      if (params.photoFile) {
        return uploadAssetPhotoApi(created.assetId, params.photoFile)
      }
      return created
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['assets'] })
    },
  })
}
