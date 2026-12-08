import { createFileRoute } from '@tanstack/react-router'
import { MobileOnlyGuard } from '@/features/inventory/MobileOnlyGuard'
import { QrScannerPage } from '@/features/inventory/QrScannerPage'

export const Route = createFileRoute('/mobile/scan')({
  component: MobileScanRoute,
})

function MobileScanRoute() {
  return (
    <MobileOnlyGuard>
      <QrScannerPage />
    </MobileOnlyGuard>
  )
}
