/**
 * Vercel Serverless Function: /api/live
 * Fetches fresh Substack RSS posts + Duolingo streak with 1-hour edge caching
 * and automatic graceful fallback so the frontend never breaks.
 */

const SUBSTACK_FEED = 'https://nipuntewari.substack.com/feed'
const DUOLINGO_USER = 'nipunsyn'
const PODCAST_GIST_RAW =
  'https://gist.githubusercontent.com/NipunSyn23/80227ac70810e1423b6a3ddecc67f910/raw/now-listening.json'

function decodeXml(str = ''): string {
  return str
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#8217;/g, '’')
    .replace(/&#8216;/g, '‘')
    .replace(/&#8220;/g, '“')
    .replace(/&#8221;/g, '”')
    .replace(/&#8212;/g, '—')
    .replace(/<[^>]+>/g, '')
    .trim()
}

async function getSubstackArticles() {
  try {
    const res = await fetch(SUBSTACK_FEED, {
      headers: { 'User-Agent': 'nipun-portfolio-api/1.0' },
    })
    if (!res.ok) return null
    const xml = await res.text()
    const matches = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)]
    return matches.slice(0, 5).map((m, idx) => {
      const block = m[1]
      const title = decodeXml(block.match(/<title>([\s\S]*?)<\/title>/)?.[1] || '')
      const subtitle = decodeXml(block.match(/<description>([\s\S]*?)<\/description>/)?.[1] || '')
      const url = decodeXml(block.match(/<link>([\s\S]*?)<\/link>/)?.[1] || '')
      const pubDateRaw = decodeXml(block.match(/<pubDate>([\s\S]*?)<\/pubDate>/)?.[1] || '')
      const encoded = block.match(/<content:encoded>([\s\S]*?)<\/content:encoded>/)?.[1] || ''
      const words = decodeXml(encoded).split(/\s+/).filter(Boolean).length
      const readMins = Math.max(2, Math.round(words / 220))
      const d = pubDateRaw ? new Date(pubDateRaw) : null
      const date =
        d && !Number.isNaN(d.getTime())
          ? d.toLocaleDateString('en-GB', { month: 'short', year: 'numeric' })
          : 'Recent'

      return {
        id: `rss-${idx + 1}`,
        issue: String(idx + 1).padStart(2, '0'),
        title,
        subtitle,
        date,
        readTime: `${readMins} min read`,
        tag: 'SUBSTACK',
        url,
      }
    })
  } catch {
    return null
  }
}

async function getDuolingoStats() {
  try {
    const res = await fetch(
      `https://www.duolingo.com/2017-06-30/users?username=${encodeURIComponent(DUOLINGO_USER)}`,
      {
        headers: {
          'User-Agent': 'Mozilla/5.0',
          Accept: 'application/json',
        },
      },
    )
    if (!res.ok) return null
    const data = (await res.json()) as {
      users?: Array<{
        streak?: number
        totalXp?: number
        learningLanguage?: string
        courses?: Array<{ learningLanguage?: string; xp?: number }>
      }>
    }
    const user = data?.users?.[0]
    if (!user || typeof user.streak !== 'number') return null
    const spanishCourse = user.courses?.find((c) => c.learningLanguage === 'es')
    return {
      streak: user.streak,
      totalXp: user.totalXp ?? null,
      spanishXp: spanishCourse?.xp ?? null,
      learningLanguage: user.learningLanguage ?? 'es',
    }
  } catch {
    return null
  }
}

async function getApplePodcastNowListening() {
  try {
    const res = await fetch(PODCAST_GIST_RAW, {
      headers: {
        'User-Agent': 'nipun-portfolio-api/1.0',
        Accept: 'application/json',
      },
    })
    if (!res.ok) return null
    const data = (await res.json()) as {
      title?: string
      show?: string
      category?: string
      durationMins?: number
      progress?: number
      url?: string
      note?: string
      lastPlayedUtc?: string
    }
    if (!data?.title || !data?.show) return null
    return {
      title: data.title,
      show: data.show,
      category: data.category ?? 'PODCAST',
      durationMins: typeof data.durationMins === 'number' ? data.durationMins : null,
      progress: typeof data.progress === 'number' ? data.progress : 50,
      url: data.url ?? 'https://podcasts.apple.com/',
      note: data.note ?? 'Synced live from Apple Podcasts',
      lastPlayedUtc: data.lastPlayedUtc ?? null,
    }
  } catch {
    return null
  }
}

export default async function handler(
  _req: unknown,
  res: {
    setHeader: (key: string, value: string) => void
    status: (code: number) => { json: (body: unknown) => void }
  },
) {
  const [articles, duolingo, podcast] = await Promise.all([
    getSubstackArticles(),
    getDuolingoStats(),
    getApplePodcastNowListening(),
  ])

  // Edge cache for 15 minutes, serve stale for 24h while revalidating
  res.setHeader('Cache-Control', 's-maxage=900, stale-while-revalidate=86400')
  res.status(200).json({
    syncedAt: new Date().toISOString(),
    articles,
    duolingo,
    podcast,
  })
}
