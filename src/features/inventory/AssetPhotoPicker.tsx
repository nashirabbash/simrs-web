import { useRef } from 'react'
import { CameraIcon, ImageIcon, ImageOffIcon } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

interface AssetPhotoPickerProps {
  assetName: string
  photoUrl: string | null
  isUploading: boolean
  onUpload: (file: File) => void
}

export function AssetPhotoPicker({
  assetName,
  photoUrl,
  isUploading,
  onUpload,
}: AssetPhotoPickerProps) {
  const cameraInputRef = useRef<HTMLInputElement | null>(null)
  const albumInputRef = useRef<HTMLInputElement | null>(null)

  function handlePick(event: React.ChangeEvent<HTMLInputElement>) {
    const picked = event.target.files?.[0]
    if (picked) onUpload(picked)
    event.target.value = ''
  }

  return (
    <div className="flex flex-col items-center gap-2.5 py-1">
      <div className="relative">
        <Avatar className="size-32 after:border-0">
          {photoUrl && (
            <AvatarImage
              src={photoUrl}
              alt={`Foto ${assetName}`}
              className="object-cover"
            />
          )}
          <AvatarFallback className="bg-surface-subtle text-muted-foreground">
            <ImageOffIcon className="size-9" />
          </AvatarFallback>
        </Avatar>
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button
                type="button"
                size="icon"
                disabled={isUploading}
                aria-label="Ubah foto alat"
                className="absolute right-0 bottom-0 size-9 rounded-full bg-brand text-brand-foreground shadow-md hover:bg-brand/90"
              />
            }
          >
            <CameraIcon className="size-4" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => albumInputRef.current?.click()}>
              <ImageIcon />
              Pilih dari Album
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => cameraInputRef.current?.click()}>
              <CameraIcon />
              Ambil dari Kamera
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <input
          ref={cameraInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          capture="environment"
          className="hidden"
          onChange={handlePick}
        />
        <input
          ref={albumInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          className="hidden"
          onChange={handlePick}
        />
      </div>
    </div>
  )
}
