import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type {
  ExcelColumnMapping,
  ExcelCommitResult,
  ExcelPreviewData,
  NewCertificateDraft,
} from '@/features/inventory/inventory.types'

export type DeviceAccessMode = 'detecting' | 'mobile' | 'desktop'

interface WorkflowState {
  deviceMode: DeviceAccessMode
  canInstallPwa: boolean
  isImportDialogOpen: boolean
  importPreview: ExcelPreviewData | null
  importMapping: ExcelColumnMapping | null
  importResult: ExcelCommitResult | null
  importError: string | null
  confirmReimportOpen: boolean
  notesDraft: string
  notesAssetId: string | null
  isCertFormOpen: boolean
  certDraft: NewCertificateDraft
  certFileName: string | null
  certError: string | null
  scannerStatus: 'idle' | 'starting' | 'scanning' | 'denied' | 'error'
  scannerError: string | null
  manualScanQuery: string
}

const emptyCertDraft: NewCertificateDraft = {
  certificateNumber: '',
  calibrationDate: '',
  nextCalibrationDate: '',
  issuer: 'BPFK Surabaya',
  statedResult: 'Laik Pakai',
}

const initialState: WorkflowState = {
  deviceMode: 'detecting',
  canInstallPwa: false,
  isImportDialogOpen: false,
  importPreview: null,
  importMapping: null,
  importResult: null,
  importError: null,
  confirmReimportOpen: false,
  notesDraft: '',
  notesAssetId: null,
  isCertFormOpen: false,
  certDraft: emptyCertDraft,
  certFileName: null,
  certError: null,
  scannerStatus: 'idle',
  scannerError: null,
  manualScanQuery: '',
}

const workflowSlice = createSlice({
  name: 'workflow',
  initialState,
  reducers: {
    setDeviceMode(state, action: PayloadAction<DeviceAccessMode>) {
      state.deviceMode = action.payload
    },
    setCanInstallPwa(state, action: PayloadAction<boolean>) {
      state.canInstallPwa = action.payload
    },
    setImportDialogOpen(state, action: PayloadAction<boolean>) {
      state.isImportDialogOpen = action.payload
      if (!action.payload) {
        state.importPreview = null
        state.importMapping = null
        state.importResult = null
        state.importError = null
        state.confirmReimportOpen = false
      }
    },
    setImportPreview(state, action: PayloadAction<ExcelPreviewData | null>) {
      state.importPreview = action.payload
      state.importMapping = action.payload ? action.payload.mapping : null
      state.importError = null
      state.confirmReimportOpen = false
    },
    updateImportMappingField(
      state,
      action: PayloadAction<{
        field: keyof ExcelColumnMapping
        colIndex: number | null
      }>,
    ) {
      if (!state.importMapping) return
      state.importMapping[action.payload.field] = action.payload.colIndex
    },
    setImportResult(state, action: PayloadAction<ExcelCommitResult | null>) {
      state.importResult = action.payload
      state.importError = null
      state.confirmReimportOpen = false
    },
    setImportError(state, action: PayloadAction<string | null>) {
      state.importError = action.payload
    },
    setConfirmReimportOpen(state, action: PayloadAction<boolean>) {
      state.confirmReimportOpen = action.payload
    },
    startEditingNotes(
      state,
      action: PayloadAction<{ assetId: string; notes: string }>,
    ) {
      state.notesAssetId = action.payload.assetId
      state.notesDraft = action.payload.notes
    },
    setNotesDraft(state, action: PayloadAction<string>) {
      state.notesDraft = action.payload
    },
    cancelEditingNotes(state) {
      state.notesAssetId = null
      state.notesDraft = ''
    },
    setCertFormOpen(state, action: PayloadAction<boolean>) {
      state.isCertFormOpen = action.payload
      if (!action.payload) {
        state.certDraft = { ...emptyCertDraft }
        state.certFileName = null
        state.certError = null
      }
    },
    updateCertDraftField<K extends keyof NewCertificateDraft>(
      state: WorkflowState,
      action: PayloadAction<{ field: K; value: NewCertificateDraft[K] }>,
    ) {
      state.certDraft[action.payload.field] = action.payload.value
      state.certError = null
    },
    setCertFileName(state, action: PayloadAction<string | null>) {
      state.certFileName = action.payload
    },
    setCertError(state, action: PayloadAction<string | null>) {
      state.certError = action.payload
    },
    setScannerState(
      state,
      action: PayloadAction<{
        status: WorkflowState['scannerStatus']
        error?: string | null
      }>,
    ) {
      state.scannerStatus = action.payload.status
      state.scannerError = action.payload.error ?? null
    },
    setManualScanQuery(state, action: PayloadAction<string>) {
      state.manualScanQuery = action.payload
    },
  },
})

export const {
  setDeviceMode,
  setCanInstallPwa,
  setImportDialogOpen,
  setImportPreview,
  updateImportMappingField,
  setImportResult,
  setImportError,
  setConfirmReimportOpen,
  startEditingNotes,
  setNotesDraft,
  cancelEditingNotes,
  setCertFormOpen,
  updateCertDraftField,
  setCertFileName,
  setCertError,
  setScannerState,
  setManualScanQuery,
} = workflowSlice.actions

export const workflowReducer = workflowSlice.reducer
