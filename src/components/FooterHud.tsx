import React, { useState } from 'react'
import { Github, Linkedin, Mail } from 'lucide-react'
import { PROFILE } from '../data/portfolio'
import type { EasterEggId } from '../data/easterEggs'
import { BadgeFootball, PixelRafaForehand, PixelChaiCup } from './PixelSprites'
import { playRooneyChant, playUnitedChant, playTennisPop } from '../utils/stratAudio'

export const FooterHud: React.FC<{
  onToast?: (msg: string) => void
  onUnlockEgg?: (id: EasterEggId) => void
}> = ({ onToast, onUnlockEgg }) => {
  const [juggles, setJuggles] = useState(0)
  const [bestJuggles, setBestJuggles] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('nipun_keepy_uppy_best')
      return saved ? parseInt(saved, 10) || 0 : 0
    } catch {
      return 0
    }
  })
  const [bouncing, setBouncing] = useState(false)
  const [vamosActive, setVamosActive] = useState(false)
  const [rafaSwinging, setRafaSwinging] = useState(false)
  const [chaiCups, setChaiCups] = useState(1)

  const handleRafaForehand = () => {
    playTennisPop()
    setVamosActive(true)
    setRafaSwinging(false)
    requestAnimationFrame(() => setRafaSwinging(true))
    setTimeout(() => setRafaSwinging(false), 600)
    onUnlockEgg?.('vamos-rafa')
  }
  const [tummyUpset, setTummyUpset] = useState(false)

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

  const handleKeepyUppy = () => {
    setJuggles((j) => {
      const next = j + 1
      if (next === 10) {
        playRooneyChant()
        onUnlockEgg?.('rooney-10')
        onToast?.('♪ STRETFORD END: “ROO-NEY! ROO-NEY!” (#10) ♪')
      } else if (next === 20 || (next > 0 && next % 20 === 0)) {
        playUnitedChant()
        onUnlockEgg?.('united-20')
        onToast?.('♪ OLD TRAFFORD: “U-NI-TED! U-NI-TED!” (20×) ♪')
      }
      if (next > bestJuggles) {
        setBestJuggles(next)
        try {
          localStorage.setItem('nipun_keepy_uppy_best', String(next))
        } catch {
          // Ignore storage quota errors
        }
      }
      return next
    })
    setBouncing(false)
    requestAnimationFrame(() => setBouncing(true))
    setTimeout(() => setBouncing(false), 480)
  }

  const isRooney = juggles === 10
  const isTwenty = juggles === 20 || (juggles > 0 && juggles % 20 === 0)

  return (
    <footer id="footer-hud" className="mt-6 border-t border-[var(--border-subtle)] pt-8 pb-14">
      {/* Interactive Easter Egg Strip (Man Utd Keepy-Uppy + Rafa 14x Clay) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
        {/* Football / Left Winger / Wayne Rooney #10 Keepy-Uppy */}
        <button
          type="button"
          onClick={handleKeepyUppy}
          className="group flex items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3.5 text-left transition-colors hover:border-red-500/60 focus:outline-none"
        >
          <div className="flex items-center gap-3.5">
            <div className={bouncing ? 'animate-ball-bounce' : ''}>
              <BadgeFootball className="mono-to-color h-8 w-8" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-pixel text-xs text-[var(--ink-primary)]">
                  KEEPY-UPPY · LW
                </span>
                {isRooney && (
                  <span className="rounded bg-[#DA291C] px-1.5 py-0.5 font-pixel text-[9px] text-white">
                    ROONEY #10!
                  </span>
                )}
                {isTwenty && (
                  <span className="rounded bg-[#DA291C] px-1.5 py-0.5 font-pixel text-[9px] text-white">
                    GGMU 20×
                  </span>
                )}
              </div>
              <p className="font-mono-code text-[10px] text-[var(--ink-muted)]">
                {juggles === 0
                  ? 'Click to juggle · Hit 10 (Rooney) or 20 (GGMU)'
                  : isRooney
                    ? '10 · Wayne Rooney. Overhead kick energy.'
                    : isTwenty
                      ? '20 · Theatre of Dreams. See you 27 Dec.'
                      : `Touches: ${juggles} · Left winger`}
              </p>
            </div>
          </div>
          <div className="text-right">
            <div className="font-pixel text-base text-[var(--ink-primary)] tabular-nums">
              {String(juggles).padStart(2, '0')}
            </div>
            {bestJuggles > 0 && (
              <div className="font-mono-code text-[9px] text-[var(--ink-muted)]">
                BEST {String(bestJuggles).padStart(2, '0')}
              </div>
            )}
          </div>
        </button>

        {/* Rafa Nadal 14x Clay Court Forehand Winner */}
        <button
          type="button"
          onClick={handleRafaForehand}
          className="group flex items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3.5 text-left transition-colors hover:border-orange-500/60 focus:outline-none cursor-pointer"
        >
          <div className="flex items-center gap-3.5 min-w-0">
            <PixelRafaForehand
              swinging={rafaSwinging}
              className="mono-to-color h-9 w-11 shrink-0"
            />
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-pixel text-xs text-[var(--ink-primary)]">
                  14× CLAY · RAFA
                </span>
                {vamosActive && (
                  <span className="rounded bg-[#C25927] px-1.5 py-0.5 font-pixel text-[9px] text-white">
                    ¡VAMOS!
                  </span>
                )}
              </div>
              <p className="font-mono-code text-[10px] text-[var(--ink-muted)]">
                {vamosActive
                  ? '“I play each point like my life depends on it.”'
                  : 'Click for a left-handed topspin forehand winner'}
              </p>
            </div>
          </div>
          <span className="shrink-0 font-mono-code text-[10px] text-[var(--ink-muted)]">
            RG14
          </span>
        </button>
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

        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {PROFILE.links.github ? (
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1.5 sm:px-3 font-mono-code text-[10px] sm:text-[11px] text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub
            </a>
          ) : (
            <span
              className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-[var(--border-subtle)] bg-[var(--bg-surface)]/50 px-2.5 py-1.5 sm:px-3 font-mono-code text-[10px] sm:text-[11px] text-[var(--ink-muted)]"
              title="GitHub link coming soon"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub · Soon
            </span>
          )}

          {PROFILE.links.linkedin ? (
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1.5 sm:px-3 font-mono-code text-[10px] sm:text-[11px] text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
            >
              <Linkedin className="h-3.5 w-3.5" />
              LinkedIn
            </a>
          ) : (
            <span
              className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-[var(--border-subtle)] bg-[var(--bg-surface)]/50 px-2.5 py-1.5 sm:px-3 font-mono-code text-[10px] sm:text-[11px] text-[var(--ink-muted)]"
              title="LinkedIn link coming soon"
            >
              <Linkedin className="h-3.5 w-3.5" />
              LinkedIn · Soon
            </span>
          )}

          <a
            href={PROFILE.links.substack}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1.5 sm:px-3 font-mono-code text-[10px] sm:text-[11px] text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
          >
            Substack
          </a>

          <a
            href={PROFILE.links.email}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1.5 sm:px-3 font-mono-code text-[10px] sm:text-[11px] text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
          >
            <Mail className="h-3.5 w-3.5" />
            Email
          </a>
        </div>
      </div>
    </footer>
  )
}
