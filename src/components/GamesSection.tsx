import React, { useState } from 'react'
import type { EasterEggId } from '../data/easterEggs'
import {
  GameSprite,
  PixelSpinnerBelt,
  PixelCourageMask,
  PixelBallasTag,
  PixelGroveGraffiti,
  PixelSprayCanMini,
} from './PixelSprites'
import { playSpinnerBelt, playEustaceMask, playSprayHiss } from '../utils/stratAudio'

export const GamesSection: React.FC<{
  onUnlockEgg?: (id: EasterEggId) => void
  onToast?: (msg: string) => void
}> = ({ onUnlockEgg, onToast }) => {
  const [groveState, setGroveState] = useState<'idle' | 'spraying' | 'done'>('idle')
  const [beltSpinning, setBeltSpinning] = useState(false)
  const [beltSpun, setBeltSpun] = useState(false)
  const [maskScaring, setMaskScaring] = useState(false)
  const [maskTriggered, setMaskTriggered] = useState(false)

  const handleSprayGrove = () => {
    if (groveState === 'spraying') return
    playSprayHiss()
    setGroveState('spraying')
    setTimeout(() => {
      setGroveState('done')
      onUnlockEgg?.('grove-street')
      onToast?.('TAG SPRAYED · 1 OF 100 · GROVE ST. 4-LIFE · RESPECT +')
    }, 1120)
  }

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
          All three cards are interactive · Tap each one
        </p>
      </div>

      {/* 3 Uniformly Interactive Nostalgia Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* 1. Games: FIFA 14 & GTA: San Andreas (Interactive Grove Street Spray Easter Egg!) */}
        <button
          type="button"
          onClick={handleSprayGrove}
          className={`group flex flex-col justify-between rounded-xl border bg-[var(--bg-surface)] p-5 text-left transition-all duration-200 hover:-translate-y-0.5 focus:outline-none cursor-pointer ${
            groveState === 'spraying'
              ? 'border-[#39FF14]/80 shadow-[0_0_20px_rgba(57,255,20,0.16)]'
              : 'border-[var(--border-subtle)] hover:border-[#39FF14]/60'
          }`}
          title="GTA: San Andreas · Click to spray Grove St. over the Ballas tag!"
        >
          <div className="w-full">
            <div className="flex items-start justify-between gap-3">
              <div className="flex h-18 w-18 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] transition-colors group-hover:border-[#39FF14]/60">
                <GameSprite
                  sprite="gta-sa"
                  className="mono-to-color h-13 w-13 transition-transform duration-200 group-hover:scale-110"
                />
              </div>
              <span
                className={`rounded border px-2 py-0.5 font-mono-code text-[10px] ${
                  groveState === 'done'
                    ? 'border-[#39FF14]/60 bg-[#39FF14]/15 text-[#39FF14]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--ink-muted)]'
                }`}
              >
                {groveState === 'spraying' ? 'SPRAYING' : groveState === 'done' ? '1/100 TAG' : 'GAMES'}
              </span>
            </div>

            <div className="mt-4">
              <span className="font-mono-code text-[10px] tracking-wider text-[var(--ink-muted)]">
                OPEN WORLD &amp; FOOTBALL · TAP TO TAG
              </span>
              <h3 className="mt-1 font-pixel text-base text-[var(--ink-primary)]">
                FIFA 14 &amp; GTA: SA
              </h3>
              <p className="mt-2.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                Hours spent after school scribbling San Andreas cheat codes on scrap paper, roaming
                Grove Street, and chasing last-minute winners in FIFA 14.
              </p>
            </div>

            {/* Compact Embedded Grove Street Graffiti Tag Wall */}
            <div className="relative mt-4 w-full overflow-hidden rounded-md border border-zinc-800/80 bg-[#0B0A0D] p-1.5">
              <div className="relative mx-auto w-36 overflow-hidden">
                <PixelBallasTag
                  className={
                    groveState === 'spraying'
                      ? 'opacity-80'
                      : groveState === 'done'
                        ? 'mono-to-color opacity-70'
                        : 'mono-to-color opacity-100'
                  }
                />
                {groveState !== 'idle' && (
                  <div
                    className={`absolute inset-0 ${
                      groveState === 'spraying' ? 'animate-graffiti-reveal' : 'mono-to-color'
                    }`}
                  >
                    <PixelGroveGraffiti />
                  </div>
                )}
                {groveState === 'spraying' && (
                  <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <PixelSprayCanMini spraying className="animate-spray-sweep h-9 w-8" />
                  </div>
                )}
              </div>
            </div>
          </div>
        </button>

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
