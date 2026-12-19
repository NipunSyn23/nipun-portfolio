import React, { useState } from 'react'
import { Github, Linkedin, Mail } from 'lucide-react'
import { PROFILE } from '../data/portfolio'
import type { EasterEggId } from '../data/easterEggs'
import { PixelRafaForehand, PixelChaiCup, PixelHayCart, PixelBelieveSign, type RafaShot } from './PixelSprites'
import { playTennisPop, playTapePress } from '../utils/stratAudio'

export const FooterHud: React.FC<{
  onToast?: (msg: string) => void
  onUnlockEgg?: (id: EasterEggId) => void
  leaping?: boolean
  hayImpact?: boolean
  leapSynchronized?: boolean
}> = ({
  onToast,
  onUnlockEgg,
  leaping = false,
  hayImpact = false,
  leapSynchronized = false,
}) => {
  const [rallyStep, setRallyStep] = useState<0 | 1 | 2 | 3>(0)
  const [rafaShot, setRafaShot] = useState<RafaShot>('idle')
  const [chaiCups, setChaiCups] = useState(1)
  const [tummyUpset, setTummyUpset] = useState(false)
  const [believeStraight, setBelieveStraight] = useState(false)

  const handleRafaRally = () => {
    playTennisPop()
    const nextStep: 1 | 2 | 3 = rallyStep === 1 ? 2 : rallyStep === 2 ? 3 : 1
    const shotName: RafaShot = nextStep === 1 ? 'serve' : nextStep === 2 ? 'backhand' : 'forehand'
    setRallyStep(nextStep)
    setRafaShot('idle')
    requestAnimationFrame(() => setRafaShot(shotName))
    setTimeout(() => setRafaShot('idle'), 600)
    if (nextStep === 3) {
      onUnlockEgg?.('vamos-rafa')
    }
  }

  const handleChaiClick = () => {
    if (chaiCups >= 6) {
      setTummyUpset(true)
      onToast?.('Stop! 6 cups of chai is the limit. My tummy is upset now.')
      return
    }
    const next = chaiCups + 1
    setChaiCups(next)
    if (next === 6) {
      setTummyUpset(true)
      onUnlockEgg?.('chai-limit')
      onToast?.('6 cups of chai. Okay, my tummy is upset now!')
    }
  }

  const showHayCart = leaping || hayImpact || leapSynchronized

  return (
    <footer id="footer-hud" className="mt-6 border-t border-[var(--border-subtle)] pt-8 pb-14">
      {/* Interactive Footer Strip: Rafa 14x Clay Forehand + QCBC Rowing (transforms into Hay Cart on Leap of Faith!) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
        <button
          type="button"
          onClick={handleRafaRally}
          className="group flex w-full items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3.5 text-left transition-colors hover:border-orange-500/60 focus:outline-none cursor-pointer"
        >
          <div className="flex items-center gap-3.5 min-w-0">
            <PixelRafaForehand
              shot={rafaShot}
              className="mono-to-color h-9 w-11 shrink-0"
            />
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-pixel text-xs text-[var(--ink-primary)]">
                  POINT BY POINT
                </span>
                {rallyStep === 1 && (
                  <span className="rounded border border-orange-400/60 bg-orange-500/15 px-1.5 py-0.5 font-pixel text-[8px] text-orange-300">
                    1/3 SERVE
                  </span>
                )}
                {rallyStep === 2 && (
                  <span className="rounded border border-orange-400/60 bg-orange-500/15 px-1.5 py-0.5 font-pixel text-[8px] text-orange-300">
                    2/3 BACKHAND
                  </span>
                )}
                {rallyStep === 3 && (
                  <span className="rounded bg-[#C25927] px-1.5 py-0.5 font-pixel text-[9px] text-white">
                    ¡VAMOS!
                  </span>
                )}
              </div>
              <p className="font-mono-code text-[10px] text-[var(--ink-muted)]">
                {rallyStep === 1
                  ? 'Left-handed slice serve wide. Tap for the return.'
                  : rallyStep === 2
                    ? 'Two-handed backhand deep! Tap for the winner.'
                    : rallyStep === 3
                      ? 'Forehand winner! “I play each point like my life depends on it.”'
                      : 'Rafa’s mentality · Tap to play a 3-shot rally'}
              </p>
            </div>
          </div>
          <span className="shrink-0 font-mono-code text-[10px] text-[var(--ink-muted)]">
            GRIT
          </span>
        </button>

        {/* Right Footer Slot: Ted Lasso BELIEVE sign at rest -> transforms into the Hay Cart on Leap of Faith! */}
        <div
          id="hay-cart-landing"
          className={`group flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3.5 transition-all duration-300 ${
            hayImpact
              ? 'border-amber-400/80 bg-amber-500/10 shadow-[0_0_24px_rgba(250,204,21,0.18)]'
              : showHayCart
                ? 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-amber-500/60'
                : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-yellow-400/60'
          }`}
        >
          {showHayCart ? (
            <>
              <div className="flex items-center gap-3.5 min-w-0">
                <PixelHayCart
                  impacting={hayImpact}
                  synchronized={leapSynchronized}
                  className={hayImpact ? 'h-9 w-13 shrink-0' : 'mono-to-color h-9 w-13 shrink-0'}
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-pixel text-xs text-[var(--ink-primary)]">
                      HAY CART
                    </span>
                    {leapSynchronized && (
                      <span className="rounded border border-amber-500/60 bg-amber-500/15 px-1.5 py-0.5 font-pixel text-[8px] text-amber-300">
                        SYNCHRONIZED
                      </span>
                    )}
                  </div>
                  <p className="font-mono-code text-[10px] text-[var(--ink-muted)]">
                    {hayImpact
                      ? 'Soft landing. Nothing is true, everything is permitted.'
                      : leaping
                        ? 'Incoming dive! Brace for impact...'
                        : 'Leap of Faith landed. Safe and sound.'}
                  </p>
                </div>
              </div>
              <span className="shrink-0 font-mono-code text-[10px] text-[var(--ink-muted)]">
                AC
              </span>
            </>
          ) : (
            <button
              type="button"
              onClick={() => {
                playTapePress()
                setBelieveStraight((s) => !s)
              }}
              className="flex w-full items-center justify-between gap-3 text-left focus:outline-none cursor-pointer"
              title="Ted Lasso: Click to straighten the locker-room tape"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <PixelBelieveSign
                  straightened={believeStraight}
                  className="mono-to-color h-8 w-12 shrink-0"
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-pixel text-xs text-[var(--ink-primary)]">
                      BELIEVE
                    </span>
                    {believeStraight && (
                      <span className="rounded bg-yellow-400/20 border border-yellow-400/60 px-1.5 py-0.5 font-pixel text-[8px] text-yellow-300">
                        TAPED
                      </span>
                    )}
                  </div>
                  <p className="font-mono-code text-[10px] text-[var(--ink-muted)]">
                    {believeStraight
                      ? 'Ted Lasso · Taped back together. Believe in believe.'
                      : 'Torn in half · Tap to tape it back together'}
                  </p>
                </div>
              </div>
              <span className="shrink-0 font-mono-code text-[10px] text-[var(--ink-muted)]">
                AFC
              </span>
            </button>
          )}
        </div>
      </div>

      {/* Bottom Metadata, Steaming Chai Cup & Links */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 font-mono-code text-[11px] text-[var(--ink-muted)]">
          <button
            type="button"
            onClick={handleChaiClick}
            className={`group inline-flex items-center gap-1.5 rounded-md border px-2 py-1 transition-colors ${
              tummyUpset
                ? 'border-amber-500/70 bg-amber-500/10'
                : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-amber-500/60'
            }`}
            title={
              tummyUpset
                ? 'My tummy is upset now. No more chai!'
                : 'Powered by chai. Click to pour another cup'
            }
          >
            <PixelChaiCup className="mono-to-color h-4 w-4" />
            <span className="text-[10px] text-[var(--ink-secondary)]">×{chaiCups}</span>
          </button>
          <span>
            <span className="text-[var(--ink-primary)]">{PROFILE.name}</span> ·{' '}
            {tummyUpset ? (
              <span className="text-amber-400">MY TUMMY IS UPSET NOW (MAX 6 CHAI)</span>
            ) : (
              `${PROFILE.college} · FUELED BY CHAI`
            )}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {PROFILE.links.github && (
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 font-mono-code text-xs text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub
            </a>
          )}

          {PROFILE.links.linkedin && (
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 font-mono-code text-xs text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
            >
              <Linkedin className="h-3.5 w-3.5" />
              LinkedIn
            </a>
          )}

          <a
            href={PROFILE.links.substack}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 font-mono-code text-xs text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
          >
            Substack
          </a>

          <a
            href={PROFILE.links.email}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 font-mono-code text-xs text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
          >
            <Mail className="h-3.5 w-3.5" />
            Email
          </a>
        </div>
      </div>
    </footer>
  )
}
