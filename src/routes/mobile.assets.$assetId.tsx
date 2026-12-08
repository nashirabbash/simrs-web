import { createFileRoute } from '@tanstack/react-router'
import { MobileOnlyGuard } from '@/features/inventory/MobileOnlyGuard'
import { TechnicianAssetPage } from '@/features/inventory/TechnicianAssetPage'

export const Route = createFileRoute('/mobile/assets/$assetId')({
  component: MobileAssetDetailRoute,
})

function MobileAssetDetailRoute() {
  const { assetId } = Route.useParams()
  return (
    <MobileOnlyGuard>
      <TechnicianAssetPage assetId={assetId} />
    </MobileOnlyGuard>
  )
}
