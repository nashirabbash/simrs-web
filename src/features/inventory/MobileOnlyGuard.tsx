import { SmartphoneIcon } from 'lucide-react'
import { Link } from '@tanstack/react-router'
import { useAppSelector } from '@/store'

interface MobileOnlyGuardProps {
  children: React.ReactNode
}

export function MobileOnlyGuard({ children }: MobileOnlyGuardProps) {
  const deviceMode = useAppSelector((state) => state.workflow.deviceMode)

  if (deviceMode === 'detecting') {
    return <div className="min-h-screen bg-background" />
  }

  if (deviceMode === 'desktop') {
    return (
      <div className="mx-auto flex min-h-screen max-w-md flex-col items-center justify-center gap-4 bg-background px-6 text-center text-foreground">
        <div className="flex size-14 items-center justify-center rounded-2xl bg-surface-subtle text-muted-foreground">
          <SmartphoneIcon className="size-7" />
        </div>
        <h1 className="text-lg font-semibold tracking-tight">
          Halaman Khusus Perangkat Mobile
        </h1>
        <p className="text-xs leading-relaxed text-muted-foreground">
          Fitur QR Code Scanner dan halaman detail hasil pemindaian hanya dapat
          diakses melalui perangkat mobile teknisi.
        </p>
        <Link
          to="/"
          className="inline-flex h-10 items-center justify-center rounded-xl bg-brand px-5 text-xs font-semibold text-brand-foreground transition-colors hover:bg-brand/90"
        >
          Kembali ke Dashboard Desktop
        </Link>
      </div>
    )
  }

  return <>{children}</>
}
