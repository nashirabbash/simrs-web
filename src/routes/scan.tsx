import { useEffect } from 'react'
import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { MobileOnlyGuard } from '@/features/inventory/MobileOnlyGuard'
import { useAppSelector } from '@/store'

export const Route = createFileRoute('/scan')({
  component: LegacyScanRedirect,
})

function LegacyScanRedirect() {
  const navigate = useNavigate()
  const deviceMode = useAppSelector((state) => state.workflow.deviceMode)

  useEffect(() => {
    if (deviceMode === 'mobile') {
      void navigate({ to: '/mobile/scan', replace: true })
    }
  }, [deviceMode, navigate])

  return <MobileOnlyGuard>{null}</MobileOnlyGuard>
}
