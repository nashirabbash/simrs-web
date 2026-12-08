import { useEffect, useRef } from 'react'
import jsQR from 'jsqr'
import { CameraIcon, DownloadIcon, ImageUpIcon } from 'lucide-react'
import { useNavigate } from '@tanstack/react-router'
import { Button } from '@/components/ui/button'
import { triggerPwaInstall } from '@/lib/device'
import { parseScannedAssetId } from '@/lib/qr-utils'
import { useAppDispatch, useAppSelector } from '@/store'
import {
  setCanInstallPwa,
  setManualScanQuery,
  setScannerState,
} from '@/store/workflow-slice'
import { useAssetsQuery } from './hooks/useAssetsQuery'
import { ScannerManualSearch } from './ScannerManualSearch'

function MobileBrandMark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 36 36"
      className="size-8 shrink-0"
      fill="none"
    >
      <path
        d="M8.5 18C8.5 12.75 12.75 8.5 18 8.5C21.55 8.5 24.64 10.45 26.27 13.34"
        stroke="var(--status-good)"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <path
        d="M27.5 18C27.5 23.25 23.25 27.5 18 27.5C14.45 27.5 11.36 25.55 9.73 22.66"
        stroke="var(--brand)"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function QrScannerPage() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const photoInputRef = useRef<HTMLInputElement | null>(null)
  const { scannerStatus, scannerError, manualScanQuery, canInstallPwa } =
    useAppSelector((state) => state.workflow)
  const assetsQuery = useAssetsQuery()
  const assets = assetsQuery.data ?? []

  function handleDecodedValue(raw: string) {
    const parsedId = parseScannedAssetId(raw)
    if (!parsedId) {
      dispatch(
        setScannerState({
          status: 'error',
          error: `QR "${raw.slice(0, 60)}" bukan QR inventaris RS Jiwa Menur.`,
        }),
      )
      return false
    }
    void navigate({
      to: '/mobile/assets/$assetId',
      params: { assetId: parsedId },
    })
    return true
  }

  useEffect(() => {
    let cancelled = false
    let rafId = 0
    let stream: MediaStream | null = null

    async function startCamera() {
      const devices = navigator.mediaDevices as MediaDevices | undefined
      if (!devices || typeof devices.getUserMedia !== 'function') {
        dispatch(
          setScannerState({
            status: 'denied',
            error:
              'Kamera langsung tidak didukung browser ini. Gunakan foto QR atau pencarian manual.',
          }),
        )
        return
      }

      dispatch(setScannerState({ status: 'starting', error: null }))
      try {
        const activeStream = await devices.getUserMedia({
          video: { facingMode: { ideal: 'environment' } },
          audio: false,
        })
        stream = activeStream
        if (cancelled) {
          activeStream.getTracks().forEach((track) => track.stop())
          return
        }
        const video = videoRef.current
        if (video) {
          video.srcObject = activeStream
          await video.play()
        }
        dispatch(setScannerState({ status: 'scanning', error: null }))

        const tick = () => {
          if (cancelled) return
          const v = videoRef.current
          const c = canvasRef.current
          if (v && c && v.readyState === v.HAVE_ENOUGH_DATA && v.videoWidth) {
            c.width = v.videoWidth
            c.height = v.videoHeight
            const ctx = c.getContext('2d', { willReadFrequently: true })
            if (ctx) {
              ctx.drawImage(v, 0, 0, c.width, c.height)
              const imgData = ctx.getImageData(0, 0, c.width, c.height)
              const code = jsQR(imgData.data, imgData.width, imgData.height)
              if (code?.data) {
                const navigated = handleDecodedValue(code.data)
                if (navigated) {
                  activeStream.getTracks().forEach((track) => track.stop())
                  return
                }
              }
            }
          }
          rafId = requestAnimationFrame(tick)
        }
        rafId = requestAnimationFrame(tick)
      } catch {
        if (!cancelled) {
          dispatch(
            setScannerState({
              status: 'denied',
              error:
                'Akses kamera belum diizinkan. Izinkan kamera atau gunakan tombol pindai foto QR di bawah.',
            }),
          )
        }
      }
    }

    void startCamera()
    return () => {
      cancelled = true
      cancelAnimationFrame(rafId)
      stream?.getTracks().forEach((track) => track.stop())
    }
  }, [dispatch])

  function handleDecodeImageFile(file: File) {
    const reader = new FileReader()
    reader.onload = () => {
      const img = new Image()
      img.onload = () => {
        const canvas = canvasRef.current ?? document.createElement('canvas')
        canvas.width = img.width
        canvas.height = img.height
        const ctx = canvas.getContext('2d')
        if (!ctx) return
        ctx.drawImage(img, 0, 0)
        const data = ctx.getImageData(0, 0, canvas.width, canvas.height)
        const found = jsQR(data.data, data.width, data.height)
        if (!found?.data) {
          dispatch(
            setScannerState({
              status: 'error',
              error:
                'QR Code tidak terbaca pada gambar. Coba foto lebih dekat.',
            }),
          )
          return
        }
        handleDecodedValue(found.data)
      }
      if (typeof reader.result === 'string') {
        img.src = reader.result
      }
    }
    reader.readAsDataURL(file)
  }

  return (
    <div className="min-h-screen bg-background pt-[max(1rem,env(safe-area-inset-top))] pb-[max(2rem,env(safe-area-inset-bottom))] text-foreground">
      <div className="mx-auto flex w-full max-w-md flex-col gap-5 px-4">
        <header className="flex items-center justify-between gap-3 py-1">
          <div className="flex items-center gap-2.5">
            <MobileBrandMark />
            <div className="flex flex-col">
              <span className="text-sm font-semibold tracking-tight">
                RS Jiwa Menur
              </span>
              <span className="text-xs text-muted-foreground">
                IPSRS · QR Code Scanner
              </span>
            </div>
          </div>
          {canInstallPwa && (
            <Button
              type="button"
              size="xs"
              onClick={() => {
                void triggerPwaInstall().then((installed) => {
                  if (installed) dispatch(setCanInstallPwa(false))
                })
              }}
              className="rounded-xl bg-brand text-brand-foreground hover:bg-brand/90"
            >
              <DownloadIcon data-icon="inline-start" />
              Instal App
            </Button>
          )}
        </header>

        <section className="flex flex-col gap-3.5 rounded-3xl bg-surface-subtle p-4">
          <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-neutral-950">
            <video
              ref={videoRef}
              playsInline
              muted
              className="size-full object-cover"
            />
            <div className="pointer-events-none absolute inset-10 rounded-3xl border-2 border-dashed border-brand/85" />
            {scannerStatus === 'scanning' ? (
              <div className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-center">
                <span className="rounded-full bg-black/65 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-xs">
                  Arahkan ke QR Code alat medis...
                </span>
              </div>
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-neutral-950/85 p-6 text-center text-white">
                <CameraIcon className="size-9 text-brand" />
                <span className="text-xs leading-relaxed">
                  {scannerStatus === 'starting'
                    ? 'Menyiapkan kamera perangkat...'
                    : 'Arahkan kamera ke stiker QR pada unit alat medis'}
                </span>
              </div>
            )}
          </div>
          <canvas ref={canvasRef} className="hidden" />

          {scannerError && (
            <div className="rounded-2xl bg-status-warn-surface px-3.5 py-2.5 text-xs text-foreground">
              {scannerError}
            </div>
          )}

          <input
            ref={photoInputRef}
            type="file"
            accept="image/*"
            capture="environment"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0]
              if (file) {
                handleDecodeImageFile(file)
                e.target.value = ''
              }
            }}
          />
          <Button
            type="button"
            variant="outline"
            onClick={() => photoInputRef.current?.click()}
            className="h-11 w-full rounded-2xl bg-background"
          >
            <ImageUpIcon data-icon="inline-start" />
            Ambil Foto QR Kamera
          </Button>
        </section>

        <ScannerManualSearch
          assets={assets}
          query={manualScanQuery}
          onChangeQuery={(val) => dispatch(setManualScanQuery(val))}
        />
      </div>
    </div>
  )
}
