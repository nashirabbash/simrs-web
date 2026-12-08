import type { AssetCondition } from './inventory.types'

export const HOSPITAL_LOCATIONS = [
  'IGD',
  'ICU',
  'Poli Jiwa 1',
  'Poli Jiwa 2',
  'Poli Gigi',
  'Ruang Rawat Inap Gelatik',
  'Ruang Rawat Inap Kenari',
  'Ruang Elektrokonvulsi (ECT)',
  'Laboratorium Klinik',
  'Gudang IPSRS',
] as const

export const CONDITION_OPTIONS: AssetCondition[] = ['B', 'RR', 'RB']

export const CONDITION_META: Record<
  AssetCondition,
  {
    code: AssetCondition
    label: string
    shortLabel: string
    sortRank: number
  }
> = {
  B: {
    code: 'B',
    label: 'Baik',
    shortLabel: 'Baik (B)',
    sortRank: 1,
  },
  RR: {
    code: 'RR',
    label: 'Rusak Ringan',
    shortLabel: 'Rusak Ringan (RR)',
    sortRank: 2,
  },
  RB: {
    code: 'RB',
    label: 'Rusak Berat',
    shortLabel: 'Rusak Berat (RB)',
    sortRank: 3,
  },
}
