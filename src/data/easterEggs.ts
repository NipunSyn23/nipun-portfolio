export type EasterEggId =
  | 'hero-keepy-up'
  | 'grove-street'
  | 'sir-alex'
  | 'bruegel-detail'
  | 'stratocaster'
  | 'leap-of-faith'
  | 'rooney-10'
  | 'united-20'
  | 'vamos-rafa'
  | 'chai-limit'

export interface EasterEggDef {
  id: EasterEggId
  title: string
  hint: string
  area: string
}

export const EASTER_EGGS: EasterEggDef[] = [
  {
    id: 'hero-keepy-up',
    title: 'Bridge Keepy-Up',
    hint: 'Tap the pixel footballer on the top banner.',
    area: 'HERO',
  },
  {
    id: 'grove-street',
    title: 'Grove Street 4-Life',
    hint: 'Spray over the rival turf tag above the clocks.',
    area: 'HERO',
  },
  {
    id: 'sir-alex',
    title: 'Sir Alex Trophy Lift',
    hint: 'Click the manager standing above Things I Have Built.',
    area: 'DIVIDER',
  },
  {
    id: 'bruegel-detail',
    title: 'Bruegel Close-Up',
    hint: 'Inspect one of the numbered pins on The Hunters in the Snow.',
    area: 'GALLERY',
  },
  {
    id: 'stratocaster',
    title: 'Snow (Hey Oh)',
    hint: 'Click the guitar leaning next to the bookshelf.',
    area: 'SHELF',
  },
  {
    id: 'leap-of-faith',
    title: 'St. Joseph’s Leap of Faith',
    hint: 'Jump from the highest spire below Work With Me.',
    area: 'CONTACT',
  },
  {
    id: 'rooney-10',
    title: 'Rooney #10 Chant',
    hint: 'Reach 10 touches on the Keepy-Uppy card in the footer.',
    area: 'FOOTER',
  },
  {
    id: 'united-20',
    title: 'United 20× Chant',
    hint: 'Keep juggling in the footer all the way to 20.',
    area: 'FOOTER',
  },
  {
    id: 'vamos-rafa',
    title: '¡Vamos Rafa!',
    hint: 'Click the 14× Clay card in the footer.',
    area: 'FOOTER',
  },
  {
    id: 'chai-limit',
    title: 'Too Much Chai',
    hint: 'Pour one chai too many in the footer.',
    area: 'FOOTER',
  },
]
