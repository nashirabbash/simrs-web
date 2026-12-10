import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type {
  AssetEditDraft,
  InventoryFilter,
  NewAssetDraft,
  SortColumn,
  SortDirection,
  ViewingDocument,
} from '@/features/inventory/inventory.types'

interface InventoryState {
  searchQuery: string
  activeFilter: InventoryFilter
  sortColumn: SortColumn | null
  sortDirection: SortDirection
  sortAnnouncement: string
  isAddDialogOpen: boolean
  isQrDialogOpen: boolean
  isBulkQrDialogOpen: boolean
  selectedAssetId: string | null
  qrTargetAssetId: string | null
  draft: NewAssetDraft
  draftPhotoName: string | null
  draftError: string | null
  statusBanner: string | null
  detailEdit: AssetEditDraft | null
  viewingDocument: ViewingDocument | null
}

const emptyDraft: NewAssetDraft = {
  assetName: '',
  brand: '',
  model: '',
  serialNumber: '',
  condition: 'B',
  inventoryNumber: '',
  location: '',
  notes: '',
}

const initialState: InventoryState = {
  searchQuery: '',
  activeFilter: 'all',
  sortColumn: null,
  sortDirection: 'ascending',
  sortAnnouncement: '',
  isAddDialogOpen: false,
  isQrDialogOpen: false,
  isBulkQrDialogOpen: false,
  selectedAssetId: null,
  qrTargetAssetId: null,
  draft: emptyDraft,
  draftPhotoName: null,
  draftError: null,
  statusBanner: null,
  detailEdit: null,
  viewingDocument: null,
}

const sortLabels: Record<SortColumn, string> = {
  assetName: 'Nama Barang',
  brand: 'Merk',
  model: 'Model',
  serialNumber: 'Nomor Seri Alkes',
  condition: 'Kondisi',
  inventoryNumber: 'Nomor Inventaris',
  location: 'Tempat',
}

const inventorySlice = createSlice({
  name: 'inventory',
  initialState,
  reducers: {
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload
    },
    setActiveFilter(state, action: PayloadAction<InventoryFilter>) {
      state.activeFilter =
        state.activeFilter === action.payload ? 'all' : action.payload
    },
    resetFilters(state) {
      state.searchQuery = ''
      state.activeFilter = 'all'
      state.sortColumn = null
      state.sortDirection = 'ascending'
      state.sortAnnouncement = 'Filter dan urutan inventaris direset.'
    },
    toggleSort(state, action: PayloadAction<SortColumn>) {
      const column = action.payload
      if (state.sortColumn === column) {
        state.sortDirection =
          state.sortDirection === 'ascending' ? 'descending' : 'ascending'
      } else {
        state.sortColumn = column
        state.sortDirection = 'ascending'
      }
      const orderText =
        state.sortDirection === 'ascending' ? 'menaik' : 'menurun'
      state.sortAnnouncement = `Diurutkan berdasarkan ${sortLabels[column]}, ${orderText}.`
    },
    setAddDialogOpen(state, action: PayloadAction<boolean>) {
      state.isAddDialogOpen = action.payload
      if (!action.payload) {
        state.draftError = null
        state.draftPhotoName = null
      }
    },
    updateDraftField<K extends keyof NewAssetDraft>(
      state: InventoryState,
      action: PayloadAction<{ field: K; value: NewAssetDraft[K] }>,
    ) {
      state.draft[action.payload.field] = action.payload.value
      state.draftError = null
    },
    setDraftPhotoName(state, action: PayloadAction<string | null>) {
      state.draftPhotoName = action.payload
    },
    setDraftError(state, action: PayloadAction<string | null>) {
      state.draftError = action.payload
    },
    resetDraftAfterSave(state) {
      state.draft = { ...emptyDraft }
      state.draftPhotoName = null
      state.draftError = null
      state.isAddDialogOpen = false
    },
    selectAsset(state, action: PayloadAction<string | null>) {
      state.selectedAssetId = action.payload
      state.detailEdit = null
    },
    startDetailEdit(state, action: PayloadAction<AssetEditDraft>) {
      state.detailEdit = action.payload
    },
    setDetailEditField(
      state,
      action: PayloadAction<{
        field: 'assetName' | 'serialNumber'
        value: string
      }>,
    ) {
      if (!state.detailEdit) return
      state.detailEdit[action.payload.field] = action.payload.value
    },
    cancelDetailEdit(state) {
      state.detailEdit = null
    },
    openDocument(state, action: PayloadAction<ViewingDocument>) {
      state.viewingDocument = action.payload
    },
    closeDocument(state) {
      state.viewingDocument = null
    },
    openQrForAsset(state, action: PayloadAction<string>) {
      state.qrTargetAssetId = action.payload
      state.isQrDialogOpen = true
    },
    setQrDialogOpen(state, action: PayloadAction<boolean>) {
      state.isQrDialogOpen = action.payload
      if (!action.payload) {
        state.qrTargetAssetId = null
      }
    },
    setBulkQrDialogOpen(state, action: PayloadAction<boolean>) {
      state.isBulkQrDialogOpen = action.payload
    },
    setStatusBanner(state, action: PayloadAction<string | null>) {
      state.statusBanner = action.payload
    },
  },
})

export const {
  setSearchQuery,
  setActiveFilter,
  resetFilters,
  toggleSort,
  setAddDialogOpen,
  updateDraftField,
  setDraftPhotoName,
  setDraftError,
  resetDraftAfterSave,
  selectAsset,
  startDetailEdit,
  setDetailEditField,
  cancelDetailEdit,
  openQrForAsset,
  setQrDialogOpen,
  setBulkQrDialogOpen,
  setStatusBanner,
  openDocument,
  closeDocument,
} = inventorySlice.actions

export const inventoryReducer = inventorySlice.reducer
