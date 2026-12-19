import React, { useState } from 'react'
import { BOOKS, LEXICON, type BookItem } from '../data/portfolio'
import type { EasterEggId } from '../data/easterEggs'
import { PixelStratocaster } from './PixelSprites'
import { playStratChord, playPageTurn } from '../utils/stratAudio'

export const BookshelfSection: React.FC<{ onUnlockEgg?: (id: EasterEggId) => void }> = ({
  onUnlockEgg,
}) => {
  const [activeBook, setActiveBook] = useState<BookItem>(BOOKS[0])
  const [notes, setNotes] = useState<number[]>([])
  const [strumCount, setStrumCount] = useState(0)

  const handleStrum = () => {
    playStratChord()
    onUnlockEgg?.('stratocaster')
    setStrumCount((c) => c + 1)
    const id = Date.now()
    setNotes((prev) => [...prev, id])
    setTimeout(() => {
      setNotes((prev) => prev.filter((n) => n !== id))
    }, 1150)
  }

  return (
    <section id="shelf" className="py-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
        <div>
          <span className="font-pixel text-[11px] uppercase tracking-widest text-[var(--ink-muted)]">
            [06 // BOOKSHELF]
          </span>
          <h2 className="mt-1 text-xl sm:text-2xl font-semibold tracking-tight text-[var(--ink-primary)]">
            All-Time Favourite Books
          </h2>
        </div>
        <p className="font-mono-code text-xs text-[var(--ink-muted)]">
          Pick a spine to read my note · Click the Strat to strum
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
        {/* Left: Visual Pixel Bookshelf + Fender Stratocaster (generous top breathing room) */}
        <div className="md:col-span-6 flex flex-col justify-end rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 pt-12 pb-5 relative overflow-hidden">
          <div className="flex items-end justify-between gap-4">
            {/* Book Spines */}
            <div className="flex items-end gap-2.5 sm:gap-3.5">
              {BOOKS.map((book) => {
                const isSelected = activeBook.id === book.id
                return (
                  <button
                    key={book.id}
                    type="button"
                    onClick={() => {
                      playPageTurn()
                      setActiveBook(book)
                    }}
                    style={{
                      height: `${book.spineHeight}px`,
                      width: `${book.spineWidth}px`,
                    }}
                    className={`group relative flex flex-col items-center justify-between rounded-t-sm border-2 px-1 py-2.5 transition-all duration-200 focus:outline-none ${
                      isSelected
                        ? '-translate-y-2.5 border-[var(--ink-primary)] bg-[var(--bg-elevated)] shadow-lg'
                        : 'border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:-translate-y-1.5 hover:border-[var(--ink-secondary)]'
                    }`}
                    aria-label={`Select ${book.title} by ${book.author}`}
                    aria-pressed={isSelected}
                  >
                    {/* Top pixel foil stripe (monochrome at rest, accent color on hover/active) */}
                    <span
                      className={`h-1.5 w-full rounded-[1px] transition-all duration-200 ${
                        isSelected ? 'opacity-100' : 'opacity-40 grayscale group-hover:grayscale-0 group-hover:opacity-100'
                      }`}
                      style={{ backgroundColor: book.accentHex }}
                    />

                    {/* Vertical book title */}
                    <span
                      className="font-pixel text-[9px] sm:text-[10px] tracking-wider text-[var(--ink-primary)] whitespace-nowrap"
                      style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                    >
                      {book.shortLabel}
                    </span>

                    {/* Bottom year stamp */}
                    <span className="font-mono-code text-[8px] text-[var(--ink-muted)]">
                      {book.year}
                    </span>
                  </button>
                )
              })}

              {/* Small decorative pixel bookend */}
              <div
                className="h-10 w-3 rounded-t-sm border border-[var(--border-subtle)] bg-[var(--bg-elevated)]"
                aria-hidden="true"
              />
            </div>

            {/* Easter Egg: Fender Stratocaster propped against the right side */}
            <div id="strat-riff" className="relative flex flex-col items-center scroll-mt-32">
              {/* Floating pixel musical notes on click */}
              {notes.map((id, idx) => (
                <span
                  key={id}
                  className="animate-float-note pointer-events-none absolute -top-2 font-pixel text-sm text-amber-400"
                  style={{ left: idx % 2 === 0 ? '4px' : '22px' }}
                >
                  ♪
                </span>
              ))}

              <button
                type="button"
                onClick={handleStrum}
                className="group relative -rotate-6 origin-bottom transition-transform duration-200 hover:-rotate-2 hover:scale-105 focus:outline-none"
                title="Fender Stratocaster (click to strum)"
                aria-label="Fender Stratocaster guitar Easter egg, click to strum"
              >
                <PixelStratocaster className="mono-to-color h-44 w-auto drop-shadow-md" />
                <span className="sr-only">Strum Stratocaster</span>
              </button>
            </div>
          </div>

          {/* Crisp Wooden/Obsidian Shelf Plank */}
          <div className="mt-0.5 h-2.5 w-full rounded-sm border border-[var(--border-strong)] bg-[var(--bg-elevated)]" />

          {/* Tiny Stratocaster micro-label */}
          <div className="mt-2.5 flex items-center justify-between font-mono-code text-[10px] text-[var(--ink-muted)]">
            <span>SHELF // 0{BOOKS.length} CLASSICS</span>
            <span>
              {strumCount > 0
                ? `SNOW (HEY OH) · BAR ${((strumCount - 1) % 4) + 1}/4`
                : 'STRATOCASTER · CLICK FOR SNOW ♪'}
            </span>
          </div>
        </div>

        {/* Right: Selected Book Note Card */}
        <div className="md:col-span-6 flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono-code text-[10px] text-[var(--ink-secondary)]">
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: activeBook.accentHex }}
                />
                {activeBook.year} · ALL-TIME FAVOURITE
              </span>
              <span className="font-mono-code text-[10px] text-[var(--ink-muted)]">
                BOOK NOTE
              </span>
            </div>

            <h3 className="mt-4 font-pixel text-xl text-[var(--ink-primary)]">
              {activeBook.title}
            </h3>
            <p className="mt-1 font-mono-code text-xs text-[var(--ink-muted)]">
              by {activeBook.author}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {activeBook.takeaway}
            </p>

            {activeBook.favoriteLine && (
              <blockquote className="mt-5 border-l-2 border-[var(--border-strong)] pl-3.5 text-xs italic leading-relaxed text-[var(--ink-muted)]">
                {activeBook.favoriteLine}
              </blockquote>
            )}
          </div>

          {/* Quick selector dots */}
          <div className="mt-6 flex items-center gap-2 border-t border-[var(--border-subtle)] pt-4">
            {BOOKS.map((book) => (
              <button
                key={book.id}
                type="button"
                onClick={() => setActiveBook(book)}
                className={`rounded px-2 py-1 font-mono-code text-[10px] transition-colors ${
                  activeBook.id === book.id
                    ? 'bg-[var(--ink-primary)] text-[var(--bg-canvas)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {book.shortLabel}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Compact Lexicon Micro-Strip: Favourite English Word, Spanish Word, & Idiom */}
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 px-4 py-3">
          <div className="font-mono-code text-[9px] uppercase tracking-wider text-[var(--ink-muted)]">
            Favourite English Word
          </div>
          <div className="mt-1 font-pixel text-sm text-[var(--ink-primary)]">
            {LEXICON.englishWord.term}
          </div>
        </div>

        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 px-4 py-3">
          <div className="font-mono-code text-[9px] uppercase tracking-wider text-[var(--ink-muted)]">
            Favourite Spanish Phrase
          </div>
          <div className="mt-1 font-pixel text-sm text-[var(--ink-primary)]">
            {LEXICON.spanishPhrase.term}
          </div>
        </div>

        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 px-4 py-3">
          <div className="font-mono-code text-[9px] uppercase tracking-wider text-[var(--ink-muted)]">
            Favourite Motto
          </div>
          <div className="mt-1 text-xs font-medium text-[var(--ink-primary)] leading-snug">
            {LEXICON.motto.term}
          </div>
        </div>
      </div>
    </section>
  )
}
