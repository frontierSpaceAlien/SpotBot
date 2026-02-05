import modern_l from '@/images/icons/modern/modern_l.png'
import modern_m from '@/images/icons/modern/modern_m.png'
import modern_h from '@/images/icons/modern/modern_h.png'
import auto from '@/images/icons/modern/modern_auto.png'
import key_d from '@/images/icons/modern/key-d.png'
import key_dr from '@/images/icons/modern/key-dr.png'

export type Normals = {
  normal: string | Array<string>
  startup: string
  onHit: string
  onBlock: string
}

export const modernImageCammy: Array<Normals> = [
  {
    normal: modern_l,
    startup: '4',
    onHit: '+5',
    onBlock: '-2',
  },
  {
    normal: [auto, modern_m],
    startup: '6',
    onHit: '+6',
    onBlock: '-1',
  },
  {
    normal: [auto, modern_h],
    startup: '8',
    onHit: '+2',
    onBlock: '-3',
  },
  {
    normal: modern_m,
    startup: '8',
    onHit: '+3',
    onBlock: '-4',
  },
  {
    normal: modern_h,
    startup: '11',
    onHit: '+2',
    onBlock: '-3',
  },
  {
    normal: modern_l,
    startup: '4',
    onHit: '+5',
    onBlock: '-2',
  },
  {
    normal: [key_d, modern_h],
    startup: '10',
    onHit: '+7',
    onBlock: '+1',
  },
  {
    normal: [key_d, modern_l],
    startup: '5',
    onHit: '+3',
    onBlock: '-2',
  },
  {
    normal: [key_d, modern_m],
    startup: '8',
    onHit: '+1',
    onBlock: '-5',
  },
  {
    normal: [key_dr, modern_h],
    startup: '9',
    onHit: 'KD +38',
    onBlock: '-10',
  },
]

export const modernAKI: Array<Normals> = [
  {
    normal: '5L',
    startup: '5',
    onHit: '+4',
    onBlock: '-1',
  },
  {
    normal: 'A[M]',
    startup: '6',
    onHit: '+3',
    onBlock: '-3',
  },
  {
    normal: '5H',
    startup: '12',
    onHit: '+1',
    onBlock: '-4',
  },
  {
    normal: '5M',
    startup: '8',
    onHit: '+6',
    onBlock: '-2',
  },
  {
    normal: 'A[H]',
    startup: '9',
    onHit: '+4',
    onBlock: '-3',
  },
  {
    normal: '2L',
    startup: '4',
    onHit: '+4',
    onBlock: '-1',
  },
  {
    normal: '3H',
    startup: '10',
    onHit: 'KD +27',
    onBlock: '-8',
  },
  {
    normal: 'A[L]',
    startup: '5',
    onHit: '+3',
    onBlock: '-2',
  },
  {
    normal: '2M',
    startup: '7',
    onHit: '+5',
    onBlock: '+1',
  },
  {
    normal: '2H',
    startup: '10',
    onHit: '0',
    onBlock: '-3',
  },
]

export const modernLuke: Array<Normals> = [
  {
    normal: '5L',
    startup: '7',
    onHit: '+2',
    onBlock: '-3',
  },
  {
    normal: '5M',
    startup: '9',
    onHit: '+2',
    onBlock: '-3',
  },
  {
    normal: 'A[H]',
    startup: '10',
    onHit: '+1',
    onBlock: '-6',
  },
  {
    normal: '5H',
    startup: '10',
    onHit: '+2(+8)',
    onBlock: '-5(+1)',
  },
  {
    normal: '2L',
    startup: '4',
    onHit: '+4',
    onBlock: '-2',
  },
  {
    normal: 'A[M]',
    startup: '6',
    onHit: '+5',
    onBlock: '+1',
  },
  {
    normal: '2H',
    startup: '7',
    onHit: '+1',
    onBlock: '-13',
  },
  {
    normal: 'A[L]',
    startup: '5',
    onHit: '0',
    onBlock: '-3',
  },
  {
    normal: '2M',
    startup: '8',
    onHit: '-2',
    onBlock: '-6',
  },
  {
    normal: '3H',
    startup: '10',
    onHit: 'KD +40',
    onBlock: '-9',
  },
]

export const modernJamie: Array<Normals> = [
  {
    normal: '5L',
    startup: '5',
    onHit: '+5',
    onBlock: '0',
  },
  {
    normal: '5L',
    startup: '5',
    onHit: '+2',
    onBlock: '-3',
  },
  {
    normal: '5M',
    startup: '8',
    onHit: '+6',
    onBlock: '+2',
  },
  {
    normal: '5H',
    startup: '5',
    onHit: '+1(+3)',
    onBlock: '-3(-1)',
  },
  {
    normal: '2L~A[2L~L]',
    startup: '5',
    onHit: '+3',
    onBlock: '-1',
  },
  {
    normal: 'A[M]',
    startup: '9',
    onHit: '+2',
    onBlock: '-3',
  },
  {
    normal: 'A[H]',
    startup: '15',
    onHit: '+3',
    onBlock: '-5',
  },
  {
    normal: '2L',
    startup: '4',
    onHit: '+5',
    onBlock: '-1',
  },
  {
    normal: '2H',
    startup: '8',
    onHit: '0',
    onBlock: '-8',
  },
  {
    normal: 'A[L]',
    startup: '5',
    onHit: '+1',
    onBlock: '-3',
  },
  {
    normal: '2M',
    startup: '7',
    onHit: '-1',
    onBlock: '-6',
  },
  {
    normal: '3H',
    startup: '9',
    onHit: 'KD +33',
    onBlock: '-11',
  },
]

export const modernBlanka: Array<Normals> = [
  {
    normal: '5L',
    startup: '5',
    onHit: '+3',
    onBlock: '-3',
  },
  {
    normal: 'A[H]',
    startup: '10',
    onHit: '+3',
    onBlock: '-3',
  },
  {
    normal: 'A[L]',
    startup: '4',
    onHit: '+5',
    onBlock: '-2',
  },
  {
    normal: '5M',
    startup: '8',
    onHit: '+4',
    onBlock: '-2',
  },
  {
    normal: '5H',
    startup: '7',
    onHit: '+6',
    onBlock: '-4',
  },
  {
    normal: '2L~2L or A[L~L]',
    startup: '6',
    onHit: '+5',
    onBlock: '-2',
  },
  {
    normal: '2H',
    startup: '15',
    onHit: '0',
    onBlock: '-5',
  },
  {
    normal: '2L',
    startup: '5',
    onHit: '+3',
    onBlock: '-3',
  },
  {
    normal: '2M',
    startup: '8',
    onHit: '+5',
    onBlock: '-5',
  },
]

export const modernChunli: Array<Normals> = [
  {
    normal: '5L',
    startup: '4',
    onHit: '+5',
    onBlock: '-3',
  },
  {
    normal: '5M',
    startup: '5',
    onHit: '+6',
    onBlock: '+1',
  },
  {
    normal: '5H',
    startup: '13',
    onHit: '+2',
    onBlock: '-3',
  },
  {
    normal: 'A[L]',
    startup: '5',
    onHit: '+2',
    onBlock: '-2',
  },
  {
    normal: '5/2L~2L',
    startup: '4',
    onHit: '+4',
    onBlock: '-2',
  },
  {
    normal: 'A[M]',
    startup: '6',
    onHit: '+4',
    onBlock: '-2',
  },
  {
    normal: '2H or A[H]',
    startup: '11',
    onHit: '+1',
    onBlock: '-3',
  },
  {
    normal: '2L',
    startup: '4',
    onHit: '0',
    onBlock: '-2',
  },
  {
    normal: '2M',
    startup: '7',
    onHit: '-2',
    onBlock: '-6',
  },
  {
    normal: '3H',
    startup: '9',
    onHit: 'KD +40',
    onBlock: '-9',
  },
]

export const modernCViper: Array<Normals> = [
  {
    normal: '5L',
    startup: '4',
    onHit: '+4',
    onBlock: '-2',
  },
  {
    normal: '5H',
    startup: '12',
    onHit: '+3',
    onBlock: '+3',
  },
  {
    normal: 'A[L]',
    startup: '5',
    onHit: '+3',
    onBlock: '-2',
  },
  {
    normal: '5M',
    startup: '8',
    onHit: '+4',
    onBlock: '-3',
  },
  {
    normal: '5/2L~2L',
    startup: '4',
    onHit: '+5',
    onBlock: '-1',
  },
  {
    normal: 'A[M]',
    startup: '6',
    onHit: '+5',
    onBlock: '-2',
  },
  {
    normal: '2H or A[H]',
    startup: '9',
    onHit: '+2',
    onBlock: '-5',
  },
  {
    normal: '2L',
    startup: '5',
    onHit: '+4',
    onBlock: '-1',
  },
  {
    normal: '2M',
    startup: '8',
    onHit: '+5',
    onBlock: '-1',
  },
  {
    normal: '3H',
    startup: '10',
    onHit: 'KD +34',
    onBlock: '-11',
  },
]

export const modernDeeJay: Array<Normals> = [
  {
    normal: '5L',
    startup: '4',
    onHit: '+4',
    onBlock: '-1',
  },
  {
    normal: '5M',
    startup: '7',
    onHit: '+5',
    onBlock: '-2',
  },
  {
    normal: 'A[L]',
    startup: '5',
    onHit: '+2',
    onBlock: '-2',
  },
  {
    normal: '5H',
    startup: '12',
    onHit: '+1',
    onBlock: '-5',
  },
  {
    normal: '5/2L~2L',
    startup: '5',
    onHit: '+4',
    onBlock: '-1',
  },
  {
    normal: 'A[M]',
    startup: '6',
    onHit: '+4',
    onBlock: '-1',
  },
  {
    normal: '2H',
    startup: '8',
    onHit: '+6',
    onBlock: '-2',
  },
  {
    normal: '2L',
    startup: '5',
    onHit: '+2',
    onBlock: '-2',
  },
  {
    normal: '2M',
    startup: '8',
    onHit: 'KD +29',
    onBlock: '-6',
  },
  {
    normal: '3H',
    startup: '14',
    onHit: 'HKD +33(+42)',
    onBlock: '-11(-2)',
  },
]

export const modernDhalsim: Array<Normals> = [
  {
    normal: '5L',
    startup: '4',
    onHit: '+4',
    onBlock: '-1',
  },
  {
    normal: '5M',
    startup: '14',
    onHit: '0',
    onBlock: '-5',
  },
  {
    normal: '5H',
    startup: '16',
    onHit: '-6',
    onBlock: '-11',
  },
  {
    normal: 'A[H]',
    startup: '17',
    onHit: '+3',
    onBlock: '-6',
  },
  {
    normal: '5/1L~2L',
    startup: '5',
    onHit: '+4',
    onBlock: '-1',
  },
  {
    normal: 'A[L]',
    startup: '12',
    onHit: '0',
    onBlock: '-4',
  },
  {
    normal: '2H',
    startup: '19',
    onHit: '+3',
    onBlock: '-8',
  },
  {
    normal: '2L',
    startup: '4',
    onHit: '-5(+1)',
    onBlock: '-10(-4)',
  },
  {
    normal: '2M',
    startup: '10',
    onHit: '-3(+9)',
    onBlock: '-10(+2)',
  },
  {
    normal: '3H',
    startup: '12',
    onHit: 'HKD +22(+37)',
    onBlock: '-16(-1)',
  },
]

export const modernEhonda: Array<Normals> = [
  {
    normal: '5L',
    startup: '5',
    onHit: '+4',
    onBlock: '-1',
  },
  {
    normal: '5M',
    startup: '10',
    onHit: '+6',
    onBlock: '+1',
  },
  {
    normal: '5H',
    startup: '8(9)',
    onHit: '+1(+4)',
    onBlock: '-6(-3)',
  },
  {
    normal: 'A[H]',
    startup: '8',
    onHit: '-1',
    onBlock: '-5(-11)',
  },
  {
    normal: '2L',
    startup: '4',
    onHit: '+4',
    onBlock: '-1',
  },
  {
    normal: 'A[M]',
    startup: '8',
    onHit: '+3',
    onBlock: '-3',
  },
  {
    normal: '2H',
    startup: '11',
    onHit: '+3(+5)',
    onBlock: '-3(-1)',
  },
  {
    normal: 'A[L]',
    startup: '5',
    onHit: '+3',
    onBlock: '-3',
  },
  {
    normal: '2M',
    startup: '9',
    onHit: '+6',
    onBlock: '-2',
  },
  {
    normal: '3H',
    startup: '11',
    onHit: 'KD +30(+39)',
    onBlock: '-10(-1)',
  },
]

export const modernGuile: Array<Normals> = [
  {
    normal: '5L',
    startup: '5',
    onHit: '+4',
    onBlock: '-2',
  },
  {
    normal: 'A[H]',
    startup: '7',
    onHit: '+6',
    onBlock: '0',
  },
  {
    normal: '5M',
    startup: '7',
    onHit: '+1',
    onBlock: '-4',
  },
  {
    normal: '5H',
    startup: '13',
    onHit: '+4',
    onBlock: '-4',
  },
  {
    normal: '2L',
    startup: '4',
    onHit: '+5',
    onBlock: '-2',
  },
  {
    normal: 'A[M]',
    startup: '6',
    onHit: '+4',
    onBlock: '-2',
  },
  {
    normal: '2H',
    startup: '9',
    onHit: '0',
    onBlock: '-9',
  },
  {
    normal: 'A[L]',
    startup: '5',
    onHit: '+1',
    onBlock: '-3',
  },
  {
    normal: '2M',
    startup: '8',
    onHit: '+4',
    onBlock: '-5',
  },
  {
    normal: '3H',
    startup: '9',
    onHit: 'KD +34',
    onBlock: '-12',
  },
]

export const modernKen: Array<Normals> = [
  {
    normal: '5L',
    startup: '4',
    onHit: '+4',
    onBlock: '-1',
  },
  {
    normal: 'A[M]',
    startup: '5',
    onHit: '+4',
    onBlock: '-2',
  },
  {
    normal: 'A[H]',
    startup: '10',
    onHit: '+3',
    onBlock: '-2',
  },
  {
    normal: 'A[L]',
    startup: '5',
    onHit: '0',
    onBlock: '-2',
  },
  {
    normal: '5M',
    startup: '8',
    onHit: '+3',
    onBlock: '-5',
  },
  {
    normal: '5H',
    startup: '12',
    onHit: '+1',
    onBlock: '-5',
  },
  {
    normal: '2L~2L',
    startup: '4',
    onHit: '+5',
    onBlock: '-1',
  },
  {
    normal: '2H',
    startup: '8',
    onHit: '+3',
    onBlock: '-10',
  },
  {
    normal: '2L',
    startup: '5',
    onHit: '+1',
    onBlock: '-3',
  },
  {
    normal: '2M',
    startup: '7',
    onHit: '-2',
    onBlock: '-6',
  },
  {
    normal: '3H',
    startup: '8',
    onHit: 'KD +40',
    onBlock: '-10',
  },
]

export const modernMbison: Array<Normals> = [
  {
    normal: '5L',
    startup: '5',
    onHit: '+4',
    onBlock: '-3',
  },
  {
    normal: 'A[H]',
    startup: '8',
    onHit: '+6',
    onBlock: '0',
  },
  {
    normal: '5H',
    startup: '19',
    onHit: '+4(+6)',
    onBlock: '-1(+3)',
  },
  {
    normal: '5M',
    startup: '10',
    onHit: '+2',
    onBlock: '-3',
  },
  {
    normal: '2L',
    startup: '4',
    onHit: '+4',
    onBlock: '-2',
  },
  {
    normal: 'A[M]',
    startup: '6',
    onHit: '+5',
    onBlock: '-1',
  },
  {
    normal: '2H',
    startup: '10',
    onHit: '0',
    onBlock: '-9',
  },
  {
    normal: 'A[L]',
    startup: '5',
    onHit: '+4',
    onBlock: '-2',
  },
  {
    normal: '2M',
    startup: '8',
    onHit: '+2',
    onBlock: '-6',
  },
  {
    normal: '3H',
    startup: '11',
    onHit: 'KD +29',
    onBlock: '-12',
  },
]

export const modernAkuma: Array<Normals> = [
  {
    normal: '5L',
    startup: '4',
    onHit: '+4',
    onBlock: '-1',
  },
  {
    normal: 'A[M]',
    startup: '6',
    onHit: '+4',
    onBlock: '+1',
  },
  {
    normal: '5H',
    startup: '9',
    onHit: '+3',
    onBlock: '-3',
  },
  {
    normal: 'A[L]',
    startup: '5',
    onHit: '+2',
    onBlock: '-4',
  },
  {
    normal: '5M',
    startup: '7',
    onHit: '+3',
    onBlock: '-3',
  },
  {
    normal: 'A[H]',
    startup: '13(24)',
    onHit: '+7',
    onBlock: '+3(-13)',
  },
  {
    normal: '5/2L~2L',
    startup: '4',
    onHit: '+5',
    onBlock: '-1',
  },
  {
    normal: '2H',
    startup: '8',
    onHit: '0',
    onBlock: '-8',
  },
  {
    normal: '2L',
    startup: '5',
    onHit: '+3',
    onBlock: '-3',
  },
  {
    normal: '2M',
    startup: '8',
    onHit: '+1',
    onBlock: '-6',
  },
  {
    normal: '3H',
    startup: '9',
    onHit: '+40(+37)',
    onBlock: '-12',
  },
]

export const modernRyu: Array<Normals> = [
  {
    normal: '5L',
    startup: '4',
    onHit: '+4',
    onBlock: '-1',
  },
  {
    normal: '5M',
    startup: '6',
    onHit: '+7',
    onBlock: '-1',
  },
  {
    normal: '5H',
    startup: '10',
    onHit: '+4',
    onBlock: '-2',
  },
  {
    normal: 'A[L]',
    startup: '5',
    onHit: '+2',
    onBlock: '-4',
  },
  {
    normal: '5/2L~2L',
    startup: '4',
    onHit: '+4',
    onBlock: '-1',
  },
  {
    normal: 'A[M]',
    startup: '6',
    onHit: '+5',
    onBlock: '0',
  },
  {
    normal: '2H',
    startup: '9',
    onHit: '+1',
    onBlock: '-7',
  },
  {
    normal: '2L',
    startup: '5',
    onHit: '+3',
    onBlock: '-1',
  },
  {
    normal: '2M',
    startup: '8',
    onHit: '+1',
    onBlock: '-6',
  },
  {
    normal: '3H',
    startup: '9',
    onHit: 'KD +40',
    onBlock: '-12',
  },
]

export const modernLily: Array<Normals> = [
  {
    normal: '5/2L~5L',
    startup: '5',
    onHit: '+6',
    onBlock: '-1',
  },
  {
    normal: '5M',
    startup: '9',
    onHit: '+1',
    onBlock: '-4',
  },
  {
    normal: '5H',
    startup: '11',
    onHit: '0',
    onBlock: '-5',
  },
  {
    normal: '5L',
    startup: '4',
    onHit: '+5',
    onBlock: '-1',
  },
  {
    normal: '2L',
    startup: '6',
    onHit: '+6',
    onBlock: '-1',
  },
  {
    normal: '2M',
    startup: '8',
    onHit: '+1',
    onBlock: '-3',
  },
  {
    normal: '2H or A[H]',
    startup: '10',
    onHit: '0',
    onBlock: '-2',
  },
  {
    normal: 'A[L]',
    startup: '5',
    onHit: '+2',
    onBlock: '-2',
  },
  {
    normal: 'A[M]',
    startup: '9',
    onHit: '+1',
    onBlock: '-5',
  },
  {
    normal: '3H',
    startup: '11',
    onHit: 'KD +32',
    onBlock: '-12',
  },
]

export const modernManon: Array<Normals> = [
  {
    normal: '5L',
    startup: '4',
    onHit: '+4',
    onBlock: '-1',
  },
  {
    normal: '5M',
    startup: '7',
    onHit: '+2',
    onBlock: '-2',
  },
  {
    normal: '5H',
    startup: '10',
    onHit: '0',
    onBlock: '-3',
  },
  {
    normal: 'A[L]',
    startup: '5',
    onHit: '+2',
    onBlock: '-2',
  },
  {
    normal: 'A[M]',
    startup: '10',
    onHit: '-2',
    onBlock: '-5',
  },
  {
    normal: '5/2L~2L',
    startup: '4',
    onHit: '+3',
    onBlock: '-2',
  },
  {
    normal: '2H',
    startup: '10',
    onHit: '-2',
    onBlock: '-8',
  },
  {
    normal: '2L',
    startup: '5',
    onHit: '-1',
    onBlock: '-3',
  },
  {
    normal: '2M',
    startup: '8',
    onHit: '+3',
    onBlock: '-2',
  },
  {
    normal: '3H',
    startup: '11',
    onHit: 'KD +29',
    onBlock: '-12',
  },
]

export const modernJuri: Array<Normals> = [
  {
    normal: '2L~5L or A[L]~5L',
    startup: '4',
    onHit: '+5',
    onBlock: '-2',
  },
  {
    normal: '2L~5L or A[L]~5L (FSE Chain)',
    startup: '4',
    onHit: '+5',
    onBlock: '-2',
  },
  {
    normal: '5M',
    startup: '6',
    onHit: '+7',
    onBlock: '-2',
  },
  {
    normal: '5M (FSE Chain)',
    startup: '6',
    onHit: '+7',
    onBlock: '-2',
  },
  {
    normal: 'A[H]',
    startup: '10',
    onHit: '-1',
    onBlock: '-5',
  },
  {
    normal: 'A[H] (FSE Chain)',
    startup: '10',
    onHit: 'KD +29',
    onBlock: '-5',
  },
  {
    normal: '5L',
    startup: '5',
    onHit: '+2',
    onBlock: '-3',
  },
  {
    normal: '5L (FSE Chain)',
    startup: '5',
    onHit: '+2',
    onBlock: '-3',
  },
  {
    normal: '5H',
    startup: '17',
    onHit: '+2(+5)',
    onBlock: '-3(0)',
  },
  {
    normal: '5H (FSE Chain)',
    startup: '17',
    onHit: 'KD +34',
    onBlock: '-3',
  },
  {
    normal: '2L',
    startup: '4',
    onHit: '+4',
    onBlock: '-1',
  },
  {
    normal: '2L (FSE Chain)',
    startup: '4',
    onHit: '+4',
    onBlock: '-1',
  },
  {
    normal: 'A[M]',
    startup: '6',
    onHit: '+5',
    onBlock: '-2',
  },
  {
    normal: 'A[M] (FSE Chain)',
    startup: '6',
    onHit: '+5',
    onBlock: '-2',
  },
  {
    normal: '2H',
    startup: '8',
    onHit: '+3',
    onBlock: '-11',
  },
  {
    normal: '2H (FSE Chain)',
    startup: '8',
    onHit: 'KD +34',
    onBlock: '-11',
  },
  {
    normal: 'A[L]',
    startup: '5',
    onHit: '+3',
    onBlock: '-1',
  },
  {
    normal: 'A[L] (FSE Chain)',
    startup: '5',
    onHit: '+3',
    onBlock: '-1',
  },
  {
    normal: '2M',
    startup: '8',
    onHit: '+1',
    onBlock: '-6',
  },
  {
    normal: '2M (FSE Chain)',
    startup: '8',
    onHit: '+1',
    onBlock: '-6',
  },
  {
    normal: '3H',
    startup: '10',
    onHit: 'KD +38',
    onBlock: '-11',
  },
  {
    normal: '3H (FSE Chain)',
    startup: '10',
    onHit: 'KD +38',
    onBlock: '-11',
  },
]

export const modernJp: Array<Normals> = [
  {
    normal: '5L',
    startup: '6',
    onHit: '+4',
    onBlock: '-2',
  },
  {
    normal: '5M',
    startup: '12',
    onHit: '+1',
    onBlock: '-6',
  },
  {
    normal: 'A[H]',
    startup: '12',
    onHit: '+3',
    onBlock: '-3',
  },
  {
    normal: 'A[M]',
    startup: '8',
    onHit: '+3',
    onBlock: '-3',
  },
  {
    normal: '5H',
    startup: '12',
    onHit: '+7',
    onBlock: '+2',
  },
  {
    normal: '2L',
    startup: '4',
    onHit: '+4',
    onBlock: '-1',
  },
  {
    normal: '2H',
    startup: '9',
    onHit: '+1',
    onBlock: '-6',
  },
  {
    normal: 'A[L]',
    startup: '6',
    onHit: '+2',
    onBlock: '-2',
  },
  {
    normal: '2M',
    startup: '3',
    onHit: '+3',
    onBlock: '-3',
  },
]

export const modernMarisa: Array<Normals> = [
  {
    normal: '5L',
    startup: '6',
    onHit: '0',
    onBlock: '-2',
  },
  {
    normal: 'A[M]',
    startup: '7',
    onHit: '+2',
    onBlock: '-6',
  },
  {
    normal: '5H',
    startup: '12',
    onHit: '+3',
    onBlock: '-3',
  },
  {
    normal: '5[H]',
    startup: '23(5)',
    onHit: '+7',
    onBlock: '+4',
  },
  {
    normal: '5M',
    startup: '11',
    onHit: '+4',
    onBlock: '-2',
  },
  {
    normal: '2L',
    startup: '4',
    onHit: '+4',
    onBlock: '-1',
  },
  {
    normal: '2M',
    startup: '8',
    onHit: '+3',
    onBlock: '-2',
  },
  {
    normal: '2H',
    startup: '9',
    onHit: 'KD +35',
    onBlock: '-6',
  },
  {
    normal: '2[H]',
    startup: '21(4)',
    onHit: 'KD +52',
    onBlock: '-3',
  },
  {
    normal: 'A[L]',
    startup: '5',
    onHit: '+2',
    onBlock: '-3',
  },
  {
    normal: '3H',
    startup: '11',
    onHit: 'KD +29',
    onBlock: '-11',
  },
  {
    normal: '3[H]',
    startup: '20(4)',
    onHit: 'KD +35',
    onBlock: '-4',
  },
]

export const modernRashid: Array<Normals> = [
  {
    normal: '5L',
    startup: '4',
    onHit: '+4',
    onBlock: '-1',
  },
  {
    normal: 'A[M]',
    startup: '6',
    onHit: '+5',
    onBlock: '+1',
  },
  {
    normal: 'A[H]',
    startup: '9',
    onHit: '+1',
    onBlock: '-4',
  },
  {
    normal: 'A[L~L]',
    startup: '4',
    onHit: '+3',
    onBlock: '-1',
  },
  {
    normal: '5M',
    startup: '8',
    onHit: '+6',
    onBlock: '-3',
  },
  {
    normal: '5H',
    startup: '13',
    onHit: '-1',
    onBlock: '-5',
  },
  {
    normal: 'A[L]',
    startup: '5',
    onHit: '+5',
    onBlock: '-1',
  },
  {
    normal: '2H',
    startup: '12',
    onHit: '+5',
    onBlock: '-6',
  },
  {
    normal: '2L',
    startup: '5',
    onHit: '+3',
    onBlock: '-1',
  },
  {
    normal: '2M',
    startup: '7',
    onHit: '-1',
    onBlock: '-5',
  },
  {
    normal: '3H',
    startup: '9',
    onHit: 'KD +31',
    onBlock: '-11',
  },
]

export const modernGief: Array<Normals> = [
  {
    normal: '2L~5L',
    startup: '7(4)',
    onHit: '+4',
    onBlock: '+2',
  },
  {
    normal: '5M',
    startup: '9',
    onHit: '+2',
    onBlock: '-2',
  },
  {
    normal: '5H',
    startup: '(6~22)+10',
    onHit: '+3',
    onBlock: '-3',
  },
  {
    normal: '5[H]',
    startup: '32',
    onHit: 'KD +40',
    onBlock: '+3',
  },
  {
    normal: '5L',
    startup: '7',
    onHit: '+2',
    onBlock: '-4',
  },
  {
    normal: '2L',
    startup: '6(3)',
    onHit: '+6',
    onBlock: '+1',
  },
  {
    normal: '2M or A[M]',
    startup: '8',
    onHit: '+3',
    onBlock: '-1',
  },
  {
    normal: '2H',
    startup: '11',
    onHit: 'KD +20',
    onBlock: '-20',
  },
  {
    normal: 'A[L]',
    startup: '4(3)',
    onHit: '0',
    onBlock: '-3',
  },
  {
    normal: '3H',
    startup: '12',
    onHit: 'KD +36',
    onBlock: '-13',
  },
]

export const modernSagat: Array<Normals> = [
  {
    normal: '2L/A[L]~5L',
    startup: '5',
    onHit: '+4',
    onBlock: '-3',
  },
  {
    normal: '5H',
    startup: '15',
    onHit: '0',
    onBlock: '-5',
  },
  {
    normal: '5L',
    startup: '7',
    onHit: '-1',
    onBlock: '-4',
  },
  {
    normal: '5M',
    startup: '11',
    onHit: '+3',
    onBlock: '-3',
  },
  {
    normal: 'A[H]',
    startup: '10(12)',
    onHit: '+1',
    onBlock: '-5(-7)',
  },
  {
    normal: '2L',
    startup: '4',
    onHit: '+5',
    onBlock: '-1',
  },
  {
    normal: 'A[M]',
    startup: '7',
    onHit: '+4',
    onBlock: '-1',
  },
  {
    normal: '2H',
    startup: '11',
    onHit: '+1',
    onBlock: '-5',
  },
  {
    normal: 'A[L]',
    startup: '5',
    onHit: '+1',
    onBlock: '-3',
  },
  {
    normal: '2M',
    startup: '9',
    onHit: '+4',
    onBlock: '-2',
  },
  {
    normal: '3H',
    startup: '11',
    onHit: 'KD +29',
    onBlock: '-12',
  },
]

export const modernMai: Array<Normals> = [
  {
    normal: 'A[L~L]',
    startup: '4',
    onHit: '+5',
    onBlock: '-2',
  },
  {
    normal: '5H',
    startup: '9',
    onHit: '+1(+3)',
    onBlock: '-3(-1)',
  },
  {
    normal: '5L',
    startup: '4',
    onHit: '+1',
    onBlock: '-1',
  },
  {
    normal: '5M',
    startup: '9',
    onHit: '+5',
    onBlock: '-4',
  },
  {
    normal: '5H',
    startup: '14',
    onHit: '+3',
    onBlock: '-3',
  },
  {
    normal: '2L',
    startup: '4',
    onHit: '+4',
    onBlock: '-1',
  },
  {
    normal: 'A[M]',
    startup: '6',
    onHit: '+5',
    onBlock: '-3',
  },
  {
    normal: '2H',
    startup: '10',
    onHit: '+4',
    onBlock: '-3',
  },
  {
    normal: 'A[L]',
    startup: '5',
    onHit: '+2',
    onBlock: '-2',
  },
  {
    normal: '2M',
    startup: '7',
    onHit: '-2',
    onBlock: '-6',
  },
  {
    normal: '3H',
    startup: '9',
    onHit: 'KD +38',
    onBlock: '-11',
  },
]

export const modernTerry: Array<Normals> = [
  {
    normal: '5L',
    startup: '4',
    onHit: '+4',
    onBlock: '-1',
  },
  {
    normal: '5M',
    startup: '7',
    onHit: '+2',
    onBlock: '-3',
  },
  {
    normal: 'A[H]',
    startup: '9',
    onHit: '+2',
    onBlock: '+1',
  },
  {
    normal: '5H',
    startup: '12',
    onHit: '+1',
    onBlock: '-4',
  },
  {
    normal: '2L',
    startup: '4',
    onHit: '+4',
    onBlock: '-1',
  },
  {
    normal: 'A[M]',
    startup: '6',
    onHit: '+5',
    onBlock: '-1',
  },
  {
    normal: '2H',
    startup: '8',
    onHit: '+1',
    onBlock: '-4',
  },
  {
    normal: 'A[L]',
    startup: '5',
    onHit: '+3',
    onBlock: '-2',
  },
  {
    normal: '2M',
    startup: '8',
    onHit: '-2',
    onBlock: '-6',
  },
  {
    normal: '3H',
    startup: '10',
    onHit: 'KD +40',
    onBlock: '-11',
  },
]

export const modernKimberly: Array<Normals> = [
  {
    normal: '5L',
    startup: '5',
    onHit: '+5',
    onBlock: '-2',
  },
  {
    normal: '5M',
    startup: '6',
    onHit: '+3',
    onBlock: '-2',
  },
  {
    normal: '5H',
    startup: '9',
    onHit: '+3',
    onBlock: '-4',
  },
  {
    normal: 'A[M]',
    startup: '8',
    onHit: '+1',
    onBlock: '-4',
  },
  {
    normal: 'A[H]',
    startup: '12',
    onHit: '+7',
    onBlock: '+2',
  },
  {
    normal: '2L',
    startup: '4',
    onHit: '+4',
    onBlock: '-1',
  },
  {
    normal: '2H',
    startup: '8',
    onHit: '+3',
    onBlock: '-2',
  },
  {
    normal: 'A[L]',
    startup: '5',
    onHit: '+4',
    onBlock: '-2',
  },
  {
    normal: '2M',
    startup: '7',
    onHit: '+5',
    onBlock: '+1',
  },
  {
    normal: '3H',
    startup: '8',
    onHit: 'KD +38',
    onBlock: '-10',
  },
]

export const modernEd: Array<Normals> = [
  {
    normal: 'A[L]',
    startup: '4',
    onHit: '+4',
    onBlock: '-1',
  },
  {
    normal: 'A[M]',
    startup: '7',
    onHit: '+6',
    onBlock: '-1',
  },
  {
    normal: 'A[H]',
    startup: '10',
    onHit: '+5',
    onBlock: '-2',
  },
  {
    normal: '5L',
    startup: '6',
    onHit: '+3',
    onBlock: '-3',
  },
  {
    normal: '5M',
    startup: '10',
    onHit: '0',
    onBlock: '-5',
  },
  {
    normal: '5H',
    startup: '10',
    onHit: '+8',
    onBlock: '-4',
  },
  {
    normal: '2L',
    startup: '4',
    onHit: '+3',
    onBlock: '-3',
  },
  {
    normal: '2M',
    startup: '8',
    onHit: '+2',
    onBlock: '-6',
  },
  {
    normal: '3H',
    startup: '10',
    onHit: 'KD +30',
    onBlock: '-12',
  },
  {
    normal: '2H',
    startup: '12',
    onHit: '+1',
    onBlock: '-4',
  },
]

export const modernElena: Array<Normals> = [
  {
    normal: '5M',
    startup: '8',
    onHit: '+3(+5)',
    onBlock: '-3(-1)',
  },
  {
    normal: '5H',
    startup: '12',
    onHit: '+2',
    onBlock: '-2',
  },
  {
    normal: '5L',
    startup: '5',
    onHit: '+2',
    onBlock: '-4',
  },
  {
    normal: 'A[H]',
    startup: '6',
    onHit: '+5',
    onBlock: '+1',
  },
  {
    normal: '2L',
    startup: '4',
    onHit: '+5',
    onBlock: '-1',
  },
  {
    normal: 'A[M]',
    startup: '8',
    onHit: '+1',
    onBlock: '-4',
  },
  {
    normal: '2H',
    startup: '9',
    onHit: '+6',
    onBlock: '-7',
  },
  {
    normal: 'A[L]',
    startup: '5',
    onHit: '+3',
    onBlock: '-1',
  },
  {
    normal: '2M',
    startup: '9',
    onHit: '+4',
    onBlock: '-4',
  },
  {
    normal: '3H',
    startup: '11',
    onHit: 'KD +31',
    onBlock: '-12',
  },
]
