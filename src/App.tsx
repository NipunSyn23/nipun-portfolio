import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Moon, Sun, Sparkles, Command, Trophy, Volume2, VolumeX } from 'lucide-react'
import { HeroBanner } from './components/HeroBanner'
import { BuildDeck } from './components/BuildDeck'
import { WritingSection } from './components/WritingSection'
import { GallerySection } from './components/GallerySection'
import { BookshelfSection } from './components/BookshelfSection'
import { JourneyRiverSection, type CityWeatherMap } from './components/JourneyRiverSection'
import { LecturesSection, type LivePodcastData } from './components/LecturesSection'
import { WorldMapSection } from './components/WorldMapSection'
import { GamesSection } from './components/GamesSection'
import { WorkWithMeSection } from './components/WorkWithMeSection'
import { FooterHud } from './components/FooterHud'
import { CommandPalette } from './components/CommandPalette'
import { ScorecardModal } from './components/ScorecardModal'
import { LeapOfFaithOverlay, type LeapOrigin } from './components/LeapOfFaithOverlay'
import { EASTER_EGGS, type EasterEggId } from './data/easterEggs'
import { PROFILE, SPANISH_STREAK, SPANISH_XP_FALLBACK } from './data/portfolio'
import {
  playMissionPassed,
  playLeapOfFaith,
  playHereComesTheSun,
  playDuoChime,
  setSoundMuted,
} from './utils/stratAudio'
import {
  AbbeyRoadDivider,
  DuolingoStreakDivider,
  SirAlexDivider,
  PixelRowingShell,
} from './components/PixelSprites'

export const App: React.FC = () => {
  const [darkMode, setDarkMode] = useState(true)
  const [colorAlways, setColorAlways] = useState(false)
  const [muted, setMuted] = useState(false)
  const [blueprintMode, setBlueprintMode] = useState(false)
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
  const [toast, setToast] = useState<{ id: number; message: string } | null>(null)
  const toastTimerRef = useRef<number | null>(null)
  const missionTimerRef = useRef<number | null>(null)
  const [liveStreak, setLiveStreak] = useState<number | null>(null)
  const [liveSpanishXp, setLiveSpanishXp] = useState<number | null>(null)
  const [livePodcast, setLivePodcast] = useState<LivePodcastData | null>(null)
  const [liveWeather, setLiveWeather] = useState<CityWeatherMap | null>(null)
  const [abbeyRevealed, setAbbeyRevealed] = useState(false)
  const [duoBoosted, setDuoBoosted] = useState(false)
  const [duoQuipIdx, setDuoQuipIdx] = useState(0)
  const DUO_QUIPS = [
    '“¡No rompas la racha!” · Keep the streak alive',
    '“¡Buen trabajo! +10 XP” · Duolingo Español',
    '“¿Practicaste español hoy?” · Duo is watching',
  ] as const
  const [safLifting, setSafLifting] = useState(false)
  const [leapOrigin, setLeapOrigin] = useState<LeapOrigin | null>(null)
  const [hayImpact, setHayImpact] = useState(false)
  const [leapSynchronized, setLeapSynchronized] = useState(false)

  const showToast = useCallback((message: string) => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current)
    }
    setToast({ id: Date.now(), message })
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null)
      toastTimerRef.current = null
    }, 2600)
  }, [])

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current)
      if (missionTimerRef.current) window.clearTimeout(missionTimerRef.current)
    }
  }, [])

  const triggerMissionPassed = useCallback(() => {
    playMissionPassed()
    setMissionPassedVisible(true)
    if (missionTimerRef.current) window.clearTimeout(missionTimerRef.current)
    missionTimerRef.current = window.setTimeout(() => {
      setMissionPassedVisible(false)
      missionTimerRef.current = null
    }, 2700)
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
            showToast(`UNLOCKED (${next.length}/${EASTER_EGGS.length}): ${def.title}`)
          }
        }
        return next
      })
    },
    [triggerMissionPassed, showToast],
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
    showToast('VIEWPOINT SYNCHRONIZED · Safe landing in the hay cart!')
    setTimeout(() => setHayImpact(false), 950)
  }, [unlockEgg, showToast])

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
        if (typeof data.duolingo?.spanishXp === 'number') {
          setLiveSpanishXp(data.duolingo.spanishXp)
        }
        if (data.podcast && typeof data.podcast.title === 'string') {
          setLivePodcast(data.podcast)
        }
        if (data.weather && typeof data.weather === 'object') {
          setLiveWeather(data.weather)
        }
      })
      .catch(() => {
        // Fallback silently to static snapshot in portfolio.ts
      })
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    const root = document.documentElement
    if (darkMode) {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
  }, [darkMode])

  useEffect(() => {
    let rafId = 0
    const updateScroll = () => {
      rafId = 0
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      if (docHeight <= 0) {
        setScrollPct(0)
        return
      }
      const pct = Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100))
      setScrollPct(pct)
    }
    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateScroll)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    updateScroll()
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (rafId) cancelAnimationFrame(rafId)
    }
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
    <div className={`${colorAlways ? 'color-always' : ''} ${blueprintMode ? 'blueprint-mode' : ''}`}>
      {/* Skip to Main Content (Keyboard & Screen Reader Accessibility) */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:rounded-lg focus:bg-[var(--ink-primary)] focus:px-3.5 focus:py-2 focus:font-mono-code focus:text-xs focus:text-[var(--bg-canvas)] focus:shadow-xl"
      >
        Skip to content
      </a>

      {/* Minimal Top Bar with Bottom-Edge River Cam Progress Track & Gliding Rowing Boat */}
      <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-4 sm:px-6 h-14">
          <a
            href="#top"
            className="shrink-0 whitespace-nowrap font-pixel text-xs tracking-wider text-[var(--ink-primary)] hover:opacity-80"
          >
            NIPUN.EXE
          </a>

          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-5 font-mono-code text-xs text-[var(--ink-muted)] whitespace-nowrap"
          >
            <a href="#builds" className="hover:text-[var(--ink-primary)] transition-colors">
              Builds
            </a>
            <a href="#journey" className="hover:text-[var(--ink-primary)] transition-colors">
              Journey
            </a>
            <a href="#writing" className="hover:text-[var(--ink-primary)] transition-colors">
              Writing
            </a>
            <a href="#beyond-work" className="hover:text-[var(--ink-primary)] transition-colors">
              Beyond
            </a>
            <a
              href={PROFILE.links.calendar}
              target="_blank"
              rel="noreferrer"
              className="rounded-md bg-[var(--ink-primary)] px-2.5 py-1 font-pixel text-[9px] text-[var(--bg-canvas)] transition-opacity hover:opacity-90"
            >
              BOOK CALL
            </a>
          </nav>

          {/* Hardware-style Toggles: Scorecard + Cmd+K + 1-BIT / COLOR + Obsidian / Paper */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setScorecardOpen(true)}
              className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-md border px-2.5 py-1 font-pixel text-[10px] transition-colors cursor-pointer ${
                unlockedEggs.length === EASTER_EGGS.length
                  ? 'border-emerald-500/70 bg-emerald-500/15 text-emerald-400'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
              }`}
              title="Easter Egg Scorecard"
              aria-label="Open Easter Egg Scorecard"
            >
              <Trophy className="h-3.5 w-3.5 text-amber-400" />
              <span>
                {unlockedEggs.length}/{EASTER_EGGS.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="inline-flex min-h-[34px] items-center gap-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono-code text-[11px] text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)] cursor-pointer"
              title="Open Command Palette (⌘K)"
              aria-label="Open Command Palette"
            >
              <Command className="h-3.5 w-3.5" />
              <span className="hidden md:inline">K</span>
              <span className="md:hidden font-pixel text-[9px]">MENU</span>
            </button>

            <button
              type="button"
              onClick={() => setColorAlways((c) => !c)}
              className={`hidden sm:inline-flex min-h-[34px] items-center gap-1.5 rounded-md border px-2.5 py-1 font-pixel text-[10px] transition-colors cursor-pointer ${
                colorAlways
                  ? 'border-[var(--ink-primary)] bg-[var(--ink-primary)] text-[var(--bg-canvas)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
              }`}
              title="Toggle between 1-bit monochrome (color on hover) and always-on pixel color"
              aria-pressed={colorAlways}
            >
              <Sparkles className="h-3 w-3" />
              {colorAlways ? 'COLOR' : '1-BIT'}
            </button>

            <button
              type="button"
              onClick={() => {
                setMuted((m) => {
                  const next = !m
                  setSoundMuted(next)
                  showToast(next ? 'Sound muted' : 'Sound on')
                  return next
                })
              }}
              className="hidden sm:inline-flex h-[34px] w-[34px] items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)] cursor-pointer"
              aria-label={muted ? 'Unmute site sound effects' : 'Mute site sound effects'}
              title={muted ? 'Unmute site sound effects' : 'Mute site sound effects'}
              aria-pressed={muted}
            >
              {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={() => setDarkMode((d) => !d)}
              className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)] cursor-pointer"
              aria-label={darkMode ? 'Switch to Swiss Paper light mode' : 'Switch to Obsidian dark mode'}
              title={darkMode ? 'Switch to Swiss Paper light mode' : 'Switch to Obsidian dark mode'}
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Bottom-Edge River Cam Scroll Progress Line + Gliding Boat (never clipped by notches!) */}
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] overflow-visible">
          {/* Straight wake line that strictly starts at 0 and ends right at the boat's stern */}
          <div
            className="h-full bg-[var(--ink-primary)] will-change-[width]"
            style={{
              width: `calc((100% - 36px) * ${scrollPct / 100})`,
            }}
          />
          {/* Sleek Cambridge Rowing Shell riding cleanly on top of the header's bottom edge */}
          <div
            className="absolute bottom-[1px] left-0 text-[var(--ink-primary)] will-change-transform"
            style={{
              transform: `translate3d(calc((100vw - 36px) * ${scrollPct / 100}), 0, 0)`,
            }}
          >
            <PixelRowingShell className="h-[13px] w-[36px] block" />
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main id="main-content" className="mx-auto max-w-4xl px-4 sm:px-6">
        <HeroBanner onUnlockEgg={unlockEgg} onToast={showToast} />

        {/* === ACT I: WORK & STORY === */}
        <BuildDeck />

        <JourneyRiverSection liveWeather={liveWeather} />

        <WritingSection />

        {/* === ACT II CHAPTER BREAK: BEYOND WORK (The Beatles Abbey Road) === */}
        <section
          id="beyond-work"
          className={`pt-8 pb-3 rounded-2xl transition-all duration-500 ${
            abbeyRevealed
              ? 'bg-gradient-to-b from-amber-400/14 via-amber-300/8 to-transparent shadow-[0_0_50px_rgba(251,191,36,0.12)]'
              : ''
          }`}
        >
          <div className="flex items-center justify-center gap-3 mb-2">
            <span
              className={`font-pixel text-[10px] tracking-[0.2em] transition-colors ${
                abbeyRevealed ? 'text-amber-300' : 'text-[var(--ink-muted)]'
              }`}
            >
              CHAPTER II · BEYOND WORK
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              const next = !abbeyRevealed
              setAbbeyRevealed(next)
              if (next) {
                playHereComesTheSun()
                showToast('☀ Here Comes the Sun · Abbey Road (1969)')
              }
            }}
            className="group flex w-full flex-col items-center justify-center py-3 focus:outline-none cursor-pointer"
            title="Abbey Road, The Beatles"
          >
            <div className="flex w-full items-center gap-4">
              <div
                className={`h-px flex-1 bg-gradient-to-r from-transparent transition-colors ${
                  abbeyRevealed ? 'to-amber-400/70' : 'to-[var(--border-strong)]/70'
                }`}
              />
              <AbbeyRoadDivider
                sunny={abbeyRevealed}
                className={abbeyRevealed ? '' : 'mono-to-color'}
              />
              <div
                className={`h-px flex-1 bg-gradient-to-l from-transparent transition-colors ${
                  abbeyRevealed ? 'to-amber-400/70' : 'to-[var(--border-strong)]/70'
                }`}
              />
            </div>
            <span
              className={`mt-1.5 font-mono-code text-[11px] transition-colors ${
                abbeyRevealed
                  ? 'text-amber-300'
                  : 'text-[var(--ink-muted)] group-hover:text-[var(--ink-primary)]'
              }`}
            >
              {abbeyRevealed ? '☀ HERE COMES THE SUN · ABBEY ROAD · 1969' : 'ABBEY ROAD · 1969'}
            </span>
          </button>
        </section>

        <LecturesSection livePodcast={livePodcast} />

        {/* Sir Alex Ferguson Divider */}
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
          className="group my-2 flex w-full flex-col items-center justify-center py-3 focus:outline-none cursor-pointer"
          title="Sir Alex Ferguson: The leader I admire the most"
        >
          <div className="flex w-full items-center gap-4">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[var(--border-strong)]/70" />
            <SirAlexDivider lifting={safLifting} className={safLifting ? '' : 'mono-to-color'} />
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[var(--border-strong)]/70" />
          </div>
          <span className="mt-1.5 font-mono-code text-[11px] text-[var(--ink-muted)] transition-colors group-hover:text-[var(--ink-primary)]">
            {safLifting
              ? '"FOOTBALL, BLOODY HELL." · SIR ALEX FERGUSON'
              : 'SIR ALEX FERGUSON'}
          </span>
        </button>

        <GallerySection onUnlockEgg={unlockEgg} />

        <BookshelfSection onUnlockEgg={unlockEgg} />

        {/* Duolingo / Español Streak Pixel Divider */}
        <button
          type="button"
          onClick={() => {
            const next = !duoBoosted
            setDuoBoosted(next)
            if (next) {
              const nextIdx = duoQuipIdx % DUO_QUIPS.length
              setDuoQuipIdx((i) => i + 1)
              playDuoChime()
              showToast(DUO_QUIPS[nextIdx])
            }
          }}
          className="group my-3 flex w-full flex-col items-center justify-center py-3 focus:outline-none cursor-pointer"
          title="Duolingo Español · ¿Qué pasa?"
        >
          <div className="flex w-full items-center gap-4">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[var(--border-strong)]/70" />
            <DuolingoStreakDivider
              boosted={duoBoosted}
              className={duoBoosted ? '' : 'mono-to-color'}
            />
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[var(--border-strong)]/70" />
          </div>
          <span className="mt-1.5 font-mono-code text-[11px] text-[var(--ink-muted)] transition-colors group-hover:text-[var(--ink-primary)]">
            {duoBoosted
              ? DUO_QUIPS[(duoQuipIdx - 1 + DUO_QUIPS.length) % DUO_QUIPS.length].toUpperCase()
              : `DUOLINGO ESPAÑOL · ${
                  liveStreak ? `${liveStreak.toLocaleString()} DAY STREAK` : `${SPANISH_STREAK} DAY STREAK`
                } · ${
                  liveSpanishXp ? `${liveSpanishXp.toLocaleString()} XP` : `${SPANISH_XP_FALLBACK} XP`
                }`}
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
        onToggleMute={() => {
          setMuted((m) => {
            const next = !m
            setSoundMuted(next)
            showToast(next ? 'Sound muted' : 'Sound on')
            return next
          })
        }}
        onToggleBlueprint={() => {
          setBlueprintMode((b) => {
            const next = !b
            showToast(next ? 'BLUEPRINT SPEC MODE · ON' : 'BLUEPRINT SPEC MODE · OFF')
            return next
          })
        }}
        onToast={showToast}
      />

      {/* Floating Blueprint Mode Exit Pill */}
      {blueprintMode && (
        <button
          type="button"
          onClick={() => setBlueprintMode(false)}
          className="fixed bottom-5 left-5 z-50 rounded-lg border border-sky-400/70 bg-zinc-950/90 px-3 py-1.5 font-mono-code text-[11px] text-sky-300 shadow-xl hover:bg-sky-500/20 cursor-pointer"
        >
          BLUEPRINT SPEC MODE · EXIT
        </button>
      )}

      {/* Minimal Pixel Toast (auto-dismissing, safe above iOS Safari bottom bar) */}
      {toast && (
        <div
          key={toast.id}
          role="status"
          aria-live="polite"
          className="pointer-events-none fixed bottom-16 sm:bottom-5 left-4 right-4 sm:left-auto sm:right-5 z-50 mx-auto sm:mx-0 max-w-md rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)]/95 backdrop-blur-md px-3.5 py-2 font-mono-code text-xs text-[var(--ink-primary)] shadow-2xl"
        >
          &gt; {toast.message}
        </div>
      )}
    </div>
  )
}

export default App
