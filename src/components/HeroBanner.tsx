import React, { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Calendar, FileText, Linkedin } from 'lucide-react'
import { PROFILE, FORMAL_DINNERS_COUNT } from '../data/portfolio'
import type { EasterEggId } from '../data/easterEggs'
import {
  MathematicalBridgeBackdrop,
  PixelHeroAvatar,
  BadgeBuilder,
  BadgeRowing,
  BadgeStrat,
  BadgeGlobe,
} from './PixelSprites'
import { playAppleDrop, playRooneyChant, playUnitedChant } from '../utils/stratAudio'

const BADGES = [
  {
    id: 'builds',
    label: 'BUILDER',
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
  const [newtonMyth, setNewtonMyth] = useState(false)
  const [activeTileStory, setActiveTileStory] = useState<string | null>(null)
  const hintTimerRef = useRef<number | null>(null)
  const tileTimerRef = useRef<number | null>(null)

  const flashHint = (msg: string | null, autoClearMs = 0) => {
    if (hintTimerRef.current) {
      window.clearTimeout(hintTimerRef.current)
      hintTimerRef.current = null
    }
    setActiveHint(msg)
    if (msg && autoClearMs > 0) {
      hintTimerRef.current = window.setTimeout(() => {
        setActiveHint(null)
        hintTimerRef.current = null
      }, autoClearMs)
    }
  }

  const flashTileStory = (msg: string | null, autoClearMs = 0) => {
    if (tileTimerRef.current) {
      window.clearTimeout(tileTimerRef.current)
      tileTimerRef.current = null
    }
    setActiveTileStory(msg)
    if (msg && autoClearMs > 0) {
      tileTimerRef.current = window.setTimeout(() => {
        setActiveTileStory(null)
        tileTimerRef.current = null
      }, autoClearMs)
    }
  }

  useEffect(() => {
    return () => {
      if (hintTimerRef.current) window.clearTimeout(hintTimerRef.current)
      if (tileTimerRef.current) window.clearTimeout(tileTimerRef.current)
    }
  }, [])
  const [heroKicks, setHeroKicks] = useState(0)
  const [isJuggling, setIsJuggling] = useState(false)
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
      flashHint('10 KEEPY-UPS · ROONEY #10! Keep going to 20 for United!', 3500)
    } else if (nextCount === 20 || (nextCount > 0 && nextCount % 20 === 0)) {
      playUnitedChant()
      onUnlockEgg?.('hero-juggle')
      onToast?.('♪ OLD TRAFFORD: “U-NI-TED! U-NI-TED!” (20×) ♪')
      flashHint('20 KEEPY-UPS · THEATRE OF DREAMS! SEE YOU 27 DEC.', 3500)
    } else {
      flashHint(`KEEPY-UP ×${nextCount}`, 2200)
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
    setIsJuggling(true)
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
          setIsJuggling(false)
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
  const cambridgeHour = parseInt(cambridge.hours, 10) || 21
  const cambridgeSkyLabel =
    cambridgeHour >= 5 && cambridgeHour <= 8
      ? 'DAWN'
      : cambridgeHour >= 9 && cambridgeHour <= 16
        ? 'DAYLIGHT'
        : cambridgeHour >= 17 && cambridgeHour <= 19
          ? 'GOLDEN DUSK'
          : 'FORMAL NIGHT'
  const nainital = formatZoneTime(now, 'Asia/Kolkata')
  const colonVisible = now.getSeconds() % 2 === 0
  const oldTraffordStory = getOldTraffordStory(now)

  return (
    <section id="top" className="pt-6 sm:pt-10 pb-8 sm:pb-10">
      {/* Clash-Royale-Inspired Break-the-Frame Banner */}
      <div className="relative">
        {/* Main Banner Ribbon Container */}
        <div className="group relative rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] overflow-visible shadow-[0_0_0_1px_rgba(255,255,255,0.02)]">
          {/* Mathematical Bridge Pixel Backdrop (synced to live Cambridge sky!) */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => {
              const next = !newtonMyth
              setNewtonMyth(next)
              playAppleDrop()
              if (next) {
                flashHint(
                  'NEWTON MYTH: Legend says Isaac Newton built this without bolts. Fact: He died 22 yrs earlier (1749, Wm. Etheridge).',
                  6000,
                )
                onToast?.('Myth: Newton built it without bolts. Fact: Built 1749 (22 yrs after his death)!')
              } else {
                flashHint(null)
              }
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                const next = !newtonMyth
                setNewtonMyth(next)
                playAppleDrop()
              }
            }}
            title="Mathematical Bridge (1749) · Click for the Isaac Newton myth"
            className="relative h-52 sm:h-64 w-full overflow-hidden rounded-xl cursor-pointer focus:outline-none"
          >
            <MathematicalBridgeBackdrop
              cambridgeHour={cambridgeHour}
              highlightTruss={newtonMyth}
              className={newtonMyth ? '' : 'mono-to-color'}
            />
            <div className="dither-overlay absolute inset-0 pointer-events-none" />
            {/* Subtle editorial vignette for crisp legibility */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/90 via-[#09090B]/20 to-transparent pointer-events-none" />

            {/* Top-left coordinate stamp & Top-right Cambridge Formal Hall counter */}
            <div className="absolute top-3 left-3 sm:top-4 sm:left-4 flex items-center gap-2 max-w-[56%] sm:max-w-none">
              <span className="inline-flex items-center gap-1.5 rounded-md border border-zinc-700/80 bg-zinc-950/80 backdrop-blur-sm px-2 py-1 sm:px-2.5 font-pixel text-[8px] sm:text-[10px] text-zinc-200 tracking-wider truncate">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400 animate-pulse" />
                <span className="truncate">{PROFILE.college}</span>
              </span>
            </div>

            <div
              className="absolute top-3 right-3 sm:top-4 sm:right-4 flex items-center"
              title={`Cambridge Formal Halls attended so far: ${FORMAL_DINNERS_COUNT}`}
            >
              <span className="inline-flex items-center gap-1.5 rounded-md border border-zinc-700/80 bg-zinc-950/80 backdrop-blur-sm px-2 py-1 sm:px-2.5 font-pixel text-[8px] sm:text-[10px] text-zinc-200 tracking-wider">
                FORMALS: {String(FORMAL_DINNERS_COUNT).padStart(2, '0')}
              </span>
            </div>

            {/* Bottom-right live Cambridge sky caption */}
            <div className="hidden sm:flex absolute bottom-3 right-4 items-center rounded-md border border-zinc-800/80 bg-zinc-950/75 backdrop-blur-sm px-2.5 py-1 font-mono-code text-[10px] text-zinc-300">
              52.2025° N, 0.1146° E · MATHEMATICAL BRIDGE · {cambridgeSkyLabel}
            </div>
          </div>

          {/* Overlapping Mastery Badges along the bottom edge */}
          <div className="absolute -bottom-6 left-4 sm:left-6 z-20 flex items-center gap-2.5 sm:gap-3">
            {BADGES.map((badge) => {
              const Icon = badge.icon
              return (
                <a
                  key={badge.id}
                  href={badge.href}
                  target={badge.external ? '_blank' : undefined}
                  rel={badge.external ? 'noreferrer' : undefined}
                  onMouseEnter={() => flashHint(`${badge.label}: ${badge.hint}`)}
                  onMouseLeave={() => flashHint(null)}
                  onFocus={() => flashHint(`${badge.label}: ${badge.hint}`, 3500)}
                  onBlur={() => flashHint(null)}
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

        {/* Badge readout strip */}
        <div className="mt-9 flex items-center justify-between min-h-[20px]">
          <p className="font-mono-code text-xs text-[var(--ink-muted)] transition-opacity duration-200">
            {activeHint ? `> ${activeHint}` : ''}
          </p>
        </div>
      </div>

      {/* Identity, Credentials & Calm Personal Hardware Column */}
      <div className="mt-4 flex flex-col gap-6 md:flex-row md:items-start md:justify-between md:gap-8 border-b border-[var(--border-subtle)] pb-8">
        <div className="min-w-0 flex-1 max-w-xl">
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="font-pixel text-2xl sm:text-3xl tracking-tight text-[var(--ink-primary)]">
              {PROFILE.name}
            </h1>
            <span className="rounded border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono-code text-[11px] text-[var(--ink-secondary)]">
              {PROFILE.handle}
            </span>
          </div>

          <p className="mt-2 font-mono-code text-xs text-[var(--ink-primary)]/90">
            {PROFILE.role}
          </p>

          <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[var(--ink-secondary)]">
            {PROFILE.bio}
          </p>

          {/* Single-Line Recruiter / Collaborator Action Row (touch-friendly 38px+ height) */}
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <a
              href={PROFILE.links.calendar}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[var(--ink-primary)] px-3.5 py-2 font-pixel text-[10px] text-[var(--bg-canvas)] transition-opacity hover:opacity-90"
            >
              <Calendar className="h-3.5 w-3.5" />
              BOOK 15-MIN CALL
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2 font-mono-code text-xs text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
            >
              <FileText className="h-3.5 w-3.5" />
              Resume
            </a>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2 font-mono-code text-xs text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
            >
              <Linkedin className="h-3.5 w-3.5" />
              LinkedIn
              <ArrowUpRight className="h-3.5 w-3.5 text-[var(--ink-muted)]" />
            </a>
          </div>
        </div>

        {/* Fixed-Width Personal Hardware Column (zero horizontal or vertical layout shift on hover!) */}
        <div className="flex w-full md:w-[276px] shrink-0 flex-col gap-2.5">
          {/* 2x2 Clocks & Personal Numbers */}
          <div className="grid w-full grid-cols-2 gap-2">
            {/* Cambridge Live Digital Clock */}
            <button
              type="button"
              onMouseEnter={() =>
                flashTileStory(
                  `Cambridge, UK · Queens' College · ${FORMAL_DINNERS_COUNT} Formal Halls attended`,
                )
              }
              onMouseLeave={() => flashTileStory(null)}
              onClick={() =>
                flashTileStory(
                  `Cambridge, UK · Queens' College · ${FORMAL_DINNERS_COUNT} Formal Halls attended`,
                  4000,
                )
              }
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-2 text-center transition-colors hover:border-[var(--border-strong)] focus:outline-none cursor-pointer"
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
                flashTileStory('Nainital, India · Misty morning walks around Naini Lake (IST)')
              }
              onMouseLeave={() => flashTileStory(null)}
              onClick={() =>
                flashTileStory('Nainital, India · Misty morning walks around Naini Lake (IST)', 4000)
              }
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-2 text-center transition-colors hover:border-[var(--border-strong)] focus:outline-none cursor-pointer"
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
              onMouseEnter={() => flashTileStory('23: My favourite number')}
              onMouseLeave={() => flashTileStory(null)}
              onClick={() => flashTileStory('23: My favourite number', 4000)}
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-2 text-center transition-colors hover:border-[var(--border-strong)] focus:outline-none cursor-pointer"
            >
              <div className="font-pixel text-base text-[var(--ink-primary)]">23</div>
              <div className="font-mono-code text-[9px] uppercase tracking-wider text-[var(--ink-muted)]">
                Fav No.
              </div>
            </button>

            {/* First Match at Old Trafford: 27.12 */}
            <button
              type="button"
              onMouseEnter={() => flashTileStory(oldTraffordStory)}
              onMouseLeave={() => flashTileStory(null)}
              onClick={() => flashTileStory(oldTraffordStory, 4000)}
              className="group/ot rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-2 text-center transition-colors hover:border-[#DA291C]/80 focus:outline-none cursor-pointer"
            >
              <div className="font-pixel text-base text-[var(--ink-primary)] transition-colors group-hover/ot:text-[#DA291C]">
                27.12
              </div>
              <div className="font-mono-code text-[9px] uppercase tracking-wider text-[var(--ink-muted)]">
                Old Trafford
              </div>
            </button>
          </div>

          {/* Transient Story Readout (auto-clears on tap; zero dead space when empty on mobile) */}
          {activeTileStory && (
            <p className="min-h-[20px] font-mono-code text-[11px] leading-snug text-[var(--ink-muted)]">
              &gt; {activeTileStory}
            </p>
          )}

          {/* Grounded Old Trafford Pitch Mini-Card: Man Utd Keepy-Uppy */}
          <button
            type="button"
            onClick={handleHeroKick}
            className="group relative flex w-full items-center justify-between gap-3 overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-left transition-colors hover:border-[#DA291C]/80 cursor-pointer focus:outline-none"
            title="Tap fast to do two-footed keepy-ups! (10 for Rooney, 20 for United)"
            aria-label="Tap to juggle with pixel Nipun in a Manchester United jersey"
          >
            {/* Subtle pixel grass turf line along the bottom */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1.5 bg-emerald-600/35 group-hover:bg-emerald-500/60 transition-colors" />

            <div className="flex items-center gap-2.5 min-w-0">
              <div className="relative flex h-11 w-11 shrink-0 items-end justify-center">
                <PixelHeroAvatar
                  ballOffsetY={ballState.y}
                  ballOffsetX={ballState.x}
                  ballRotation={ballState.rot}
                  footLift={ballState.footLift}
                  activeFoot={ballState.activeFoot}
                  className="mono-to-color h-11 w-11"
                />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="font-pixel text-[10px] text-[var(--ink-primary)]">
                    KEEPY-UPPY
                  </span>
                  {heroKicks >= 10 && heroKicks < 20 && (
                    <span className="rounded bg-[#DA291C] px-1 py-0.5 font-pixel text-[8px] text-white">
                      #10
                    </span>
                  )}
                  {heroKicks >= 20 && (
                    <span className="rounded bg-[#DA291C] px-1 py-0.5 font-pixel text-[8px] text-white">
                      GGMU
                    </span>
                  )}
                </div>
                <p className="font-mono-code text-[10px] text-[var(--ink-muted)] leading-tight">
                  {!isJuggling
                    ? heroKicks >= 20
                      ? 'Theatre of Dreams!'
                      : heroKicks >= 10
                        ? 'Rooney #10!'
                        : 'Man Utd · Old Trafford'
                    : heroKicks >= 20
                      ? 'Theatre of Dreams!'
                      : heroKicks >= 10
                        ? 'Rooney #10! Hit 20'
                        : 'Keep juggling...'}
                </p>
              </div>
            </div>

            <div className="shrink-0 font-pixel text-base text-[var(--ink-primary)] tabular-nums">
              {String(heroKicks).padStart(2, '0')}
            </div>
          </button>
        </div>
      </div>
    </section>
  )
}
