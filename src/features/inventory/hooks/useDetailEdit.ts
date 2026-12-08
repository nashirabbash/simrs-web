import { useAppDispatch, useAppSelector } from '@/store'
import {
  cancelDetailEdit,
  setDetailEditField,
  setStatusBanner,
  startDetailEdit,
} from '@/store/inventory-slice'
import type { MedicalAsset } from '../inventory.types'
import { useUpdateAssetMutation } from './useUpdateAssetMutation'

export function useDetailEdit(asset: MedicalAsset | null) {
  const dispatch = useAppDispatch()
  const edit = useAppSelector((state) => state.inventory.detailEdit)
  const updateMutation = useUpdateAssetMutation()

  function start() {
    if (!asset) return
    dispatch(
      startDetailEdit({
        assetId: asset.assetId,
        assetName: asset.assetName,
        serialNumber: asset.serialNumber,
      }),
    )
  }

  function change(field: 'assetName' | 'serialNumber', value: string) {
    dispatch(setDetailEditField({ field, value }))
  }

  function cancel() {
    dispatch(cancelDetailEdit())
  }

  function save() {
    if (!edit || !edit.assetName.trim()) return
    void updateMutation
      .mutateAsync({
        assetId: edit.assetId,
        assetName: edit.assetName.trim(),
        serialNumber: edit.serialNumber.trim(),
      })
      .then(() => {
        dispatch(cancelDetailEdit())
        dispatch(setStatusBanner('Detail unit disimpan.'))
      })
      .catch((err: unknown) => {
        dispatch(
          setStatusBanner(
            err instanceof Error ? err.message : 'Gagal menyimpan detail unit.',
          ),
        )
      })
  }
  return {
    edit,
    isSaving: updateMutation.isPending,
    onStartEdit: start,
    onEditChange: change,
    onCancelEdit: cancel,
    onSaveEdit: save,
  }
}
