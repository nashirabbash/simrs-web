import { describe, expect, it } from '@jest/globals'
import dummyAssets from '@/data/inventory-assets.json'
import { parseScannedAssetId } from '@/lib/qr-utils'
import {
  inventoryReducer,
  openQrForAsset,
  resetDraftAfterSave,
  setQrDialogOpen,
  updateDraftField,
} from '@/store/inventory-slice'
import { buildInventoryView } from './inventory.helper'
import type { MedicalAsset } from './inventory.types'

const sampleAssets = dummyAssets as MedicalAsset[]

describe('buildInventoryView', () => {
  it('computes condition counts and duplicate inventory numbers', () => {
    const view = buildInventoryView(sampleAssets, '', 'all', null, 'ascending')

    expect(view.counts.total).toBe(10)
    expect(view.counts.good).toBe(6)
    expect(view.counts.minorDamage).toBe(2)
    expect(view.counts.majorDamage).toBe(2)
    expect(view.counts.certified).toBe(7)
    expect(view.duplicateInventoryNumbers).toEqual(['1.3.2.07.01.021'])
  })

  it('filters by query across serial number and location', () => {
    const bySerial = buildInventoryView(
      sampleAssets,
      'AR21C049812',
      'all',
      null,
      'ascending',
    )
    expect(bySerial.visibleAssets.map((asset) => asset.assetId)).toEqual([
      'AST-0003',
    ])

    const byCondition = buildInventoryView(
      sampleAssets,
      '',
      'RB',
      'assetName',
      'ascending',
    )
    expect(byCondition.visibleAssets.map((asset) => asset.assetName)).toEqual([
      'Nebulizer Compressor',
      'Suction Pump',
    ])
  })
})

describe('parseScannedAssetId', () => {
  it('extracts asset ID from mobile URL, legacy URL, relative path, and raw ID', () => {
    expect(
      parseScannedAssetId('https://junaraba.tech/mobile/assets/AST-0004'),
    ).toBe('AST-0004')
    expect(parseScannedAssetId('https://junaraba.tech/assets/AST-0004')).toBe(
      'AST-0004',
    )
    expect(parseScannedAssetId('/mobile/assets/ast-0009')).toBe('AST-0009')
    expect(parseScannedAssetId('/assets/ast-0009')).toBe('AST-0009')
    expect(parseScannedAssetId('AST-0010')).toBe('AST-0010')
    expect(parseScannedAssetId('https://example.com/other/123')).toBeNull()
  })
})

describe('inventoryReducer', () => {
  it('manages draft fields and QR target modal state', () => {
    let state = inventoryReducer(undefined, { type: 'init' })
    state = inventoryReducer(
      state,
      updateDraftField({ field: 'assetName', value: 'Infusion Pump' }),
    )
    expect(state.draft.assetName).toBe('Infusion Pump')

    state = inventoryReducer(state, openQrForAsset('AST-0001'))
    expect(state.isQrDialogOpen).toBe(true)
    expect(state.qrTargetAssetId).toBe('AST-0001')

    state = inventoryReducer(state, setQrDialogOpen(false))
    expect(state.qrTargetAssetId).toBeNull()

    state = inventoryReducer(state, resetDraftAfterSave())
    expect(state.draft.assetName).toBe('')
  })
})
