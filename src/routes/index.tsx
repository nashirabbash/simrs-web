import { createFileRoute } from '@tanstack/react-router'
import { DesktopDashboardGate } from '@/features/inventory/DesktopDashboardGate'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return <DesktopDashboardGate />
}
