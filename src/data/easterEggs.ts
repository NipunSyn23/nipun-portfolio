export type EasterEggId =
  | 'hero-juggle'
  | 'grove-street'
  | 'sir-alex'
  | 'bruegel-detail'
  | 'stratocaster'
  | 'wwe-spinner'
  | 'eustace-mask'
  | 'leap-of-faith'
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
    id: 'hero-juggle',
    title: 'Rooney #10 & United 20×',
    hint: 'Tap the Keepy-Uppy pitch card in the hero 10 times (20 for United!).',
    area: 'HERO',
  },
  {
    id: 'grove-street',
    title: 'Grove Street 4-Life',
    hint: 'Click FIFA 14 & GTA: SA in Things I Grew Up On to spray Grove Street over Ballas.',
    area: 'GROWING UP',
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
    id: 'wwe-spinner',
    title: 'WWE Spinner Belt',
    hint: 'Click the WWE Championship belt in Things I Grew Up On to spin it.',
    area: 'GROWING UP',
  },
  {
    id: 'eustace-mask',
    title: 'Ooga Booga Mask',
    hint: 'Click Courage the Cowardly Dog to trigger Eustace’s scary mask.',
    area: 'GROWING UP',
  },
  {
    id: 'leap-of-faith',
    title: 'Leap of Faith',
    hint: 'Click the perched Assassin or "Take the leap of faith" on Work With Me.',
    area: 'CONTACT',
  },
  {
    id: 'vamos-rafa',
    title: '¡Vamos Rafa!',
    hint: 'Play all 3 shots (serve, backhand, forehand winner) on Point by Point in the footer.',
    area: 'FOOTER',
  },
  {
    id: 'chai-limit',
    title: 'Too Much Chai',
    hint: 'Pour one chai too many in the footer.',
    area: 'FOOTER',
  },
]
