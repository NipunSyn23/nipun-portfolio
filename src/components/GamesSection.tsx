import React, { useState } from 'react'
import type { EasterEggId } from '../data/easterEggs'
import { GameSprite, PixelSpinnerBelt, PixelCourageMask } from './PixelSprites'
import { playSpinnerBelt, playEustaceMask } from '../utils/stratAudio'

export const GamesSection: React.FC<{
  onUnlockEgg?: (id: EasterEggId) => void
  onToast?: (msg: string) => void
}> = ({ onUnlockEgg, onToast }) => {
  const [beltSpinning, setBeltSpinning] = useState(false)
  const [beltSpun, setBeltSpun] = useState(false)
  const [maskScaring, setMaskScaring] = useState(false)
  const [maskTriggered, setMaskTriggered] = useState(false)

  const handleBeltSpin = () => {
    if (beltSpinning) return
    playSpinnerBelt()
    setBeltSpinning(true)
    setBeltSpun(true)
    onUnlockEgg?.('wwe-spinner')
    onToast?.('WWE SPINNER BELT · The Champ is Here!')
    setTimeout(() => setBeltSpinning(false), 1000)
  }

  const handleMaskScare = () => {
    if (maskScaring) return
    playEustaceMask()
    setMaskScaring(true)
    setMaskTriggered(true)
    onUnlockEgg?.('eustace-mask')
    onToast?.('EUSTACE: “OOGA BOOGA BOOGA!” · Stupid dog!')
    setTimeout(() => setMaskScaring(false), 1400)
  }

  return (
    <section id="games" className="py-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
        <div>
          <span className="font-pixel text-[11px] uppercase tracking-widest text-[var(--ink-muted)]">
            [08 // GROWING UP]
          </span>
          <h2 className="mt-1 text-xl sm:text-2xl font-semibold tracking-tight text-[var(--ink-primary)]">
            Things I Grew Up On
          </h2>
        </div>
        <p className="font-mono-code text-xs text-[var(--ink-muted)]">
          Games, wrestling, and late-night cartoons
        </p>
      </div>

      {/* 3 Nostalgia Cards: FIFA & GTA, WWE Spinner Belt, Courage the Cowardly Dog */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* 1. Games: FIFA 14 & GTA: San Andreas */}
        <div className="group flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)]">
          <div>
            <div className="flex items-start justify-between gap-3">
              <div className="flex h-18 w-18 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] transition-colors group-hover:border-[var(--border-strong)]">
                <GameSprite
                  sprite="fifa-14"
                  className="mono-to-color h-13 w-13 transition-transform duration-200 group-hover:scale-110"
                />
              </div>
              <span className="rounded border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono-code text-[10px] text-[var(--ink-muted)]">
                GAMES
              </span>
            </div>

            <div className="mt-4">
              <span className="font-mono-code text-[10px] tracking-wider text-[var(--ink-muted)]">
                OPEN WORLD &amp; FOOTBALL
              </span>
              <h3 className="mt-1 font-pixel text-base text-[var(--ink-primary)]">
                FIFA 14 &amp; GTA: SA
              </h3>
              <p className="mt-2.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                Hours spent after school scribbling San Andreas cheat codes on scrap paper, roaming
                Grove Street, and chasing last-minute winners in FIFA 14.
              </p>
            </div>
          </div>
        </div>

        {/* 2. WWE: John Cena's Spinner Championship Belt (Click Easter Egg!) */}
        <button
          type="button"
          onClick={handleBeltSpin}
          className="group flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-400/70 focus:outline-none cursor-pointer"
          title="Click to spin John Cena's WWE Championship Belt!"
        >
          <div>
            <div className="flex items-start justify-between gap-3">
              <div className="flex h-18 w-18 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] transition-colors group-hover:border-amber-400/70">
                <PixelSpinnerBelt
                  spinning={beltSpinning}
                  className={
                    beltSpinning
                      ? 'h-13 w-13'
                      : 'mono-to-color h-13 w-13 transition-transform duration-200 group-hover:scale-110'
                  }
                />
              </div>
              <span
                className={`rounded border px-2 py-0.5 font-mono-code text-[10px] ${
                  beltSpun
                    ? 'border-amber-400/60 bg-amber-500/15 text-amber-300'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--ink-muted)]'
                }`}
              >
                {beltSpinning ? 'SPINNING' : beltSpun ? 'CHAMP' : 'WWE'}
              </span>
            </div>

            <div className="mt-4">
              <span className="font-mono-code text-[10px] tracking-wider text-[var(--ink-muted)]">
                PRO WRESTLING · CLICK TO SPIN
              </span>
              <h3 className="mt-1 font-pixel text-base text-[var(--ink-primary)]">
                Watching WWE
              </h3>
              <p className="mt-2.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                Growing up, I idolised John Cena. I never missed Raw or SmackDown, and that spinning
                gold WWE Championship belt felt like the coolest thing in the world.
              </p>
            </div>
          </div>
        </button>

        {/* 3. Cartoons: Courage the Cowardly Dog (Click for Eustace's Scary Mask Easter Egg!) */}
        <button
          type="button"
          onClick={handleMaskScare}
          className={`group flex flex-col justify-between rounded-xl border bg-[var(--bg-surface)] p-5 text-left transition-all duration-200 hover:-translate-y-0.5 focus:outline-none cursor-pointer ${
            maskScaring
              ? 'border-emerald-400/80 shadow-[0_0_24px_rgba(34,197,94,0.18)]'
              : 'border-[var(--border-subtle)] hover:border-pink-400/70'
          }`}
          title="Click Courage to trigger Eustace's scary Ooga Booga mask!"
        >
          <div>
            <div className="flex items-start justify-between gap-3">
              <div className="flex h-18 w-18 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] transition-colors group-hover:border-pink-400/70">
                <PixelCourageMask
                  scaring={maskScaring}
                  className={
                    maskScaring
                      ? 'h-14 w-14'
                      : 'mono-to-color h-13 w-13 transition-transform duration-200 group-hover:scale-110'
                  }
                />
              </div>
              <span
                className={`rounded border px-2 py-0.5 font-mono-code text-[10px] ${
                  maskScaring
                    ? 'border-emerald-400/70 bg-emerald-500/20 text-emerald-300'
                    : maskTriggered
                      ? 'border-pink-400/60 bg-pink-500/15 text-pink-300'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--ink-muted)]'
                }`}
              >
                {maskScaring ? 'OOGA BOOGA!' : 'CARTOON'}
              </span>
            </div>

            <div className="mt-4">
              <span className="font-mono-code text-[10px] tracking-wider text-[var(--ink-muted)]">
                NOWHERE, KANSAS · CLICK TO SCARE
              </span>
              <h3 className="mt-1 font-pixel text-base text-[var(--ink-primary)]">
                Courage the Cowardly Dog
              </h3>
              <p className="mt-2.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                My favourite cartoon as a kid. It was weird, a little spooky, and full of heart,
                even every time Eustace pulled out that giant green mask.
              </p>
            </div>
          </div>
        </button>
      </div>
    </section>
  )
}
