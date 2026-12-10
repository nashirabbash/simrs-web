import { useEffect } from 'react'
import { toast } from '@/components/ui/toast'
import { useAppDispatch, useAppSelector } from '@/store'
import { setStatusBanner } from '@/store/inventory-slice'

export function StatusBannerToast() {
  const dispatch = useAppDispatch()
  const message = useAppSelector((state) => state.inventory.statusBanner)

  useEffect(() => {
    if (!message) return
    toast.add({ title: message, type: 'success' })
    dispatch(setStatusBanner(null))
  }, [message, dispatch])

  return null
}
