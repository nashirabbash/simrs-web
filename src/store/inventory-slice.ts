import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import dummyAssets from '@/data/inventory-assets.json'
import type {
  AssetCondition,
  InventoryFilter,
  MedicalAsset,
  NewAssetDraft,
  SortColumn,
  SortDirection,
} from '@/features/inventory/inventory.types'

const initialAssets = dummyAssets as MedicalAsset[]

interface InventoryState {
  assets: MedicalAsset[]
  searchQuery: string
  activeFilter: InventoryFilter
  sortColumn: SortColumn | null
  sortDirection: SortDirection
  sortAnnouncement: string
  isAddDialogOpen: boolean
  isQrDialogOpen: boolean
  selectedAssetId: string | null
  draft: NewAssetDraft
  draftError: string | null
  nextSequence: number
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
  assets: initialAssets,
  searchQuery: '',
  activeFilter: 'all',
  sortColumn: null,
  sortDirection: 'ascending',
  sortAnnouncement: '',
  isAddDialogOpen: false,
  isQrDialogOpen: false,
  selectedAssetId: null,
  draft: emptyDraft,
  draftError: null,
  nextSequence: initialAssets.length + 1,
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
      }
    },
    updateDraftField<K extends keyof NewAssetDraft>(
      state: InventoryState,
      action: PayloadAction<{ field: K; value: NewAssetDraft[K] }>,
    ) {
      state.draft[action.payload.field] = action.payload.value
      state.draftError = null
    },
    submitNewAsset(state) {
      const assetName = state.draft.assetName.trim()
      const location = state.draft.location.trim()
      if (!assetName) {
        state.draftError = 'Nama barang wajib diisi.'
        return
      }
      if (!location) {
        state.draftError = 'Tempat wajib dipilih untuk entri manual baru.'
        return
      }

      const paddedId = String(state.nextSequence).padStart(4, '0')
      const newAsset: MedicalAsset = {
        assetId: `AST-${paddedId}`,
        assetName,
        brand: state.draft.brand.trim(),
        model: state.draft.model.trim(),
        serialNumber: state.draft.serialNumber.trim(),
        condition: state.draft.condition,
        inventoryNumber: state.draft.inventoryNumber.trim(),
        photoUrl: null,
        location,
        notes: state.draft.notes.trim(),
        archivedAt: null,
        certificates: [],
      }

      state.assets.unshift(newAsset)
      state.nextSequence += 1
      state.draft = { ...emptyDraft }
      state.draftError = null
      state.isAddDialogOpen = false
    },
    selectAsset(state, action: PayloadAction<string | null>) {
      state.selectedAssetId = action.payload
      if (!action.payload) {
        state.isQrDialogOpen = false
      }
    },
    setQrDialogOpen(state, action: PayloadAction<boolean>) {
      state.isQrDialogOpen = action.payload
    },
    updateAssetCondition(
      state,
      action: PayloadAction<{ assetId: string; condition: AssetCondition }>,
    ) {
      const target = state.assets.find(
        (asset) => asset.assetId === action.payload.assetId,
      )
      if (target) {
        target.condition = action.payload.condition
      }
    },
    updateAssetLocation(
      state,
      action: PayloadAction<{ assetId: string; location: string }>,
    ) {
      const target = state.assets.find(
        (asset) => asset.assetId === action.payload.assetId,
      )
      if (target) {
        target.location = action.payload.location
      }
    },
    archiveAsset(state, action: PayloadAction<string>) {
      const target = state.assets.find(
        (asset) => asset.assetId === action.payload,
      )
      if (target) {
        target.archivedAt = new Date().toISOString()
      }
      if (state.selectedAssetId === action.payload) {
        state.selectedAssetId = null
        state.isQrDialogOpen = false
      }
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
  submitNewAsset,
  selectAsset,
  setQrDialogOpen,
  updateAssetCondition,
  updateAssetLocation,
  archiveAsset,
} = inventorySlice.actions

export const inventoryReducer = inventorySlice.reducer
