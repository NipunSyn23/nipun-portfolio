import React from 'react'
import { ArrowUpRight } from 'lucide-react'
import { ARTICLES, SUBSTACK_URL, type ArticleItem } from '../data/portfolio'
import { PixelSubstackBookmark } from './PixelSprites'

export const WritingSection: React.FC<{ liveArticles?: ArticleItem[] | null }> = ({
  liveArticles,
}) => {
  const articles = liveArticles && liveArticles.length > 0 ? liveArticles : ARTICLES
  return (
    <section id="writing" className="py-10">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
        <div>
          <span className="font-pixel text-[11px] uppercase tracking-widest text-[var(--ink-muted)]">
            [03 // WRITING]
          </span>
          <h2 className="mt-1 text-xl sm:text-2xl font-semibold tracking-tight text-[var(--ink-primary)]">
            Breadcrumbs &amp; Backstories
          </h2>
        </div>

        <a
          href={SUBSTACK_URL}
          target="_blank"
          rel="noreferrer"
          className="group inline-flex items-center gap-2 self-start sm:self-auto rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono-code text-xs text-[var(--ink-secondary)] transition-colors hover:border-[#FF6719]/70 hover:text-[var(--ink-primary)]"
        >
          <PixelSubstackBookmark className="mono-to-color h-3.5 w-3.5" />
          <span>Read on Substack</span>
          <ArrowUpRight className="h-3.5 w-3.5 text-[var(--ink-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--ink-primary)]" />
        </a>
      </div>

      {/* Editorial Article Stack */}
      <div className="divide-y divide-[var(--border-subtle)] rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] overflow-hidden">
        {articles.map((article) => (
          <a
            key={article.id}
            href={article.url}
            target="_blank"
            rel="noreferrer"
            className="group flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-4 transition-colors hover:bg-[var(--bg-elevated)]/70"
          >
            <div className="flex items-start gap-4">
              <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] font-pixel text-[11px] text-[var(--ink-muted)] transition-colors group-hover:border-[#FF6719]/60 group-hover:text-[var(--ink-primary)]">
                {article.issue}
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-1.5 py-0.5 font-pixel text-[9px] text-[var(--ink-secondary)]">
                    {article.tag}
                  </span>
                  <span className="font-mono-code text-[10px] text-[var(--ink-muted)]">
                    {article.date} · {article.readTime}
                  </span>
                </div>

                <h3 className="mt-1.5 text-sm sm:text-[15px] font-semibold text-[var(--ink-primary)] group-hover:underline underline-offset-4 decoration-[var(--border-strong)]">
                  {article.title}
                </h3>
                <p className="mt-0.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  {article.subtitle}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 self-end sm:self-center shrink-0 font-mono-code text-[11px] text-[var(--ink-muted)] group-hover:text-[var(--ink-primary)]">
              <span className="hidden sm:inline">Read</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
