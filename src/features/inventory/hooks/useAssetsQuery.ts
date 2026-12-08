import { useQuery } from '@tanstack/react-query'
import { fetchAssets } from '@/api/inventory-api'

export function useAssetsQuery() {
  return useQuery({
    queryKey: ['assets'],
    queryFn: fetchAssets,
  })
}
