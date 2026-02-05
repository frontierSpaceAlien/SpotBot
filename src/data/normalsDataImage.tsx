import icon_kick_h from '@/images/icons/icon_kick_h.png'
import icon_kick_l from '@/images/icons/icon_kick_l.png'
import icon_kick_m from '@/images/icons/icon_kick_m.png'
import icon_punch_h from '@/images/icons/icon_punch_h.png'
import icon_punch_l from '@/images/icons/icon_punch_l.png'
import icon_punch_m from '@/images/icons/icon_punch_m.png'
import key_d from '@/images/icons/key-d.png'

export type Normals = {
  normal: string | Array<string>
  startup: string
  onHit: string
  onBlock: string
}

export const normalsImageCammy: Array<Normals> = [
  {
    normal: icon_punch_l,
    startup: '4',
    onHit: '+5',
    onBlock: '-2',
  },
  {
    normal: icon_punch_m,
    startup: '6',
    onHit: '+6',
    onBlock: '-1',
  },
  {
    normal: icon_punch_h,
    startup: '8',
    onHit: '+2',
    onBlock: '-3',
  },
  {
    normal: icon_kick_l,
    startup: '5',
    onHit: '+2',
    onBlock: '-3',
  },
  {
    normal: icon_kick_m,
    startup: '8',
    onHit: '+3',
    onBlock: '-4',
  },
  {
    normal: icon_kick_h,
    startup: '11',
    onHit: '+2',
    onBlock: '-3',
  },
  {
    normal: [key_d, icon_punch_l],
    startup: '4',
    onHit: '+5',
    onBlock: '-2',
  },
  {
    normal: [key_d, icon_punch_m],
    startup: '7',
    onHit: '+5',
    onBlock: '-2',
  },
  {
    normal: [key_d, icon_punch_h],
    startup: '10',
    onHit: '+7',
    onBlock: '+1',
  },
  {
    normal: [key_d, icon_kick_l],
    startup: '5',
    onHit: '+3',
    onBlock: '-2',
  },
  {
    normal: [key_d, icon_kick_m],
    startup: '8',
    onHit: '+1',
    onBlock: '-5',
  },
  {
    normal: [key_d, icon_kick_h],
    startup: '9',
    onHit: 'KD +38',
    onBlock: '-10',
  },
]

export const normalsAKI: Array<Normals> = [
  {
    normal: '5LP',
    startup: '5',
    onHit: '+4',
    onBlock: '-1',
  },
  {
    normal: '5MP',
    startup: '6',
    onHit: '+3',
    onBlock: '-3',
  },
  {
    normal: '5HP',
    startup: '12',
    onHit: '+1',
    onBlock: '-4',
  },
  {
    normal: '5LK',
    startup: '4',
    onHit: '+3',
    onBlock: '-3',
  },
  {
    normal: '5MK',
    startup: '8',
    onHit: '+6',
    onBlock: '-2',
  },
  {
    normal: '5HK',
    startup: '9',
    onHit: '+4',
    onBlock: '-3',
  },
  {
    normal: '2LP',
    startup: '4',
    onHit: '+4',
    onBlock: '-1',
  },
  {
    normal: '2MP',
    startup: '7',
    onHit: '+1',
    onBlock: '-3',
  },
  {
    normal: '2HP',
    startup: '10',
    onHit: 'KD +27',
    onBlock: '-8',
  },
  {
    normal: '2LK',
    startup: '5',
    onHit: '+3',
    onBlock: '-2',
  },
  {
    normal: '2MK',
    startup: '7',
    onHit: '+5',
    onBlock: '+1',
  },
  {
    normal: '2HK',
    startup: '10',
    onHit: '0',
    onBlock: '-3',
  },
]

export const normalsLuke: Array<Normals> = [
  {
    normal: '5LP',
    startup: '7',
    onHit: '+2',
    onBlock: '-3',
  },
  {
    normal: '5MP',
    startup: '9',
    onHit: '+2',
    onBlock: '-3',
  },
  {
    normal: '5HP',
    startup: '10',
    onHit: '+1',
    onBlock: '-6',
  },
  {
    normal: '5LK',
    startup: '5',
    onHit: '+3',
    onBlock: '-2',
  },
  {
    normal: '5MK',
    startup: '8',
    onHit: '+1',
    onBlock: '-3',
  },
  {
    normal: '5HK',
    startup: '10',
    onHit: '+2(+8)',
    onBlock: '-5(+1)',
  },
  {
    normal: '2LP',
    startup: '4',
    onHit: '+4',
    onBlock: '-2',
  },
  {
    normal: '2MP',
    startup: '6',
    onHit: '+5',
    onBlock: '+1',
  },
  {
    normal: '2HP',
    startup: '7',
    onHit: '+1',
    onBlock: '-13',
  },
  {
    normal: '2LK',
    startup: '5',
    onHit: '0',
    onBlock: '-3',
  },
  {
    normal: '2MK',
    startup: '8',
    onHit: '-2',
    onBlock: '-6',
  },
  {
    normal: '2HK',
    startup: '10',
    onHit: 'KD +40',
    onBlock: '-9',
  },
]

export const normalsJamie: Array<Normals> = [
  {
    normal: '5LP',
    startup: '5',
    onHit: '+5',
    onBlock: '0',
  },
  {
    normal: '5LP',
    startup: '5',
    onHit: '+2',
    onBlock: '-3',
  },
  {
    normal: '5MP',
    startup: '8',
    onHit: '+6',
    onBlock: '+2',
  },
  {
    normal: '5HP',
    startup: '5',
    onHit: '+1(+3)',
    onBlock: '-3(-1)',
  },
  {
    normal: '5LK',
    startup: '5',
    onHit: '+3',
    onBlock: '-1',
  },
  {
    normal: '5MK',
    startup: '9',
    onHit: '+2',
    onBlock: '-3',
  },
  {
    normal: '5HK',
    startup: '15',
    onHit: '+3',
    onBlock: '-5',
  },
  {
    normal: '2LP',
    startup: '4',
    onHit: '+5',
    onBlock: '-1',
  },
  {
    normal: '2MP',
    startup: '6',
    onHit: '+5',
    onBlock: '-1',
  },
  {
    normal: '2HP',
    startup: '8',
    onHit: '0',
    onBlock: '-8',
  },
  {
    normal: '2LK',
    startup: '5',
    onHit: '+1',
    onBlock: '-3',
  },
  {
    normal: '2MK',
    startup: '7',
    onHit: '-1',
    onBlock: '-6',
  },
  {
    normal: '2HK',
    startup: '9',
    onHit: 'KD +33',
    onBlock: '-11',
  },
]

export const normalsBlanka: Array<Normals> = [
  {
    normal: '5LP',
    startup: '5',
    onHit: '+3',
    onBlock: '-3',
  },
  {
    normal: '5MP',
    startup: '10',
    onHit: '+3',
    onBlock: '-3',
  },
  {
    normal: '5HP',
    startup: '10',
    onHit: '+3',
    onBlock: '-3',
  },
  {
    normal: '5LK',
    startup: '4',
    onHit: '+5',
    onBlock: '-2',
  },
  {
    normal: '5MK',
    startup: '8',
    onHit: '+4',
    onBlock: '-2',
  },
  {
    normal: '5HK',
    startup: '7',
    onHit: '+6',
    onBlock: '-4',
  },
  {
    normal: '2LP',
    startup: '6',
    onHit: '+5',
    onBlock: '-2',
  },
  {
    normal: '2MP',
    startup: '9',
    onHit: '-1',
    onBlock: '-5',
  },
  {
    normal: '2HP',
    startup: '15',
    onHit: '0',
    onBlock: '-5',
  },
  {
    normal: '2LK',
    startup: '5',
    onHit: '+3',
    onBlock: '-3',
  },
  {
    normal: '2MK',
    startup: '8',
    onHit: '+5',
    onBlock: '-5',
  },
  {
    normal: '2HK',
    startup: '11',
    onHit: 'KD +25',
    onBlock: '-12',
  },
]

export const normalsChunli: Array<Normals> = [
  {
    normal: '5LP',
    startup: '4',
    onHit: '+5',
    onBlock: '-3',
  },
  {
    normal: '5MP',
    startup: '5',
    onHit: '+6',
    onBlock: '+1',
  },
  {
    normal: '5HP',
    startup: '13',
    onHit: '+2',
    onBlock: '-3',
  },
  {
    normal: '5LK',
    startup: '5',
    onHit: '+2',
    onBlock: '-2',
  },
  {
    normal: '5MK',
    startup: '7',
    onHit: '+4',
    onBlock: '-2',
  },
  {
    normal: '5HK',
    startup: '14',
    onHit: '+4',
    onBlock: '0',
  },
  {
    normal: '2LP',
    startup: '4',
    onHit: '+4',
    onBlock: '-2',
  },
  {
    normal: '2MP',
    startup: '6',
    onHit: '+4',
    onBlock: '-2',
  },
  {
    normal: '2HP',
    startup: '11',
    onHit: '+1',
    onBlock: '-3',
  },
  {
    normal: '2LK',
    startup: '4',
    onHit: '0',
    onBlock: '-2',
  },
  {
    normal: '2MK',
    startup: '7',
    onHit: '-2',
    onBlock: '-6',
  },
  {
    normal: '2HK',
    startup: '9',
    onHit: 'KD +40',
    onBlock: '-9',
  },
]

export const normalsCViper: Array<Normals> = [
  {
    normal: '5LP',
    startup: '4',
    onHit: '+4',
    onBlock: '-2',
  },
  {
    normal: '5MP',
    startup: '8',
    onHit: '+6',
    onBlock: '+1',
  },
  {
    normal: '5HP',
    startup: '12',
    onHit: '+3',
    onBlock: '+3',
  },
  {
    normal: '5LK',
    startup: '5',
    onHit: '+3',
    onBlock: '-2',
  },
  {
    normal: '5MK',
    startup: '8',
    onHit: '+4',
    onBlock: '-3',
  },
  {
    normal: '5HK',
    startup: '10',
    onHit: '+4',
    onBlock: '-3',
  },
  {
    normal: '2LP',
    startup: '4',
    onHit: '+5',
    onBlock: '-1',
  },
  {
    normal: '2MP',
    startup: '6',
    onHit: '+5',
    onBlock: '-2',
  },
  {
    normal: '2HP',
    startup: '9',
    onHit: '+2',
    onBlock: '-5',
  },
  {
    normal: '2LK',
    startup: '5',
    onHit: '+4',
    onBlock: '-1',
  },
  {
    normal: '2MK',
    startup: '8',
    onHit: '+5',
    onBlock: '-1',
  },
  {
    normal: '2HK',
    startup: '10',
    onHit: 'KD +34',
    onBlock: '-11',
  },
]

export const normalsDeeJay: Array<Normals> = [
  {
    normal: '5LP',
    startup: '4',
    onHit: '+4',
    onBlock: '-1',
  },
  {
    normal: '5MP',
    startup: '7',
    onHit: '+5',
    onBlock: '-2',
  },
  {
    normal: '5HP',
    startup: '9',
    onHit: '+3(+8)',
    onBlock: '-4(+1)',
  },
  {
    normal: '5LK',
    startup: '5',
    onHit: '+2',
    onBlock: '-2',
  },
  {
    normal: '5MK',
    startup: '9',
    onHit: '+6',
    onBlock: '-1',
  },
  {
    normal: '5HK',
    startup: '12',
    onHit: '+1',
    onBlock: '-5',
  },
  {
    normal: '2LP',
    startup: '5',
    onHit: '+4',
    onBlock: '-1',
  },
  {
    normal: '2MP',
    startup: '6',
    onHit: '+4',
    onBlock: '-1',
  },
  {
    normal: '2HP',
    startup: '8',
    onHit: '+6',
    onBlock: '-2',
  },
  {
    normal: '2LK',
    startup: '5',
    onHit: '+2',
    onBlock: '-2',
  },
  {
    normal: '2MK',
    startup: '8',
    onHit: 'KD +29',
    onBlock: '-6',
  },
  {
    normal: '2HK',
    startup: '14',
    onHit: 'HKD +33(+42)',
    onBlock: '-11(-2)',
  },
]

export const normalsDhalsim: Array<Normals> = [
  {
    normal: '5LP',
    startup: '4',
    onHit: '+4',
    onBlock: '-1',
  },
  {
    normal: '5MP',
    startup: '14',
    onHit: '0',
    onBlock: '-5',
  },
  {
    normal: '5HP',
    startup: '16',
    onHit: '-6',
    onBlock: '-11',
  },
  {
    normal: '5LK',
    startup: '9',
    onHit: '+2',
    onBlock: '-6',
  },
  {
    normal: '5MK',
    startup: '12',
    onHit: '-2',
    onBlock: '-6',
  },
  {
    normal: '5HK',
    startup: '17',
    onHit: '+3',
    onBlock: '-6',
  },
  {
    normal: '2LP',
    startup: '5',
    onHit: '+4',
    onBlock: '-1',
  },
  {
    normal: '2MP',
    startup: '12',
    onHit: '0',
    onBlock: '-4',
  },
  {
    normal: '2HP',
    startup: '19',
    onHit: '+3',
    onBlock: '-8',
  },
  {
    normal: '2LK',
    startup: '4',
    onHit: '-5(+1)',
    onBlock: '-10(-4)',
  },
  {
    normal: '2MK',
    startup: '10',
    onHit: '-3(+9)',
    onBlock: '-10(+2)',
  },
  {
    normal: '2HK',
    startup: '12',
    onHit: 'HKD +22(+37)',
    onBlock: '-16(-1)',
  },
]

export const normalsEhonda: Array<Normals> = [
  {
    normal: '5LP',
    startup: '5',
    onHit: '+4',
    onBlock: '-1',
  },
  {
    normal: '5MP',
    startup: '10',
    onHit: '+6',
    onBlock: '+1',
  },
  {
    normal: '5HP',
    startup: '8(9)',
    onHit: '+1(+4)',
    onBlock: '-6(-3)',
  },
  {
    normal: '5LK',
    startup: '4',
    onHit: '+5',
    onBlock: '-1',
  },
  {
    normal: '5MK',
    startup: '10',
    onHit: '+4',
    onBlock: '-3',
  },
  {
    normal: '5HK',
    startup: '8',
    onHit: '-1',
    onBlock: '-5(-11)',
  },
  {
    normal: '2LP',
    startup: '4',
    onHit: '+4',
    onBlock: '-1',
  },
  {
    normal: '2MP',
    startup: '8',
    onHit: '+3',
    onBlock: '-3',
  },
  {
    normal: '2HP',
    startup: '11',
    onHit: '+3(+5)',
    onBlock: '-3(-1)',
  },
  {
    normal: '2LK',
    startup: '5',
    onHit: '+3',
    onBlock: '-3',
  },
  {
    normal: '2MK',
    startup: '9',
    onHit: '+6',
    onBlock: '-2',
  },
  {
    normal: '2HK',
    startup: '11',
    onHit: 'KD +30(+39)',
    onBlock: '-10(-1)',
  },
]

export const normalsGuile: Array<Normals> = [
  {
    normal: '5LP',
    startup: '5',
    onHit: '+4',
    onBlock: '-2',
  },
  {
    normal: '5MP',
    startup: '7',
    onHit: '+6',
    onBlock: '0',
  },
  {
    normal: '5HP',
    startup: '7',
    onHit: '-1',
    onBlock: '-6',
  },
  {
    normal: '5LK',
    startup: '5',
    onHit: '+3',
    onBlock: '-1',
  },
  {
    normal: '5MK',
    startup: '7',
    onHit: '+1',
    onBlock: '-4',
  },
  {
    normal: '5HK',
    startup: '13',
    onHit: '+4',
    onBlock: '-4',
  },
  {
    normal: '2LP',
    startup: '4',
    onHit: '+5',
    onBlock: '-2',
  },
  {
    normal: '2MP',
    startup: '6',
    onHit: '+4',
    onBlock: '-2',
  },
  {
    normal: '2HP',
    startup: '9',
    onHit: '0',
    onBlock: '-9',
  },
  {
    normal: '2LK',
    startup: '5',
    onHit: '+1',
    onBlock: '-3',
  },
  {
    normal: '2MK',
    startup: '8',
    onHit: '+4',
    onBlock: '-5',
  },
  {
    normal: '2HK',
    startup: '9',
    onHit: 'KD +34',
    onBlock: '-12',
  },
]

export const normalsKen: Array<Normals> = [
  {
    normal: '5LP',
    startup: '4',
    onHit: '+4',
    onBlock: '-1',
  },
  {
    normal: '5MP',
    startup: '5',
    onHit: '+4',
    onBlock: '-2',
  },
  {
    normal: '5HP',
    startup: '10',
    onHit: '+3',
    onBlock: '-2',
  },
  {
    normal: '5LK',
    startup: '5',
    onHit: '0',
    onBlock: '-2',
  },
  {
    normal: '5MK',
    startup: '8',
    onHit: '+3',
    onBlock: '-5',
  },
  {
    normal: '5HK',
    startup: '12',
    onHit: '+1',
    onBlock: '-5',
  },
  {
    normal: '2LP',
    startup: '4',
    onHit: '+5',
    onBlock: '-1',
  },
  {
    normal: '2MP',
    startup: '6',
    onHit: '+3',
    onBlock: '0',
  },
  {
    normal: '2HP',
    startup: '8',
    onHit: '+3',
    onBlock: '-10',
  },
  {
    normal: '2LK',
    startup: '5',
    onHit: '+1',
    onBlock: '-3',
  },
  {
    normal: '2MK',
    startup: '7',
    onHit: '-2',
    onBlock: '-6',
  },
  {
    normal: '2HK',
    startup: '8',
    onHit: 'KD +40',
    onBlock: '-10',
  },
]

export const normalsMbison: Array<Normals> = [
  {
    normal: '5LP',
    startup: '5',
    onHit: '+4',
    onBlock: '-3',
  },
  {
    normal: '5MP',
    startup: '8',
    onHit: '+6',
    onBlock: '0',
  },
  {
    normal: '5HP',
    startup: '19',
    onHit: '+4(+6)',
    onBlock: '-1(+3)',
  },
  {
    normal: '5LK',
    startup: '4',
    onHit: '+3',
    onBlock: '-1',
  },
  {
    normal: '5MK',
    startup: '10',
    onHit: '+2',
    onBlock: '-3',
  },
  {
    normal: '5HK',
    startup: '13',
    onHit: '+6',
    onBlock: '-2',
  },
  {
    normal: '2LP',
    startup: '4',
    onHit: '+4',
    onBlock: '-2',
  },
  {
    normal: '2MP',
    startup: '6',
    onHit: '+5',
    onBlock: '-1',
  },
  {
    normal: '2HP',
    startup: '10',
    onHit: '0',
    onBlock: '-9',
  },
  {
    normal: '2LK',
    startup: '5',
    onHit: '+4',
    onBlock: '-2',
  },
  {
    normal: '2MK',
    startup: '8',
    onHit: '+2',
    onBlock: '-6',
  },
  {
    normal: '2HK',
    startup: '11',
    onHit: 'KD +29',
    onBlock: '-12',
  },
]

export const normalsAkuma: Array<Normals> = [
  {
    normal: '5LP',
    startup: '4',
    onHit: '+4',
    onBlock: '-1',
  },
  {
    normal: '5MP',
    startup: '6',
    onHit: '+4',
    onBlock: '+1',
  },
  {
    normal: '5HP',
    startup: '9',
    onHit: '+3',
    onBlock: '-3',
  },
  {
    normal: '5LK',
    startup: '5',
    onHit: '+2',
    onBlock: '-4',
  },
  {
    normal: '5MK',
    startup: '7',
    onHit: '+3',
    onBlock: '-3',
  },
  {
    normal: '5HK',
    startup: '13(24)',
    onHit: '+7',
    onBlock: '+3(-13)',
  },
  {
    normal: '2LP',
    startup: '4',
    onHit: '+5',
    onBlock: '-1',
  },
  {
    normal: '2MP',
    startup: '6',
    onHit: '+6',
    onBlock: '-1',
  },
  {
    normal: '2HP',
    startup: '8',
    onHit: '0',
    onBlock: '-8',
  },
  {
    normal: '2LK',
    startup: '5',
    onHit: '+3',
    onBlock: '-3',
  },
  {
    normal: '2MK',
    startup: '8',
    onHit: '+1',
    onBlock: '-6',
  },
  {
    normal: '2HK',
    startup: '9',
    onHit: '+40(+37)',
    onBlock: '-12',
  },
]

export const normalsRyu: Array<Normals> = [
  {
    normal: '5LP',
    startup: '4',
    onHit: '+4',
    onBlock: '-1',
  },
  {
    normal: '5MP',
    startup: '6',
    onHit: '+7',
    onBlock: '-1',
  },
  {
    normal: '5HP',
    startup: '10',
    onHit: '+4',
    onBlock: '-2',
  },
  {
    normal: '5LK',
    startup: '5',
    onHit: '+2',
    onBlock: '-4',
  },
  {
    normal: '5MK',
    startup: '9',
    onHit: '+4',
    onBlock: '-4',
  },
  {
    normal: '5HK',
    startup: '12',
    onHit: '+9',
    onBlock: '+1',
  },
  {
    normal: '2LP',
    startup: '4',
    onHit: '+4',
    onBlock: '-1',
  },
  {
    normal: '2MP',
    startup: '6',
    onHit: '+5',
    onBlock: '0',
  },
  {
    normal: '2HP',
    startup: '9',
    onHit: '+1',
    onBlock: '-7',
  },
  {
    normal: '2LK',
    startup: '5',
    onHit: '+3',
    onBlock: '-1',
  },
  {
    normal: '2MK',
    startup: '8',
    onHit: '+1',
    onBlock: '-6',
  },
  {
    normal: '2HK',
    startup: '9',
    onHit: 'KD +40',
    onBlock: '-12',
  },
]

export const normalsLily: Array<Normals> = [
  {
    normal: '5LP',
    startup: '5',
    onHit: '+6',
    onBlock: '-1',
  },
  {
    normal: '5MP',
    startup: '9',
    onHit: '+1',
    onBlock: '-4',
  },
  {
    normal: '5HP',
    startup: '11',
    onHit: '0',
    onBlock: '-5',
  },
  {
    normal: '5LK',
    startup: '4',
    onHit: '+5',
    onBlock: '-1',
  },
  {
    normal: '5MK',
    startup: '7',
    onHit: '+2',
    onBlock: '-1',
  },
  {
    normal: '5HK',
    startup: '14',
    onHit: '+1',
    onBlock: '-5',
  },
  {
    normal: '2LP',
    startup: '6',
    onHit: '+6',
    onBlock: '-1',
  },
  {
    normal: '2MP',
    startup: '8',
    onHit: '+1',
    onBlock: '-3',
  },
  {
    normal: '2HP',
    startup: '10',
    onHit: '0',
    onBlock: '-2',
  },
  {
    normal: '2LK',
    startup: '5',
    onHit: '+2',
    onBlock: '-2',
  },
  {
    normal: '2MK',
    startup: '9',
    onHit: '+1',
    onBlock: '-5',
  },
  {
    normal: '2HK',
    startup: '11',
    onHit: 'KD +32',
    onBlock: '-12',
  },
]

export const normalsManon: Array<Normals> = [
  {
    normal: '5LP',
    startup: '4',
    onHit: '+4',
    onBlock: '-1',
  },
  {
    normal: '5MP',
    startup: '7',
    onHit: '+2',
    onBlock: '-2',
  },
  {
    normal: '5HP',
    startup: '10',
    onHit: '0',
    onBlock: '-3',
  },
  {
    normal: '5LK',
    startup: '5',
    onHit: '+2',
    onBlock: '-2',
  },
  {
    normal: '5MK',
    startup: '10',
    onHit: '-2',
    onBlock: '-5',
  },
  {
    normal: '5HK',
    startup: '15',
    onHit: '+1',
    onBlock: '-6',
  },
  {
    normal: '2LP',
    startup: '4',
    onHit: '+3',
    onBlock: '-2',
  },
  {
    normal: '2MP',
    startup: '7',
    onHit: '+6',
    onBlock: '-1',
  },
  {
    normal: '2HP',
    startup: '10',
    onHit: '-2',
    onBlock: '-8',
  },
  {
    normal: '2LK',
    startup: '5',
    onHit: '-1',
    onBlock: '-3',
  },
  {
    normal: '2MK',
    startup: '8',
    onHit: '+3',
    onBlock: '-2',
  },
  {
    normal: '2HK',
    startup: '11',
    onHit: 'KD +29',
    onBlock: '-12',
  },
]

export const normalsJuri: Array<Normals> = [
  {
    normal: '5LP',
    startup: '4',
    onHit: '+5',
    onBlock: '-2',
  },
  {
    normal: '5LP (FSE Chain)',
    startup: '4',
    onHit: '+5',
    onBlock: '-2',
  },
  {
    normal: '5MP',
    startup: '6',
    onHit: '+7',
    onBlock: '-2',
  },
  {
    normal: '5MP (FSE Chain)',
    startup: '6',
    onHit: '+7',
    onBlock: '-2',
  },
  {
    normal: '5HP',
    startup: '10',
    onHit: '-1',
    onBlock: '-5',
  },
  {
    normal: '5HP (FSE Chain)',
    startup: '10',
    onHit: 'KD +29',
    onBlock: '-5',
  },
  {
    normal: '5LK',
    startup: '5',
    onHit: '+2',
    onBlock: '-3',
  },
  {
    normal: '5LK (FSE Chain)',
    startup: '5',
    onHit: '+2',
    onBlock: '-3',
  },
  {
    normal: '5MK',
    startup: '5(8)',
    onHit: '+3',
    onBlock: '-4',
  },
  {
    normal: '5MK (FSE Chain)',
    startup: '5(8)',
    onHit: '+3',
    onBlock: '-4',
  },
  {
    normal: '5HK',
    startup: '17',
    onHit: '+2(+5)',
    onBlock: '-3(0)',
  },
  {
    normal: '5HK (FSE Chain)',
    startup: '17',
    onHit: 'KD +34',
    onBlock: '-3',
  },
  {
    normal: '2LP',
    startup: '4',
    onHit: '+4',
    onBlock: '-1',
  },
  {
    normal: '2LP (FSE Chain)',
    startup: '4',
    onHit: '+4',
    onBlock: '-1',
  },
  {
    normal: '2MP',
    startup: '6',
    onHit: '+5',
    onBlock: '-2',
  },
  {
    normal: '2MP (FSE Chain)',
    startup: '6',
    onHit: '+5',
    onBlock: '-2',
  },
  {
    normal: '2HP',
    startup: '8',
    onHit: '+3',
    onBlock: '-11',
  },
  {
    normal: '2HP (FSE Chain)',
    startup: '8',
    onHit: 'KD +34',
    onBlock: '-11',
  },
  {
    normal: '2LK',
    startup: '5',
    onHit: '+3',
    onBlock: '-1',
  },
  {
    normal: '2LK (FSE Chain)',
    startup: '5',
    onHit: '+3',
    onBlock: '-1',
  },
  {
    normal: '2MK',
    startup: '8',
    onHit: '+1',
    onBlock: '-6',
  },
  {
    normal: '2MK (FSE Chain)',
    startup: '8',
    onHit: '+1',
    onBlock: '-6',
  },
  {
    normal: '2HK',
    startup: '10',
    onHit: 'KD +38',
    onBlock: '-11',
  },
  {
    normal: '2HK (FSE Chain)',
    startup: '10',
    onHit: 'KD +38',
    onBlock: '-11',
  },
]

export const normalsJp: Array<Normals> = [
  {
    normal: '5LP',
    startup: '6',
    onHit: '+4',
    onBlock: '-2',
  },
  {
    normal: '5MP',
    startup: '12',
    onHit: '+1',
    onBlock: '-6',
  },
  {
    normal: '5HP',
    startup: '12',
    onHit: '+3',
    onBlock: '-3',
  },
  {
    normal: '5LK',
    startup: '12',
    onHit: '+7',
    onBlock: '+2',
  },
  {
    normal: '5MK',
    startup: '8',
    onHit: '+3',
    onBlock: '-3',
  },
  {
    normal: '5HK',
    startup: '12',
    onHit: '+7',
    onBlock: '+2',
  },
  {
    normal: '2LP',
    startup: '4',
    onHit: '+4',
    onBlock: '-1',
  },
  {
    normal: '2MP',
    startup: '7',
    onHit: '+6',
    onBlock: '-2',
  },
  {
    normal: '2HP',
    startup: '9',
    onHit: '+1',
    onBlock: '-6',
  },
  {
    normal: '2LK',
    startup: '6',
    onHit: '+2',
    onBlock: '-2',
  },
  {
    normal: '2MK',
    startup: '3',
    onHit: '+3',
    onBlock: '-3',
  },
  {
    normal: '2HK',
    startup: '10',
    onHit: 'KD +27',
    onBlock: '-6',
  },
]

export const normalsMarisa: Array<Normals> = [
  {
    normal: '5LP',
    startup: '6',
    onHit: '0',
    onBlock: '-2',
  },
  {
    normal: '5MP',
    startup: '7',
    onHit: '+2',
    onBlock: '-6',
  },
  {
    normal: '5HP',
    startup: '12',
    onHit: '+3',
    onBlock: '-3',
  },
  {
    normal: '5[HP]',
    startup: '23(5)',
    onHit: '+7',
    onBlock: '+4',
  },
  {
    normal: '5LK',
    startup: '6',
    onHit: '0',
    onBlock: '-2',
  },
  {
    normal: '5MK',
    startup: '11',
    onHit: '+4',
    onBlock: '-2',
  },
  {
    normal: '5HK',
    startup: '15',
    onHit: '+1',
    onBlock: '-3',
  },
  {
    normal: '5[HK]',
    startup: '24(10)',
    onHit: 'KD +36',
    onBlock: '+1',
  },
  {
    normal: '2LP',
    startup: '4',
    onHit: '+4',
    onBlock: '-1',
  },
  {
    normal: '2MP',
    startup: '8',
    onHit: '+3',
    onBlock: '-2',
  },
  {
    normal: '2HP',
    startup: '9',
    onHit: 'KD +35',
    onBlock: '-6',
  },
  {
    normal: '2[HP]',
    startup: '21(4)',
    onHit: 'KD +52',
    onBlock: '-3',
  },
  {
    normal: '2LK',
    startup: '5',
    onHit: '+2',
    onBlock: '-3',
  },
  {
    normal: '2MK',
    startup: '9',
    onHit: '+3',
    onBlock: '+2',
  },
  {
    normal: '2HK',
    startup: '11',
    onHit: 'KD +29',
    onBlock: '-11',
  },
  {
    normal: '2[HK]',
    startup: '20(4)',
    onHit: 'KD +35',
    onBlock: '-4',
  },
]

export const normalsRashid: Array<Normals> = [
  {
    normal: '5LP',
    startup: '4',
    onHit: '+4',
    onBlock: '-1',
  },
  {
    normal: '5MP',
    startup: '6',
    onHit: '+5',
    onBlock: '+1',
  },
  {
    normal: '5HP',
    startup: '9',
    onHit: '+1',
    onBlock: '-4',
  },
  {
    normal: '5LK',
    startup: '4',
    onHit: '+3',
    onBlock: '-1',
  },
  {
    normal: '5MK',
    startup: '8',
    onHit: '+6',
    onBlock: '-3',
  },
  {
    normal: '5HK',
    startup: '13',
    onHit: '-1',
    onBlock: '-5',
  },
  {
    normal: '2LP',
    startup: '5',
    onHit: '+5',
    onBlock: '-1',
  },
  {
    normal: '2MP',
    startup: '6',
    onHit: '+4',
    onBlock: '+1',
  },
  {
    normal: '2HP',
    startup: '12',
    onHit: '+5',
    onBlock: '-6',
  },
  {
    normal: '2LK',
    startup: '5',
    onHit: '+3',
    onBlock: '-1',
  },
  {
    normal: '2MK',
    startup: '7',
    onHit: '-1',
    onBlock: '-5',
  },
  {
    normal: '2HK',
    startup: '9',
    onHit: 'KD +31',
    onBlock: '-11',
  },
]

export const normalsGief: Array<Normals> = [
  {
    normal: '5LP',
    startup: '7(4)',
    onHit: '+4',
    onBlock: '+2',
  },
  {
    normal: '5MP',
    startup: '9',
    onHit: '+2',
    onBlock: '-2',
  },
  {
    normal: '5HP',
    startup: '(6~22)+10',
    onHit: '+3',
    onBlock: '-3',
  },
  {
    normal: '5[HP]',
    startup: '32',
    onHit: 'KD +40',
    onBlock: '+3',
  },
  {
    normal: '5LK',
    startup: '7',
    onHit: '+2',
    onBlock: '-4',
  },
  {
    normal: '5MK',
    startup: '10',
    onHit: '+1',
    onBlock: '-4',
  },
  {
    normal: '5HK',
    startup: '13',
    onHit: '+3',
    onBlock: '+1',
  },
  {
    normal: '2LP',
    startup: '6(3)',
    onHit: '+6',
    onBlock: '+1',
  },
  {
    normal: '2MP',
    startup: '8',
    onHit: '+3',
    onBlock: '-1',
  },
  {
    normal: '2HP',
    startup: '11',
    onHit: 'KD +20',
    onBlock: '-20',
  },
  {
    normal: '2LK',
    startup: '4(3)',
    onHit: '0',
    onBlock: '-3',
  },
  {
    normal: '2MK',
    startup: '9',
    onHit: '+3',
    onBlock: '-2',
  },
  {
    normal: '2HK',
    startup: '12',
    onHit: 'KD +36',
    onBlock: '-13',
  },
]

export const normalsSagat: Array<Normals> = [
  {
    normal: '5LP',
    startup: '5',
    onHit: '+4',
    onBlock: '-3',
  },
  {
    normal: '5MP',
    startup: '6',
    onHit: '+6',
    onBlock: '+2',
  },
  {
    normal: '5HP',
    startup: '15',
    onHit: '0',
    onBlock: '-5',
  },
  {
    normal: '5LK',
    startup: '7',
    onHit: '-1',
    onBlock: '-4',
  },
  {
    normal: '5MK',
    startup: '11',
    onHit: '+3',
    onBlock: '-3',
  },
  {
    normal: '5HK',
    startup: '10(12)',
    onHit: '+1',
    onBlock: '-5(-7)',
  },
  {
    normal: '2LP',
    startup: '4',
    onHit: '+5',
    onBlock: '-1',
  },
  {
    normal: '2MP',
    startup: '7',
    onHit: '+4',
    onBlock: '-1',
  },
  {
    normal: '2HP',
    startup: '11',
    onHit: '+1',
    onBlock: '-5',
  },
  {
    normal: '2LK',
    startup: '5',
    onHit: '+1',
    onBlock: '-3',
  },
  {
    normal: '2MK',
    startup: '9',
    onHit: '+4',
    onBlock: '-2',
  },
  {
    normal: '2HK',
    startup: '11',
    onHit: 'KD +29',
    onBlock: '-12',
  },
]

export const normalsMai: Array<Normals> = [
  {
    normal: '5LP',
    startup: '4',
    onHit: '+5',
    onBlock: '-2',
  },
  {
    normal: '5MP',
    startup: '8',
    onHit: '+2',
    onBlock: '-3',
  },
  {
    normal: '5HP',
    startup: '9',
    onHit: '+1(+3)',
    onBlock: '-3(-1)',
  },
  {
    normal: '5LK',
    startup: '4',
    onHit: '+1',
    onBlock: '-1',
  },
  {
    normal: '5MK',
    startup: '9',
    onHit: '+5',
    onBlock: '-4',
  },
  {
    normal: '5HK',
    startup: '14',
    onHit: '+3',
    onBlock: '-3',
  },
  {
    normal: '2LP',
    startup: '4',
    onHit: '+4',
    onBlock: '-1',
  },
  {
    normal: '2MP',
    startup: '6',
    onHit: '+5',
    onBlock: '-3',
  },
  {
    normal: '2HP',
    startup: '10',
    onHit: '+4',
    onBlock: '-3',
  },
  {
    normal: '2LK',
    startup: '5',
    onHit: '+2',
    onBlock: '-2',
  },
  {
    normal: '2MK',
    startup: '7',
    onHit: '-2',
    onBlock: '-6',
  },
  {
    normal: '2HK',
    startup: '9',
    onHit: 'KD +38',
    onBlock: '-11',
  },
]

export const normalsTerry: Array<Normals> = [
  {
    normal: '5LP',
    startup: '4',
    onHit: '+4',
    onBlock: '-1',
  },
  {
    normal: '5MP',
    startup: '7',
    onHit: '+2',
    onBlock: '-3',
  },
  {
    normal: '5HP',
    startup: '9',
    onHit: '+2',
    onBlock: '+1',
  },
  {
    normal: '5LK',
    startup: '5',
    onHit: '+2',
    onBlock: '-2',
  },
  {
    normal: '5MK',
    startup: '9',
    onHit: '+5',
    onBlock: '-2',
  },
  {
    normal: '5HK',
    startup: '12',
    onHit: '+1',
    onBlock: '-4',
  },
  {
    normal: '2LP',
    startup: '4',
    onHit: '+4',
    onBlock: '-1',
  },
  {
    normal: '2MP',
    startup: '6',
    onHit: '+5',
    onBlock: '-1',
  },
  {
    normal: '2HP',
    startup: '8',
    onHit: '+1',
    onBlock: '-4',
  },
  {
    normal: '2LK',
    startup: '5',
    onHit: '+3',
    onBlock: '-2',
  },
  {
    normal: '2MK',
    startup: '8',
    onHit: '-2',
    onBlock: '-6',
  },
  {
    normal: '2HK',
    startup: '10',
    onHit: 'KD +40',
    onBlock: '-11',
  },
]

export const normalsKimberly: Array<Normals> = [
  {
    normal: '5LP',
    startup: '5',
    onHit: '+5',
    onBlock: '-2',
  },
  {
    normal: '5MP',
    startup: '6',
    onHit: '+3',
    onBlock: '-2',
  },
  {
    normal: '5HP',
    startup: '9',
    onHit: '+3',
    onBlock: '-4',
  },
  {
    normal: '5LK',
    startup: '5',
    onHit: '+1',
    onBlock: '-3',
  },
  {
    normal: '5MK',
    startup: '8',
    onHit: '+1',
    onBlock: '-4',
  },
  {
    normal: '5HK',
    startup: '12',
    onHit: '+7',
    onBlock: '+2',
  },
  {
    normal: '2LP',
    startup: '4',
    onHit: '+4',
    onBlock: '-1',
  },
  {
    normal: '2MP',
    startup: '6',
    onHit: '+7',
    onBlock: '-1',
  },
  {
    normal: '2HP',
    startup: '8',
    onHit: '+3',
    onBlock: '-2',
  },
  {
    normal: '2LK',
    startup: '5',
    onHit: '+4',
    onBlock: '-2',
  },
  {
    normal: '2MK',
    startup: '7',
    onHit: '+5',
    onBlock: '+1',
  },
  {
    normal: '2HK',
    startup: '8',
    onHit: 'KD +38',
    onBlock: '-10',
  },
]

export const normalsEd: Array<Normals> = [
  {
    normal: '5LP',
    startup: '4',
    onHit: '+4',
    onBlock: '-1',
  },
  {
    normal: '5MP',
    startup: '7',
    onHit: '+6',
    onBlock: '-1',
  },
  {
    normal: '5HP',
    startup: '10',
    onHit: '+5',
    onBlock: '-2',
  },
  {
    normal: '5LK',
    startup: '6',
    onHit: '+3',
    onBlock: '-3',
  },
  {
    normal: '5MK',
    startup: '10',
    onHit: '0',
    onBlock: '-5',
  },
  {
    normal: '5HK',
    startup: '10',
    onHit: '+8',
    onBlock: '-4',
  },
  {
    normal: '2LP',
    startup: '4',
    onHit: '+3',
    onBlock: '-3',
  },
  {
    normal: '2MP',
    startup: '8',
    onHit: '+2',
    onBlock: '-6',
  },
  {
    normal: '2HP',
    startup: '10',
    onHit: 'KD +30',
    onBlock: '-12',
  },
  {
    normal: '2LK',
    startup: '5',
    onHit: '+2',
    onBlock: '-4',
  },
  {
    normal: '2MK',
    startup: '9',
    onHit: '+8',
    onBlock: '-1',
  },
  {
    normal: '2HK',
    startup: '12',
    onHit: '+1',
    onBlock: '-4',
  },
]

export const normalsElena: Array<Normals> = [
  {
    normal: '5LP',
    startup: '5',
    onHit: '+4',
    onBlock: '-2',
  },
  {
    normal: '5MP',
    startup: '8',
    onHit: '+3(+5)',
    onBlock: '-3(-1)',
  },
  {
    normal: '5HP',
    startup: '12',
    onHit: '+2',
    onBlock: '-2',
  },
  {
    normal: '5LK',
    startup: '5',
    onHit: '+2',
    onBlock: '-4',
  },
  {
    normal: '5MK',
    startup: '6',
    onHit: '+5',
    onBlock: '+1',
  },
  {
    normal: '5HK',
    startup: '12',
    onHit: '+2',
    onBlock: '-4',
  },
  {
    normal: '2LP',
    startup: '4',
    onHit: '+5',
    onBlock: '-1',
  },
  {
    normal: '2MP',
    startup: '8',
    onHit: '+1',
    onBlock: '-4',
  },
  {
    normal: '2HP',
    startup: '9',
    onHit: '+6',
    onBlock: '-7',
  },
  {
    normal: '2LK',
    startup: '5',
    onHit: '+3',
    onBlock: '-1',
  },
  {
    normal: '2MK',
    startup: '9',
    onHit: '+4',
    onBlock: '-4',
  },
  {
    normal: '2HK',
    startup: '11',
    onHit: 'KD +31',
    onBlock: '-12',
  },
]
