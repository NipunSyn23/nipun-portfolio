import React, { useCallback, useEffect, useState } from 'react'
import { Moon, Sun, Sparkles, Command } from 'lucide-react'
import { HeroBanner } from './components/HeroBanner'
import { BuildDeck } from './components/BuildDeck'
import { WritingSection } from './components/WritingSection'
import { GallerySection } from './components/GallerySection'
import { BookshelfSection } from './components/BookshelfSection'
import { CassetteRack } from './components/CassetteRack'
import { LecturesSection } from './components/LecturesSection'
import { GamesSection } from './components/GamesSection'
import { WorkWithMeSection } from './components/WorkWithMeSection'
import { FooterHud } from './components/FooterHud'
import { CommandPalette } from './components/CommandPalette'
import { AbbeyRoadDivider, DuolingoStreakDivider, PixelRowingShell } from './components/PixelSprites'

export const App: React.FC = () => {
  const [darkMode, setDarkMode] = useState(true)
  const [colorAlways, setColorAlways] = useState(false)
  const [scrollPct, setScrollPct] = useState(0)
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [toast, setToast] = useState<string | null>(null)
  const [liveStreak, setLiveStreak] = useState<number | null>(null)
  const [abbeyRevealed, setAbbeyRevealed] = useState(false)
  const [duoRevealed, setDuoRevealed] = useState(false)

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
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 sm:px-6 h-13">
          <a
            href="#top"
            className="font-pixel text-xs tracking-wider text-[var(--ink-primary)] hover:opacity-80"
          >
            NIPUN.EXE
          </a>

          <nav className="hidden md:flex items-center gap-4 font-mono-code text-xs text-[var(--ink-muted)]">
            <a href="#builds" className="hover:text-[var(--ink-primary)] transition-colors">
              01.Builds
            </a>
            <a href="#writing" className="hover:text-[var(--ink-primary)] transition-colors">
              02.Writing
            </a>
            <a href="#art" className="hover:text-[var(--ink-primary)] transition-colors">
              03.Art
            </a>
            <a href="#shelf" className="hover:text-[var(--ink-primary)] transition-colors">
              04.Books
            </a>
            <a href="#podcasts" className="hover:text-[var(--ink-primary)] transition-colors">
              05.Podcasts
            </a>
            <a href="#lectures" className="hover:text-[var(--ink-primary)] transition-colors">
              06.YT Univ
            </a>
            <a href="#games" className="hover:text-[var(--ink-primary)] transition-colors">
              07.Games
            </a>
          </nav>

          {/* Hardware-style Toggles: Cmd+K + 1-BIT / COLOR + Obsidian / Paper */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="inline-flex items-center gap-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-1 font-mono-code text-[10px] text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
              title="Open Command Palette (⌘K)"
              aria-label="Open Command Palette"
            >
              <Command className="h-3 w-3" />
              <span className="hidden sm:inline">K</span>
              <span className="sm:hidden font-pixel text-[9px]">MENU</span>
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
        <HeroBanner />

        <BuildDeck />

        <WritingSection />

        {/* The Beatles — Abbey Road Pixel Crosswalk Divider (tap-friendly on mobile) */}
        <button
          type="button"
          onClick={() => setAbbeyRevealed((v) => !v)}
          className="group my-4 flex w-full flex-col items-center justify-center py-4 focus:outline-none"
          title="Abbey Road — The Beatles"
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

        <GallerySection />

        <BookshelfSection />

        <CassetteRack liveStreak={liveStreak} />

        {/* Duolingo / Español 1,145 Day Streak Pixel Divider (tap-friendly on mobile) */}
        <button
          type="button"
          onClick={() => setDuoRevealed((v) => !v)}
          className="group my-4 flex w-full flex-col items-center justify-center py-4 focus:outline-none"
          title="Duolingo Español — 1,145 day streak · ¿Qué pasa?"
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

        <LecturesSection />

        <GamesSection onToast={showToast} />

        <WorkWithMeSection />

        <FooterHud onToast={showToast} />
      </main>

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
