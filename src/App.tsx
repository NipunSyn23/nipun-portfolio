import React, { useCallback, useEffect, useState } from 'react'
import { Moon, Sun, Sparkles, Command, Trophy } from 'lucide-react'
import { HeroBanner } from './components/HeroBanner'
import { BuildDeck } from './components/BuildDeck'
import { WritingSection } from './components/WritingSection'
import { GallerySection } from './components/GallerySection'
import { BookshelfSection } from './components/BookshelfSection'
import { JourneyRiverSection } from './components/JourneyRiverSection'
import { LecturesSection } from './components/LecturesSection'
import { WorldMapSection } from './components/WorldMapSection'
import { GamesSection } from './components/GamesSection'
import { WorkWithMeSection } from './components/WorkWithMeSection'
import { FooterHud } from './components/FooterHud'
import { CommandPalette } from './components/CommandPalette'
import { ScorecardModal } from './components/ScorecardModal'
import { LeapOfFaithOverlay, type LeapOrigin } from './components/LeapOfFaithOverlay'
import { EASTER_EGGS, type EasterEggId } from './data/easterEggs'
import { playMissionPassed, playLeapOfFaith } from './utils/stratAudio'
import {
  AbbeyRoadDivider,
  DuolingoStreakDivider,
  SirAlexDivider,
  PixelRowingShell,
} from './components/PixelSprites'

export const App: React.FC = () => {
  const [darkMode, setDarkMode] = useState(true)
  const [colorAlways, setColorAlways] = useState(false)
  const [scrollPct, setScrollPct] = useState(0)
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [scorecardOpen, setScorecardOpen] = useState(false)
  const [missionPassedVisible, setMissionPassedVisible] = useState(false)
  const [unlockedEggs, setUnlockedEggs] = useState<EasterEggId[]>(() => {
    try {
      const raw = localStorage.getItem('nipun_eggs_v1')
      if (!raw) return []
      const parsed = JSON.parse(raw)
      if (!Array.isArray(parsed)) return []
      const validIds = new Set<string>(EASTER_EGGS.map((e) => e.id))
      return parsed.filter((id): id is EasterEggId => typeof id === 'string' && validIds.has(id))
    } catch {
      return []
    }
  })
  const [toast, setToast] = useState<string | null>(null)
  const [liveStreak, setLiveStreak] = useState<number | null>(null)
  const [abbeyRevealed, setAbbeyRevealed] = useState(false)
  const [duoRevealed, setDuoRevealed] = useState(false)
  const [safLifting, setSafLifting] = useState(false)
  const [leapOrigin, setLeapOrigin] = useState<LeapOrigin | null>(null)
  const [hayImpact, setHayImpact] = useState(false)
  const [leapSynchronized, setLeapSynchronized] = useState(false)

  const triggerMissionPassed = useCallback(() => {
    playMissionPassed()
    setMissionPassedVisible(true)
    setTimeout(() => setMissionPassedVisible(false), 2700)
  }, [])

  const unlockEgg = useCallback(
    (id: EasterEggId) => {
      setUnlockedEggs((prev) => {
        if (prev.includes(id)) return prev
        const next = [...prev, id]
        try {
          localStorage.setItem('nipun_eggs_v1', JSON.stringify(next))
        } catch {
          // Ignore storage errors
        }
        if (next.length === EASTER_EGGS.length) {
          setTimeout(() => triggerMissionPassed(), 250)
        } else {
          const def = EASTER_EGGS.find((e) => e.id === id)
          if (def) {
            setToast(`UNLOCKED (${next.length}/${EASTER_EGGS.length}): ${def.title}`)
          }
        }
        return next
      })
    },
    [triggerMissionPassed],
  )

  const resetEggs = useCallback(() => {
    setUnlockedEggs([])
    try {
      localStorage.removeItem('nipun_eggs_v1')
    } catch {
      // Ignore
    }
  }, [])

  const triggerLeapOfFaith = useCallback((origin: LeapOrigin) => {
    setLeapOrigin((current) => {
      if (current) return current
      playLeapOfFaith()
      return origin
    })
  }, [])

  const handleLeapLand = useCallback(() => {
    setHayImpact(true)
    setLeapSynchronized(true)
    unlockEgg('leap-of-faith')
    setToast('VIEWPOINT SYNCHRONIZED · Safe landing in the hay cart!')
    setTimeout(() => setHayImpact(false), 950)
  }, [unlockEgg])

  const handleLeapFinish = useCallback(() => {
    setLeapOrigin(null)
  }, [])

  // Silently hydrate live Duolingo streak when deployed with /api/live
  useEffect(() => {
    let cancelled = false
    fetch('/api/live')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled || !data) return
        if (typeof data.duolingo?.streak === 'number') {
          setLiveStreak(data.duolingo.streak)
        }
      })
      .catch(() => {
        // Fallback silently to static snapshot in portfolio.ts
      })
    return () => {
      cancelled = true
    }
  }, [])

  const showToast = useCallback((message: string) => {
    setToast(message)
  }, [])

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 2600)
    return () => clearTimeout(timer)
  }, [toast])

  useEffect(() => {
    const root = document.documentElement
    if (darkMode) {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
  }, [darkMode])

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      if (docHeight <= 0) {
        setScrollPct(0)
        return
      }
      const pct = Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100))
      setScrollPct(pct)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Global Cmd+K / Ctrl+K shortcut for Command Palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPaletteOpen((open) => !open)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <div className={colorAlways ? 'color-always' : ''}>
      {/* Top River Cam Scroll Progress Track with Gliding QCBC Rowing Shell */}
      <div className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
        <div className="relative h-[2px] w-full bg-[var(--border-subtle)]/70">
          <div
            className="h-full bg-[var(--ink-primary)] transition-[width] duration-75"
            style={{ width: `${scrollPct}%` }}
          />
          <div
            className="absolute -top-[7px] text-[var(--ink-primary)] transition-[left] duration-75"
            style={{ left: `clamp(6px, calc(${scrollPct}% - 14px), calc(100% - 34px))` }}
          >
            <PixelRowingShell className="h-3 w-7" />
          </div>
        </div>
      </div>

      {/* Minimal Top Bar */}
      <header className="sticky top-[2px] z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-4 sm:px-6 h-13">
          <a
            href="#top"
            className="shrink-0 whitespace-nowrap font-pixel text-xs tracking-wider text-[var(--ink-primary)] hover:opacity-80"
          >
            NIPUN.EXE
          </a>

          <nav className="hidden lg:flex items-center gap-3 font-mono-code text-[11px] text-[var(--ink-muted)] whitespace-nowrap">
            <a href="#builds" className="hover:text-[var(--ink-primary)] transition-colors">
              01.Builds
            </a>
            <a href="#writing" className="hover:text-[var(--ink-primary)] transition-colors">
              02.Writing
            </a>
            <a href="#lectures" className="hover:text-[var(--ink-primary)] transition-colors">
              03.Now
            </a>
            <a href="#art" className="hover:text-[var(--ink-primary)] transition-colors">
              04.Art
            </a>
            <a href="#shelf" className="hover:text-[var(--ink-primary)] transition-colors">
              05.Books
            </a>
            <a href="#journey" className="hover:text-[var(--ink-primary)] transition-colors">
              06.Journey
            </a>
            <a href="#travels" className="hover:text-[var(--ink-primary)] transition-colors">
              07.Travels
            </a>
            <a href="#games" className="hover:text-[var(--ink-primary)] transition-colors">
              08.Roots
            </a>
          </nav>

          {/* Hardware-style Toggles: Scorecard + Cmd+K + 1-BIT / COLOR + Obsidian / Paper */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setScorecardOpen(true)}
              className={`inline-flex items-center gap-1 rounded-md border px-2 py-1 font-pixel text-[10px] transition-colors cursor-pointer ${
                unlockedEggs.length === EASTER_EGGS.length
                  ? 'border-emerald-500/70 bg-emerald-500/15 text-emerald-400'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
              }`}
              title="Easter Egg Scorecard"
              aria-label="Open Easter Egg Scorecard"
            >
              <Trophy className="h-3 w-3 text-amber-400" />
              <span>
                {unlockedEggs.length}/{EASTER_EGGS.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="inline-flex items-center gap-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-1 font-mono-code text-[10px] text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
              title="Open Command Palette (⌘K)"
              aria-label="Open Command Palette"
            >
              <Command className="h-3 w-3" />
              <span className="hidden lg:inline">K</span>
              <span className="lg:hidden font-pixel text-[9px]">MENU</span>
            </button>

            <button
              type="button"
              onClick={() => setColorAlways((c) => !c)}
              className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-pixel text-[10px] transition-colors ${
                colorAlways
                  ? 'border-[var(--ink-primary)] bg-[var(--ink-primary)] text-[var(--bg-canvas)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
              }`}
              title="Toggle between 1-bit monochrome (color on hover) and always-on pixel color"
            >
              <Sparkles className="h-3 w-3" />
              {colorAlways ? 'COLOR' : '1-BIT'}
            </button>

            <button
              type="button"
              onClick={() => setDarkMode((d) => !d)}
              className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
              aria-label={darkMode ? 'Switch to Swiss Paper light mode' : 'Switch to Obsidian dark mode'}
              title={darkMode ? 'Switch to Swiss Paper light mode' : 'Switch to Obsidian dark mode'}
            >
              {darkMode ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="mx-auto max-w-4xl px-4 sm:px-6">
        <HeroBanner onUnlockEgg={unlockEgg} onToast={showToast} />

        {/* Sir Alex Ferguson: Click to Lift the Premier League Trophy Divider */}
        <button
          type="button"
          onClick={() => {
            const next = !safLifting
            setSafLifting(next)
            if (next) {
              unlockEgg('sir-alex')
              showToast('"Football, bloody hell." - Sir Alex Ferguson')
            }
          }}
          className="group my-2 flex w-full flex-col items-center justify-center py-4 focus:outline-none cursor-pointer"
          title="Sir Alex Ferguson: The leader I admire the most (click to lift the trophy)"
        >
          <div className="flex w-full items-center gap-4">
            <div className="h-px flex-1 bg-[var(--border-subtle)]" />
            <SirAlexDivider lifting={safLifting} className={safLifting ? '' : 'mono-to-color'} />
            <div className="h-px flex-1 bg-[var(--border-subtle)]" />
          </div>
          <span
            className={`mt-1 font-mono-code text-[10px] text-[var(--ink-muted)] transition-opacity duration-200 ${
              safLifting ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
            }`}
          >
            {safLifting
              ? '"FOOTBALL, BLOODY HELL." · SIR ALEX FERGUSON'
              : 'SIR ALEX FERGUSON · THE LEADER I ADMIRE THE MOST (CLICK TO LIFT)'}
          </span>
        </button>

        <BuildDeck />

        <WritingSection />

        <LecturesSection />

        {/* The Beatles: Abbey Road Pixel Crosswalk Divider (tap-friendly on mobile) */}
        <button
          type="button"
          onClick={() => setAbbeyRevealed((v) => !v)}
          className="group my-4 flex w-full flex-col items-center justify-center py-4 focus:outline-none"
          title="Abbey Road, The Beatles"
        >
          <div className="flex w-full items-center gap-4">
            <div className="h-px flex-1 bg-[var(--border-subtle)]" />
            <AbbeyRoadDivider className={abbeyRevealed ? '' : 'mono-to-color'} />
            <div className="h-px flex-1 bg-[var(--border-subtle)]" />
          </div>
          <span
            className={`mt-1 font-mono-code text-[10px] text-[var(--ink-muted)] transition-opacity duration-200 ${
              abbeyRevealed ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
            }`}
          >
            ABBEY ROAD · 1969
          </span>
        </button>

        <GallerySection onUnlockEgg={unlockEgg} />

        <BookshelfSection onUnlockEgg={unlockEgg} />

        <JourneyRiverSection />

        {/* Duolingo / Español 1,145 Day Streak Pixel Divider (tap-friendly on mobile) */}
        <button
          type="button"
          onClick={() => setDuoRevealed((v) => !v)}
          className="group my-4 flex w-full flex-col items-center justify-center py-4 focus:outline-none"
          title="Duolingo Español · 1,145 day streak · ¿Qué pasa?"
        >
          <div className="flex w-full items-center gap-4">
            <div className="h-px flex-1 bg-[var(--border-subtle)]" />
            <DuolingoStreakDivider className={duoRevealed ? '' : 'mono-to-color'} />
            <div className="h-px flex-1 bg-[var(--border-subtle)]" />
          </div>
          <span
            className={`mt-1 font-mono-code text-[10px] text-[var(--ink-muted)] transition-opacity duration-200 ${
              duoRevealed ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
            }`}
          >
            ESPAÑOL · {liveStreak ? `${liveStreak.toLocaleString()} DAY STREAK` : '1,145 DAY STREAK'} · ¿QUÉ PASA?
          </span>
        </button>

        <WorldMapSection />

        <GamesSection onUnlockEgg={unlockEgg} onToast={showToast} />

        <WorkWithMeSection
          onLeapOfFaith={triggerLeapOfFaith}
          leaping={leapOrigin !== null}
        />

        <FooterHud
          onToast={showToast}
          onUnlockEgg={unlockEgg}
          leaping={leapOrigin !== null}
          hayImpact={hayImpact}
          leapSynchronized={leapSynchronized}
        />
      </main>

      {/* Live-Page Assassin's Creed Leap of Faith Overlay */}
      <LeapOfFaithOverlay
        origin={leapOrigin}
        onLand={handleLeapLand}
        onFinish={handleLeapFinish}
      />

      {/* Easter Egg Scorecard Modal */}
      <ScorecardModal
        open={scorecardOpen}
        unlocked={unlockedEggs}
        onClose={() => setScorecardOpen(false)}
        onReset={resetEggs}
        onReplayMissionPassed={triggerMissionPassed}
      />

      {/* GTA: San Andreas Full-Screen "MISSION PASSED! RESPECT +" Banner on 10/10 */}
      {missionPassedVisible && (
        <div
          onClick={() => setMissionPassedVisible(false)}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/55 backdrop-blur-[2px] cursor-pointer px-4"
          role="status"
          aria-live="polite"
        >
          <div className="animate-mission-passed flex flex-col items-center text-center select-none">
            <div
              className="font-gta text-5xl sm:text-7xl leading-none tracking-wide text-[#F4A51C]"
              style={{
                WebkitTextStroke: '5px #000000',
                filter: 'drop-shadow(0 5px 0 rgba(0,0,0,0.85))',
              }}
            >
              mission passed!
            </div>
            <div
              className="mt-1 font-gta text-3xl sm:text-5xl leading-none tracking-wide text-[#FFFFFF]"
              style={{
                WebkitTextStroke: '4px #000000',
                filter: 'drop-shadow(0 4px 0 rgba(0,0,0,0.85))',
              }}
            >
              Respect +
            </div>
            <div className="mt-4 rounded border border-amber-400/50 bg-zinc-950/85 px-3 py-1 font-mono-code text-[11px] text-amber-200">
              10 / 10 EASTER EGGS FOUND
            </div>
          </div>
        </div>
      )}

      {/* Cmd+K Command Palette */}
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onToggleTheme={() => setDarkMode((d) => !d)}
        onToggleColor={() => setColorAlways((c) => !c)}
        onToast={showToast}
      />

      {/* Minimal Pixel Toast */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-2 font-mono-code text-xs text-[var(--ink-primary)] shadow-2xl">
          &gt; {toast}
        </div>
      )}
    </div>
  )
}

export default App
