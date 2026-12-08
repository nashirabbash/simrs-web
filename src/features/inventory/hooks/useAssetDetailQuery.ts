import { useQuery } from '@tanstack/react-query'
import { fetchAssetById } from '@/api/inventory-api'

export function useAssetDetailQuery(assetId: string) {
  return useQuery({
    queryKey: ['assets', assetId],
    queryFn: () => fetchAssetById(assetId),
    enabled: Boolean(assetId),
  })
}
