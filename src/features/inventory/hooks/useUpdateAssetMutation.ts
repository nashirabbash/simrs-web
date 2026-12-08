import { useMutation, useQueryClient } from '@tanstack/react-query'
import { patchAssetApi } from '@/api/inventory-api'
import type { PatchAssetInput } from '@/api/inventory-api'

export function useUpdateAssetMutation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (input: PatchAssetInput) => patchAssetApi(input),
    onSuccess: async (updated) => {
      await queryClient.invalidateQueries({ queryKey: ['assets'] })
      await queryClient.invalidateQueries({
        queryKey: ['assets', updated.assetId],
      })
    },
  })
}
