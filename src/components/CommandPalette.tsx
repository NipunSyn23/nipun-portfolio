import React, { useEffect, useMemo, useRef, useState } from 'react'
import { Search, CornerDownLeft, X } from 'lucide-react'
import { PROFILE } from '../data/portfolio'
import { playStratChord } from '../utils/stratAudio'

interface CommandItem {
  id: string
  group: 'NAVIGATE' | 'ACTIONS' | 'EASTER EGGS'
  label: string
  hint: string
  run: () => void
}

interface CommandPaletteProps {
  open: boolean
  onClose: () => void
  onToggleTheme: () => void
  onToggleColor: () => void
  onToggleMute: () => void
  onToggleBlueprint: () => void
  onToast: (message: string) => void
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onClose,
  onToggleTheme,
  onToggleColor,
  onToggleMute,
  onToggleBlueprint,
  onToast,
}) => {
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  const commands: CommandItem[] = useMemo(
    () => [
      {
        id: 'nav-journey',
        group: 'NAVIGATE',
        label: '01 // The Voyage: Four Cities, One River',
        hint: 'Nainital -> BITS Hyderabad -> Groww & JioHotstar -> Cambridge MBA',
        run: () => {
          document.getElementById('journey')?.scrollIntoView({ behavior: 'smooth' })
        },
      },
      {
        id: 'nav-builds',
        group: 'NAVIGATE',
        label: '02 // Build Deck',
        hint: 'ReadingMap, PodMind, JobPilot, YouTube Notes',
        run: () => {
          document.getElementById('builds')?.scrollIntoView({ behavior: 'smooth' })
        },
      },
      {
        id: 'nav-writing',
        group: 'NAVIGATE',
        label: '03 // Substack Writing',
        hint: 'Essays & notes',
        run: () => {
          document.getElementById('writing')?.scrollIntoView({ behavior: 'smooth' })
        },
      },
      {
        id: 'nav-lectures',
        group: 'NAVIGATE',
        label: '04 // Now: What I’m Up To & CD Deck',
        hint: 'Current YouTube course, book, podcast & favourite tracks',
        run: () => {
          document.getElementById('lectures')?.scrollIntoView({ behavior: 'smooth' })
        },
      },
      {
        id: 'nav-art',
        group: 'NAVIGATE',
        label: '05 // Gallery: Hunters in the Snow',
        hint: 'Pieter Bruegel the Elder (1565)',
        run: () => {
          document.getElementById('art')?.scrollIntoView({ behavior: 'smooth' })
        },
      },
      {
        id: 'nav-books',
        group: 'NAVIGATE',
        label: '06 // Bookshelf & Fender Stratocaster',
        hint: 'Animal Farm, Book Thief, Dorian Gray',
        run: () => {
          document.getElementById('shelf')?.scrollIntoView({ behavior: 'smooth' })
        },
      },
      {
        id: 'nav-travels',
        group: 'NAVIGATE',
        label: '07 // Travels: World Map',
        hint: 'India (Home), England, Wales, Thailand, Vietnam',
        run: () => {
          document.getElementById('travels')?.scrollIntoView({ behavior: 'smooth' })
        },
      },
      {
        id: 'nav-games',
        group: 'NAVIGATE',
        label: '08 // Growing Up',
        hint: 'FIFA 14 & GTA: SA, Watching WWE, Courage the Cowardly Dog',
        run: () => {
          document.getElementById('games')?.scrollIntoView({ behavior: 'smooth' })
        },
      },
      {
        id: 'nav-contact',
        group: 'NAVIGATE',
        label: 'Work With Me',
        hint: 'Resume & contact',
        run: () => {
          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
        },
      },
      {
        id: 'act-calendar',
        group: 'ACTIONS',
        label: 'Book 15-min Intro Call',
        hint: 'cal.com/nipun-tewari-yoykdn/15min',
        run: () => {
          window.open(PROFILE.links.calendar, '_blank', 'noopener,noreferrer')
        },
      },
      {
        id: 'act-resume',
        group: 'ACTIONS',
        label: 'Open Resume (PDF)',
        hint: PROFILE.resumeUrl,
        run: () => {
          window.open(PROFILE.resumeUrl, '_blank', 'noopener,noreferrer')
        },
      },
      {
        id: 'act-linkedin',
        group: 'ACTIONS',
        label: 'Open LinkedIn Profile',
        hint: 'linkedin.com/in/nipun-tewari',
        run: () => {
          window.open(PROFILE.links.linkedin, '_blank', 'noopener,noreferrer')
        },
      },
      {
        id: 'act-email',
        group: 'ACTIONS',
        label: 'Copy Email Address',
        hint: PROFILE.email,
        run: () => {
          navigator.clipboard?.writeText(PROFILE.email)
          onToast(`Copied ${PROFILE.email}`)
        },
      },
      {
        id: 'act-color',
        group: 'ACTIONS',
        label: 'Toggle 1-BIT / COLOR Pixel Mode',
        hint: 'Switch sprite color mode',
        run: () => {
          onToggleColor()
          onToast('Toggled pixel color mode')
        },
      },
      {
        id: 'act-theme',
        group: 'ACTIONS',
        label: 'Toggle Obsidian / Swiss Paper Theme',
        hint: 'Dark / Light mode',
        run: () => {
          onToggleTheme()
          onToast('Switched theme')
        },
      },
      {
        id: 'act-mute',
        group: 'ACTIONS',
        label: 'Toggle Sound Effects (Mute / Unmute)',
        hint: 'Control all site audio',
        run: () => {
          onToggleMute()
        },
      },
      {
        id: 'act-blueprint',
        group: 'ACTIONS',
        label: 'Toggle Blueprint / X-Ray Spec Mode',
        hint: 'CAD grid overlay for product & design nerds',
        run: () => {
          onToggleBlueprint()
        },
      },
      {
        id: 'egg-strat',
        group: 'EASTER EGGS',
        label: 'Play "Snow (Hey Oh)" on Stratocaster ♪',
        hint: 'Clean neck-pickup arpeggio',
        run: () => {
          playStratChord()
          onToast('♪ Fender Stratocaster: Snow (Hey Oh) arpeggio')
        },
      },
      {
        id: 'egg-ted',
        group: 'EASTER EGGS',
        label: 'BELIEVE (Ted Lasso)',
        hint: 'Tap the yellow sign above the door',
        run: () => {
          onToast('BELIEVE · “Be curious, not judgmental.” (Ted Lasso)')
        },
      },
      {
        id: 'egg-himym',
        group: 'EASTER EGGS',
        label: 'The Yellow Umbrella (HIMYM)',
        hint: 'Most rewatched comfort show',
        run: () => {
          onToast('☂ Legen... wait for it... dary. (How I Met Your Mother)')
        },
      },
      {
        id: 'egg-gta',
        group: 'EASTER EGGS',
        label: 'Grove Street (GTA: San Andreas)',
        hint: 'All-time favourite game',
        run: () => {
          onToast('Grove Street, home. At least it was before I messed everything up.')
        },
      },
      {
        id: 'egg-spanish',
        group: 'EASTER EGGS',
        label: '1,145 Day Spanish Streak (@nipunsyn)',
        hint: '390,355 XP · 3+ years of daily Español',
        run: () => {
          onToast('1,145 days on Duolingo (390,355 XP) · ¿Qué pasa?')
        },
      },
      {
        id: 'egg-ggmu',
        group: 'EASTER EGGS',
        label: 'Wayne Rooney #10 · Old Trafford (27.12)',
        hint: 'Left winger · GGMU',
        run: () => {
          onToast('GGMU! Rooney #10 · First match at Old Trafford on 27 Dec')
        },
      },
      {
        id: 'egg-rafa',
        group: 'EASTER EGGS',
        label: '¡Vamos Rafa! (14× Roland-Garros)',
        hint: 'Point-by-point mindset',
        run: () => {
          onToast('¡Vamos! “I play each point like my life depends on it.”')
        },
      },
    ],
    [onToggleColor, onToggleTheme, onToggleMute, onToggleBlueprint, onToast],
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return commands
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.hint.toLowerCase().includes(q) ||
        c.group.toLowerCase().includes(q),
    )
  }, [commands, query])

  useEffect(() => {
    if (open) {
      setQuery('')
      setActiveIndex(0)
      setTimeout(() => inputRef.current?.focus(), 20)
    }
  }, [open])

  useEffect(() => {
    setActiveIndex(0)
  }, [query])

  useEffect(() => {
    if (!open) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      } else if (e.key === 'ArrowDown') {
        e.preventDefault()
        setActiveIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0))
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setActiveIndex((i) =>
          filtered.length ? (i - 1 + filtered.length) % filtered.length : 0,
        )
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault()
        filtered[activeIndex].run()
        onClose()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open, filtered, activeIndex, onClose])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 backdrop-blur-sm pt-[14vh] px-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 border-b border-[var(--border-subtle)] px-4 py-3">
          <Search className="h-4 w-4 text-[var(--ink-muted)]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to section, open resume, or trigger an Easter egg..."
            className="w-full bg-transparent text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded border border-[var(--border-subtle)] p-1 text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
            aria-label="Close command palette"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="py-8 text-center font-mono-code text-xs text-[var(--ink-muted)]">
              No matching command found.
            </div>
          ) : (
            filtered.map((item, idx) => {
              const isSelected = idx === activeIndex
              const prevGroup = idx > 0 ? filtered[idx - 1].group : null
              const showGroup = item.group !== prevGroup

              return (
                <div key={item.id}>
                  {showGroup && (
                    <div className="px-2.5 pt-2.5 pb-1 font-pixel text-[9px] tracking-widest text-[var(--ink-muted)]">
                      {item.group}
                    </div>
                  )}
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => {
                      item.run()
                      onClose()
                    }}
                    className={`flex w-full items-center justify-between gap-3 rounded-lg px-2.5 py-2 text-left transition-colors ${
                      isSelected
                        ? 'bg-[var(--bg-elevated)] text-[var(--ink-primary)]'
                        : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-elevated)]/60'
                    }`}
                  >
                    <div>
                      <div className="text-xs font-medium text-[var(--ink-primary)]">
                        {item.label}
                      </div>
                      <div className="font-mono-code text-[10px] text-[var(--ink-muted)]">
                        {item.hint}
                      </div>
                    </div>
                    {isSelected && (
                      <CornerDownLeft className="h-3.5 w-3.5 shrink-0 text-[var(--ink-muted)]" />
                    )}
                  </button>
                </div>
              )
            })
          )}
        </div>

        {/* Footer Hints */}
        <div className="flex items-center justify-between border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)]/50 px-4 py-2 font-mono-code text-[10px] text-[var(--ink-muted)]">
          <span>↑↓ Navigate · ↵ Select</span>
          <span>ESC Close</span>
        </div>
      </div>
    </div>
  )
}
