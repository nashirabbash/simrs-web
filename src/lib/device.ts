import { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '@/store'
import { setCanInstallPwa, setDeviceMode } from '@/store/workflow-slice'
import type { DeviceAccessMode } from '@/store/workflow-slice'

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

let deferredPwaPrompt: BeforeInstallPromptEvent | null = null

export function detectMobileEnvironment(): boolean {
  if (typeof window === 'undefined') return false
  const ua = navigator.userAgent || ''
  const mobileUa = /Android|iPhone|iPad|iPod|Mobile|IEMobile|Opera Mini/i.test(
    ua,
  )
  const narrowViewport = window.innerWidth < 768
  const touchStandalone =
    window.matchMedia('(display-mode: standalone)').matches &&
    navigator.maxTouchPoints > 0
  return mobileUa || narrowViewport || touchStandalone
}

export function useDeviceAccessMode(): DeviceAccessMode {
  const dispatch = useAppDispatch()
  const deviceMode = useAppSelector((state) => state.workflow.deviceMode)

  useEffect(() => {
    const syncDevice = () => {
      dispatch(setDeviceMode(detectMobileEnvironment() ? 'mobile' : 'desktop'))
    }
    syncDevice()
    window.addEventListener('resize', syncDevice)
    return () => {
      window.removeEventListener('resize', syncDevice)
    }
  }, [dispatch])

  return deviceMode
}

export function usePwaLifecycle() {
  const dispatch = useAppDispatch()

  useEffect(() => {
    if ('serviceWorker' in navigator) {
      void navigator.serviceWorker.register('/sw.js').catch(() => undefined)
    }

    const handleBeforeInstall = (event: Event) => {
      event.preventDefault()
      deferredPwaPrompt = event as BeforeInstallPromptEvent
      dispatch(setCanInstallPwa(true))
    }

    const handleInstalled = () => {
      deferredPwaPrompt = null
      dispatch(setCanInstallPwa(false))
    }

    window.addEventListener('beforeinstallprompt', handleBeforeInstall)
    window.addEventListener('appinstalled', handleInstalled)
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall)
      window.removeEventListener('appinstalled', handleInstalled)
    }
  }, [dispatch])
}

export async function triggerPwaInstall(): Promise<boolean> {
  if (!deferredPwaPrompt) return false
  await deferredPwaPrompt.prompt()
  const choice = await deferredPwaPrompt.userChoice
  if (choice.outcome === 'accepted') {
    deferredPwaPrompt = null
    return true
  }
  return false
}
