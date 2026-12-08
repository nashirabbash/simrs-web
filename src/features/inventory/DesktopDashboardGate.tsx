import { useEffect } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { useAppSelector } from '@/store'
import { InventoryPage } from './InventoryPage'

export function DesktopDashboardGate() {
  const navigate = useNavigate()
  const deviceMode = useAppSelector((state) => state.workflow.deviceMode)

  useEffect(() => {
    if (deviceMode === 'mobile') {
      void navigate({ to: '/mobile/scan', replace: true })
    }
  }, [deviceMode, navigate])

  if (deviceMode !== 'desktop') {
    return <div className="min-h-screen bg-background" />
  }

  return <InventoryPage />
}
