import React, { useEffect, useRef, useState } from 'react'
import { ArrowDownRight, ArrowUpRight, FileText, Linkedin } from 'lucide-react'
import { PROFILE } from '../data/portfolio'
import type { EasterEggId } from '../data/easterEggs'
import {
  MathematicalBridgeBackdrop,
  PixelHeroAvatar,
  PixelSprayCanMini,
  PixelBallasTag,
  PixelGroveGraffiti,
  BadgeBuilder,
  BadgeRowing,
  BadgeStrat,
  BadgeGlobe,
} from './PixelSprites'
import { playSprayHiss, playRooneyChant, playUnitedChant } from '../utils/stratAudio'

const BADGES = [
  {
    id: 'builds',
    label: 'BUILDER · PM',
    hint: 'Click to jump to Builds',
    href: '#builds',
    external: false,
    icon: BadgeBuilder,
    accentClass: 'hover:border-sky-400/70',
  },
  {
    id: 'rowing',
    label: "QUEENS' COLLEGE",
    hint: "Queens' College, Cambridge · Bow pair, Seat 2 (opens queens.cam.ac.uk)",
    href: 'https://www.queens.cam.ac.uk/',
    external: true,
    icon: BadgeRowing,
    accentClass: 'hover:border-emerald-400/70',
  },
  {
    id: 'strat',
    label: 'STRATOCASTER',
    hint: 'Fender Stratocaster · Click to jump to Snow (Hey Oh) riff',
    href: '#strat-riff',
    external: false,
    icon: BadgeStrat,
    accentClass: 'hover:border-amber-400/80',
  },
  {
    id: 'travels',
    label: 'WORLD MAP',
    hint: 'Places I have travelled to · Jump to World Map',
    href: '#travels',
    external: false,
    icon: BadgeGlobe,
    accentClass: 'hover:border-sky-400/80',
  },
]

function formatZoneTime(date: Date, timeZone: string): { hours: string; minutes: string; tz: string } {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZoneName: 'short',
  }).formatToParts(date)

  const hours = parts.find((p) => p.type === 'hour')?.value ?? '00'
  const minutes = parts.find((p) => p.type === 'minute')?.value ?? '00'
  const tz = parts.find((p) => p.type === 'timeZoneName')?.value ?? ''
  return { hours, minutes, tz }
}

function getOldTraffordStory(now: Date): string {
  const todayUtc = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate())
  const matchUtc = Date.UTC(2026, 11, 27) // 27 Dec 2026
  const diffDays = Math.round((matchUtc - todayUtc) / 86400000)

  if (diffDays > 1) {
    return `27 Dec: ${diffDays} days until my first ever match at Old Trafford! GGMU.`
  }
  if (diffDays === 1) {
    return '27 Dec: Tomorrow! First ever match at Old Trafford. GGMU!'
  }
  if (diffDays === 0) {
    return 'MATCHDAY AT OLD TRAFFORD! First ever game at the Theatre of Dreams. GGMU!'
  }
  return '27 Dec 2026: First ever match at Old Trafford. Theatre of Dreams.'
}

export const HeroBanner: React.FC<{
  onUnlockEgg?: (id: EasterEggId) => void
  onToast?: (msg: string) => void
}> = ({ onUnlockEgg, onToast }) => {
  const [activeHint, setActiveHint] = useState<string | null>(null)
  const [activeTileStory, setActiveTileStory] = useState<string | null>(null)
  const [groveState, setGroveState] = useState<'idle' | 'spraying' | 'done'>('idle')
  const [heroKicks, setHeroKicks] = useState(0)

  const handleSprayGrove = () => {
    if (groveState === 'spraying') return
    playSprayHiss()
    setGroveState('spraying')
    setActiveTileStory('Spraying over rival turf...')
    setTimeout(() => {
      setGroveState('done')
      setActiveTileStory('TAG SPRAYED · 1 OF 100 · GROVE ST. 4-LIFE · RESPECT +')
      onUnlockEgg?.('grove-street')
    }, 1120)
  }
  const [ballState, setBallState] = useState<{
    y: number
    x: number
    rot: number
    footLift: number
    activeFoot: 'left' | 'right'
  }>({ y: 0, x: 0, rot: 0, footLift: 0, activeFoot: 'right' })
  const [now, setNow] = useState<Date>(() => new Date())

  // Snappy alternating-leg gravity physics for fast, controlled keepy-ups!
  // Ball arcs briskly (~0.36s per touch) between right instep (x=0) and left instep (x=-20).
  const physRef = useRef({
    y: 0,
    x: 0,
    targetX: 0,
    vy: 0,
    rot: 0,
    vrot: 0,
    footLift: 0,
    activeFoot: 'right' as 'left' | 'right',
    touchCount: 0,
    queuedKicks: 0,
    active: false,
    lastTime: 0,
    rafId: 0,
  })

  useEffect(() => {
    const p = physRef.current
    return () => {
      if (p.rafId) cancelAnimationFrame(p.rafId)
    }
  }, [])

  const registerTouch = (nextCount: number) => {
    setHeroKicks(nextCount)
    if (nextCount === 10) {
      playRooneyChant()
      onUnlockEgg?.('hero-juggle')
      onToast?.('♪ STRETFORD END: “ROO-NEY! ROO-NEY!” (#10) ♪')
      setActiveHint('10 KEEPY-UPS · ROONEY #10! Keep going to 20 for United!')
    } else if (nextCount === 20 || (nextCount > 0 && nextCount % 20 === 0)) {
      playUnitedChant()
      onUnlockEgg?.('hero-juggle')
      onToast?.('♪ OLD TRAFFORD: “U-NI-TED! U-NI-TED!” (20×) ♪')
      setActiveHint('20 KEEPY-UPS · THEATRE OF DREAMS! SEE YOU 27 DEC.')
    } else {
      setActiveHint(`KEEPY-UP ×${nextCount} · Tap fast to alternate feet!`)
    }
  }

  const executeBootTap = () => {
    const p = physRef.current
    p.touchCount += 1
    // Alternate right -> left -> right -> left for fast two-footed juggling
    const kickingFoot: 'left' | 'right' = p.touchCount % 2 === 1 ? 'right' : 'left'
    p.activeFoot = kickingFoot
    p.x = kickingFoot === 'right' ? 0 : -20
    // Arc the ball toward the opposite foot for the next touch (or settle back on right if idle)
    p.targetX = kickingFoot === 'right' ? -20 : 0
    p.footLift = 1
    p.y = -2
    p.vy = -114 - Math.random() * 8 // Brisk ~0.36s keepy-up cadence
    p.vrot = kickingFoot === 'right' ? -260 : 260
    registerTouch(p.touchCount)
  }

  const startPhysicsLoop = () => {
    const p = physRef.current
    if (p.active) return
    p.active = true
    p.lastTime = performance.now()

    const step = (ts: number) => {
      const dt = Math.min(0.033, (ts - p.lastTime) / 1000)
      p.lastTime = ts

      const GRAVITY = 640
      p.vy += GRAVITY * dt
      p.y += p.vy * dt
      p.rot += p.vrot * dt

      // Smoothly glide ball horizontally toward the waiting foot when chaining, or back to right boot when settling
      const destX = p.queuedKicks > 0 || p.vy < 0 ? p.targetX : 0
      p.x += (destX - p.x) * Math.min(1, dt * 8.5)

      if (p.y < -22) {
        p.y = -22
        if (p.vy < 0) p.vy = 0
      }

      if (p.footLift > 0) {
        p.footLift = Math.max(0, p.footLift - dt * 9.5)
      }

      // Chain next alternating-foot kick as soon as ball re-enters strike zone
      if (p.y >= -3 && p.vy > 0 && p.queuedKicks > 0) {
        p.queuedKicks -= 1
        executeBootTap()
      } else if (p.y >= 0) {
        p.y = 0
        if (Math.abs(p.vy) > 26) {
          p.vy = -p.vy * 0.2
          p.vrot *= 0.35
        } else {
          p.vy = 0
          p.vrot = 0
          p.x = 0
          p.activeFoot = 'right'
          p.footLift = 0
          p.queuedKicks = 0
          p.active = false
          setBallState({ y: 0, x: 0, rot: p.rot, footLift: 0, activeFoot: 'right' })
          return
        }
      }

      setBallState({
        y: p.y,
        x: p.x,
        rot: p.rot,
        footLift: p.footLift,
        activeFoot: p.activeFoot,
      })
      p.rafId = requestAnimationFrame(step)
    }

    p.rafId = requestAnimationFrame(step)
  }

  const handleHeroKick = () => {
    const p = physRef.current
    if (p.y >= -6 && p.vy >= -15) {
      executeBootTap()
      startPhysicsLoop()
    } else {
      p.queuedKicks = Math.min(3, p.queuedKicks + 1)
      startPhysicsLoop()
    }
  }

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const cambridge = formatZoneTime(now, 'Europe/London')
  const nainital = formatZoneTime(now, 'Asia/Kolkata')
  const colonVisible = now.getSeconds() % 2 === 0
  const oldTraffordStory = getOldTraffordStory(now)

  return (
    <section id="top" className="pt-20 sm:pt-24 pb-10">
      {/* Clash-Royale-Inspired Break-the-Frame Banner */}
      <div className="relative">
        {/* Main Banner Ribbon Container */}
        <div className="group relative rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] overflow-visible shadow-[0_0_0_1px_rgba(255,255,255,0.02)]">
          {/* Mathematical Bridge Pixel Backdrop */}
          <div className="relative h-52 sm:h-64 w-full overflow-hidden rounded-xl">
            <MathematicalBridgeBackdrop className="mono-to-color" />
            <div className="dither-overlay absolute inset-0 pointer-events-none" />
            {/* Subtle editorial vignette for crisp legibility */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/90 via-[#09090B]/20 to-transparent pointer-events-none" />

            {/* Top-left coordinate stamp */}
            <div className="absolute top-3 left-3 sm:top-4 sm:left-4 flex items-center gap-2 max-w-[58%] sm:max-w-none">
              <span className="inline-flex items-center gap-1.5 rounded-md border border-zinc-700/80 bg-zinc-950/80 backdrop-blur-sm px-2 py-1 sm:px-2.5 font-pixel text-[8px] sm:text-[10px] text-zinc-200 tracking-wider truncate">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400 animate-pulse" />
                <span className="truncate">{PROFILE.college}</span>
              </span>
            </div>

            {/* Bottom-right subtle Mathematical Bridge caption (clear of the top-right avatar) */}
            <div className="hidden sm:flex absolute bottom-3 right-4 items-center rounded-md border border-zinc-800/80 bg-zinc-950/75 backdrop-blur-sm px-2.5 py-1 font-mono-code text-[10px] text-zinc-400">
              52.2025° N, 0.1146° E · MATHEMATICAL BRIDGE
            </div>
          </div>

          {/* Break-the-Frame Pixel Footballer popping cleanly above the top-right border (never overlaps Queens' pill on mobile) */}
          <div className="pointer-events-none absolute -top-8 sm:-top-10 right-3 sm:right-10 z-20">
            <button
              type="button"
              onClick={handleHeroKick}
              onMouseEnter={() =>
                setActiveHint(
                  heroKicks > 0
                    ? `KEEPY-UP ×${heroKicks} · Click to kick again`
                    : 'Click the footballer to do a keepy-up!',
                )
              }
              onMouseLeave={() => setActiveHint(null)}
              className="group/avatar pointer-events-auto relative cursor-pointer focus:outline-none"
              title="Click to do a keepy-up!"
              aria-label="Click pixel Nipun to do a keepy-up with the football"
            >
              {heroKicks > 0 && (
                <span
                  className={`absolute -top-2 -right-1 rounded px-1.5 py-0.5 font-pixel text-[9px] shadow-md ${
                    heroKicks === 10 || heroKicks === 20
                      ? 'bg-[#DA291C] text-white'
                      : 'border border-zinc-700 bg-zinc-950/90 text-zinc-100'
                  }`}
                >
                  {heroKicks === 10 ? '#10' : heroKicks === 20 ? 'GGMU' : `×${heroKicks}`}
                </span>
              )}
              <PixelHeroAvatar
                ballOffsetY={ballState.y}
                ballOffsetX={ballState.x}
                ballRotation={ballState.rot}
                footLift={ballState.footLift}
                activeFoot={ballState.activeFoot}
                className="mono-to-color w-28 h-32 sm:w-36 sm:h-40 drop-shadow-[0_10px_18px_rgba(0,0,0,0.75)]"
              />
            </button>
          </div>

          {/* Overlapping Mastery Badges along the bottom edge (Clash Royale style) */}
          <div className="absolute -bottom-6 left-4 sm:left-6 z-20 flex items-center gap-2.5 sm:gap-3">
            {BADGES.map((badge) => {
              const Icon = badge.icon
              return (
                <a
                  key={badge.id}
                  href={badge.href}
                  target={badge.external ? '_blank' : undefined}
                  rel={badge.external ? 'noreferrer' : undefined}
                  onMouseEnter={() => setActiveHint(`${badge.label}: ${badge.hint}`)}
                  onMouseLeave={() => setActiveHint(null)}
                  onFocus={() => setActiveHint(`${badge.label}: ${badge.hint}`)}
                  onBlur={() => setActiveHint(null)}
                  className={`group/badge relative flex h-12 w-12 sm:h-13 sm:w-13 items-center justify-center rounded-lg border-2 border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-lg transition-all duration-200 hover:-translate-y-1 ${badge.accentClass}`}
                  aria-label={badge.hint}
                  title={badge.hint}
                >
                  <Icon className="mono-to-color h-7 w-7 sm:h-8 sm:w-8" />
                </a>
              )
            })}
          </div>
        </div>

        {/* Badge hover readout strip */}
        <div className="mt-9 flex items-center justify-between min-h-[20px]">
          <p className="font-mono-code text-[11px] text-[var(--ink-muted)] transition-opacity duration-200">
            {activeHint ? `> ${activeHint}` : `> Hover badges & pixel art to reveal color`}
          </p>
        </div>
      </div>

      {/* Player Identity & Bio Block */}
      <div className="mt-4 flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-8 border-b border-[var(--border-subtle)] pb-8">
        <div className="min-w-0 max-w-xl">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="font-pixel text-3xl sm:text-4xl tracking-tight text-[var(--ink-primary)]">
              {PROFILE.name}
            </h1>
            <span className="rounded border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono-code text-[11px] text-[var(--ink-secondary)]">
              {PROFILE.handle}
            </span>
          </div>

          <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[var(--ink-secondary)]">
            {PROFILE.bio}
          </p>

          {/* Single-Line Recruiter / Collaborator Action Row */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <a
              href="#contact"
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md bg-[var(--ink-primary)] px-3 py-1.5 font-pixel text-[10px] text-[var(--bg-canvas)] transition-opacity hover:opacity-90"
            >
              WORK WITH ME
              <ArrowDownRight className="h-3 w-3" />
            </a>
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono-code text-[11px] text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
            >
              <FileText className="h-3 w-3" />
              Resume
            </a>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono-code text-[11px] text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
            >
              <Linkedin className="h-3 w-3" />
              LinkedIn
              <ArrowUpRight className="h-3 w-3 text-[var(--ink-muted)]" />
            </a>
          </div>
        </div>

        {/* Personal Hardware Strip: Centered GTA Grove Street Spray Wall + Clocks, 23, & 27.12 */}
        <div className="flex shrink-0 flex-col items-center gap-2.5">
          {/* GTA: San Andreas "Tagging Up Turf" Centered Spray Wall directly above the numbers */}
          <button
            type="button"
            onClick={handleSprayGrove}
            onMouseEnter={() =>
              setActiveTileStory(
                groveState === 'done'
                  ? 'TAG SPRAYED · 1 OF 100 · GROVE ST. 4-LIFE · RESPECT +'
                  : 'GTA: San Andreas · Click to spray Grove St. over the Ballas tag!',
              )
            }
            onMouseLeave={() => setActiveTileStory(null)}
            className={`group group/tag relative flex w-full max-w-[272px] flex-col items-center justify-center overflow-hidden rounded-lg border p-2.5 transition-all duration-200 cursor-pointer focus:outline-none ${
              groveState === 'spraying'
                ? 'border-[#39FF14]/60 bg-[#0B0A0D] shadow-[0_0_20px_rgba(57,255,20,0.14)]'
                : groveState === 'done'
                  ? 'border-[var(--border-subtle)] bg-[#0B0A0D] hover:border-[#39FF14]/60 hover:shadow-[0_0_20px_rgba(57,255,20,0.14)]'
                  : 'border-[var(--border-subtle)] bg-[#0B0A0D] hover:border-purple-500/70'
            }`}
            title="GTA: San Andreas · Click to spray Grove St. 4-Life over the Ballas tag"
          >
            {/* Layered Graffiti Wall: Monochrome at rest -> Full color on hover (and during active spray) */}
            <div className="relative w-44 overflow-hidden rounded-sm border border-zinc-800/90">
              {/* Base layer: Rival BALLAS tag */}
              <PixelBallasTag
                className={
                  groveState === 'idle'
                    ? 'mono-to-color opacity-100'
                    : groveState === 'spraying'
                      ? 'opacity-80'
                      : 'mono-to-color opacity-70'
                }
              />

              {/* Top layer: Neon-Green GROVE -ST- 4-LIFE sprayed right on top of BALLAS! */}
              {groveState !== 'idle' && (
                <div
                  className={`absolute inset-0 ${
                    groveState === 'spraying' ? 'animate-graffiti-reveal' : 'mono-to-color'
                  }`}
                >
                  <PixelGroveGraffiti />
                </div>
              )}

              {/* Sweeping Spray Can + Aerosol Mist during active spray */}
              {groveState === 'spraying' && (
                <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <PixelSprayCanMini spraying className="animate-spray-sweep h-11 w-10" />
                </div>
              )}
            </div>

            {/* Clean GTA Action Bar directly beneath the graffiti wall (never covers BALLAS!) */}
            <div className="mt-2 flex items-center justify-center gap-2">
              {groveState === 'idle' ? (
                <>
                  <PixelSprayCanMini className="mono-to-color h-6 w-5 transition-transform duration-200 group-hover/tag:-rotate-12 group-hover/tag:scale-110" />
                  <span className="font-pixel text-[10px] tracking-wider text-zinc-100 group-hover/tag:text-[#39FF14]">
                    SPRAY OVER BALLAS
                  </span>
                  <span className="font-mono-code text-[9px] text-zinc-500">0/100</span>
                </>
              ) : groveState === 'spraying' ? (
                <span className="font-pixel text-[9px] tracking-widest text-[#39FF14] animate-pulse">
                  SPRAYING TURF...
                </span>
              ) : (
                <div className="mono-to-color flex items-center gap-2 font-pixel text-[9px] tracking-widest">
                  <span className="text-[#39FF14]">TAG 1 / 100</span>
                  <span className="text-amber-300">RESPECT +</span>
                </div>
              )}
            </div>
          </button>

          <div className="grid w-full grid-cols-2 gap-2.5 sm:flex sm:w-auto sm:flex-wrap sm:items-center sm:justify-center">
            {/* Cambridge Live Digital Clock */}
            <button
              type="button"
              onMouseEnter={() =>
                setActiveTileStory("Cambridge, UK · Queens' College, Bow pair, Seat 2 on the Cam")
              }
              onMouseLeave={() => setActiveTileStory(null)}
              onClick={() =>
                setActiveTileStory("Cambridge, UK · Queens' College, Bow pair, Seat 2 on the Cam")
              }
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-center transition-colors hover:border-[var(--border-strong)] focus:outline-none"
            >
              <div className="font-pixel text-base text-[var(--ink-primary)] tabular-nums">
                {cambridge.hours}
                <span className={colonVisible ? 'opacity-100' : 'opacity-25'}>:</span>
                {cambridge.minutes}
              </div>
              <div className="font-mono-code text-[9px] uppercase tracking-wider text-[var(--ink-muted)]">
                Cambridge · {cambridge.tz}
              </div>
            </button>

            {/* Nainital Live Digital Clock */}
            <button
              type="button"
              onMouseEnter={() =>
                setActiveTileStory('Nainital, India · Misty morning walks around Naini Lake (IST)')
              }
              onMouseLeave={() => setActiveTileStory(null)}
              onClick={() =>
                setActiveTileStory('Nainital, India · Misty morning walks around Naini Lake (IST)')
              }
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-center transition-colors hover:border-[var(--border-strong)] focus:outline-none"
            >
              <div className="font-pixel text-base text-[var(--ink-primary)] tabular-nums">
                {nainital.hours}
                <span className={colonVisible ? 'opacity-100' : 'opacity-25'}>:</span>
                {nainital.minutes}
              </div>
              <div className="font-mono-code text-[9px] uppercase tracking-wider text-[var(--ink-muted)]">
                Nainital · IST
              </div>
            </button>

            {/* Favourite Number: 23 */}
            <button
              type="button"
              onMouseEnter={() => setActiveTileStory('23: My favourite number')}
              onMouseLeave={() => setActiveTileStory(null)}
              onClick={() => setActiveTileStory('23: My favourite number')}
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-center transition-colors hover:border-[var(--border-strong)] focus:outline-none"
            >
              <div className="font-pixel text-base text-[var(--ink-primary)]">23</div>
              <div className="font-mono-code text-[9px] uppercase tracking-wider text-[var(--ink-muted)]">
                Fav No.
              </div>
            </button>

            {/* First Match at Old Trafford: 27.12 */}
            <button
              type="button"
              onMouseEnter={() => setActiveTileStory(oldTraffordStory)}
              onMouseLeave={() => setActiveTileStory(null)}
              onClick={() => setActiveTileStory(oldTraffordStory)}
              className="group/ot rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-center transition-colors hover:border-[#DA291C]/80 focus:outline-none"
            >
              <div className="font-pixel text-base text-[var(--ink-primary)] transition-colors group-hover/ot:text-[#DA291C]">
                27.12
              </div>
              <div className="font-mono-code text-[9px] uppercase tracking-wider text-[var(--ink-muted)]">
                Old Trafford
              </div>
            </button>
          </div>

          {/* Story Readout Line */}
          <p className="min-h-[16px] font-mono-code text-[10px] text-[var(--ink-muted)]">
            {activeTileStory ? `↳ ${activeTileStory}` : '↳ Hover any number for the story behind it'}
          </p>
        </div>
      </div>
    </section>
  )
}
