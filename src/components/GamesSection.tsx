import React from 'react'
import { GAMES } from '../data/portfolio'
import { GameSprite } from './PixelSprites'

export const GamesSection: React.FC = () => {
  return (
    <section id="games" className="py-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
        <div>
          <span className="font-pixel text-[11px] uppercase tracking-widest text-[var(--ink-muted)]">
            [07 // ARCADE]
          </span>
          <h2 className="mt-1 text-xl sm:text-2xl font-semibold tracking-tight text-[var(--ink-primary)]">
            Favourite Games
          </h2>
        </div>
        <p className="font-mono-code text-xs text-[var(--ink-muted)]">
          Three worlds I could still navigate blindfolded
        </p>
      </div>

      {/* 3 Classic Game Cartridges with Bigger, Representative 32x32 Pixel Art */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {GAMES.map((game) => (
          <div
            key={game.id}
            className="group flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="flex h-18 w-18 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] transition-colors group-hover:border-[var(--border-strong)]">
                  <GameSprite
                    sprite={game.sprite}
                    className="mono-to-color h-13 w-13 transition-transform duration-200 group-hover:scale-110"
                  />
                </div>
                <span className="rounded border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono-code text-[10px] text-[var(--ink-muted)]">
                  {game.year}
                </span>
              </div>

              <div className="mt-4">
                <span className="font-mono-code text-[10px] tracking-wider text-[var(--ink-muted)]">
                  {game.tag}
                </span>
                <h3 className="mt-1 font-pixel text-base text-[var(--ink-primary)]">
                  {game.title}
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  {game.note}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
