import { useEffect } from 'react'
import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { MobileOnlyGuard } from '@/features/inventory/MobileOnlyGuard'
import { useAppSelector } from '@/store'

export const Route = createFileRoute('/assets/$assetId')({
  component: LegacyAssetRedirect,
})

function LegacyAssetRedirect() {
  const { assetId } = Route.useParams()
  const navigate = useNavigate()
  const deviceMode = useAppSelector((state) => state.workflow.deviceMode)

  useEffect(() => {
    if (deviceMode === 'mobile') {
      void navigate({
        to: '/mobile/assets/$assetId',
        params: { assetId },
        replace: true,
      })
    }
  }, [assetId, deviceMode, navigate])

  return <MobileOnlyGuard>{null}</MobileOnlyGuard>
}
