import { describe, expect, it } from '@jest/globals'
import dummyAssets from '@/data/inventory-assets.json'
import {
  archiveAsset,
  inventoryReducer,
  submitNewAsset,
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

describe('inventoryReducer', () => {
  it('validates required location and adds a new unit with unique assetId', () => {
    let state = inventoryReducer(undefined, { type: 'init' })
    state = inventoryReducer(
      state,
      updateDraftField({ field: 'assetName', value: 'Infusion Pump' }),
    )
    state = inventoryReducer(state, submitNewAsset())
    expect(state.draftError).toContain('Tempat')

    state = inventoryReducer(
      state,
      updateDraftField({ field: 'location', value: 'ICU' }),
    )
    state = inventoryReducer(state, submitNewAsset())
    expect(state.draftError).toBeNull()
    expect(state.assets[0]?.assetId).toBe('AST-0011')
    expect(state.assets[0]?.assetName).toBe('Infusion Pump')

    state = inventoryReducer(state, archiveAsset('AST-0011'))
    const view = buildInventoryView(state.assets, '', 'all', null, 'ascending')
    expect(view.counts.total).toBe(10)
  })
})
