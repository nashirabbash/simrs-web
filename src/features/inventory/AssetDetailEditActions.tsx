import { CheckIcon, PencilIcon, XIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface AssetDetailEditActionsProps {
  isEditing: boolean
  isSaving: boolean
  canSave: boolean
  onStart: () => void
  onCancel: () => void
  onSave: () => void
}

export function AssetDetailEditActions({
  isEditing,
  isSaving,
  canSave,
  onStart,
  onCancel,
  onSave,
}: AssetDetailEditActionsProps) {
  if (!isEditing) {
    return (
      <Button
        type="button"
        onClick={onStart}
        className="h-11 w-full rounded-2xl bg-brand text-brand-foreground"
      >
        <PencilIcon data-icon="inline-start" />
        Edit
      </Button>
    )
  }
  return (
    <>
      <Button
        type="button"
        variant="outline"
        disabled={isSaving}
        onClick={onCancel}
        className="h-11 flex-1 rounded-2xl"
      >
        <XIcon data-icon="inline-start" />
        Batal
      </Button>
      <Button
        type="button"
        disabled={isSaving || !canSave}
        onClick={onSave}
        className="h-11 flex-1 rounded-2xl bg-brand text-brand-foreground"
      >
        <CheckIcon data-icon="inline-start" />
        Simpan
      </Button>
    </>
  )
}
