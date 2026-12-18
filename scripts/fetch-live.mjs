// Reusable sync helper: fetches live Substack RSS, YouTube oEmbed metadata, and Duolingo streak.
const SUBSTACK_FEED = 'https://nipuntewari.substack.com/feed'
const DUOLINGO_USER = 'nipunsyn'
const YOUTUBE_URLS = [
  'https://youtu.be/4eUS8trd_yI',
  'https://youtu.be/OZbhht1XVFo',
  'https://youtu.be/tM4sLmt1Ui8',
]

function decodeXmlEntities(str = '') {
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

async function fetchSubstack() {
  try {
    const res = await fetch(SUBSTACK_FEED, {
      headers: { 'User-Agent': 'nipun-portfolio-sync/1.0' },
    })
    if (!res.ok) return { ok: false, status: res.status, items: [] }
    const xml = await res.text()
    const itemMatches = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)]
    const items = itemMatches.slice(0, 5).map((m, idx) => {
      const block = m[1]
      const title = decodeXmlEntities(block.match(/<title>([\s\S]*?)<\/title>/)?.[1] || '')
      const description = decodeXmlEntities(
        block.match(/<description>([\s\S]*?)<\/description>/)?.[1] || '',
      )
      const link = decodeXmlEntities(block.match(/<link>([\s\S]*?)<\/link>/)?.[1] || '')
      const pubDateRaw = decodeXmlEntities(block.match(/<pubDate>([\s\S]*?)<\/pubDate>/)?.[1] || '')
      const encoded = block.match(/<content:encoded>([\s\S]*?)<\/content:encoded>/)?.[1] || ''
      const wordCount = decodeXmlEntities(encoded).split(/\s+/).filter(Boolean).length
      const readMins = Math.max(2, Math.round(wordCount / 220))
      const dateObj = pubDateRaw ? new Date(pubDateRaw) : null
      const dateStr =
        dateObj && !Number.isNaN(dateObj.getTime())
          ? dateObj.toLocaleDateString('en-GB', { month: 'short', year: 'numeric' })
          : 'Recent'

      return {
        issue: String(idx + 1).padStart(2, '0'),
        title,
        subtitle: description,
        date: dateStr,
        readTime: `${readMins} min read`,
        url: link,
      }
    })
    return { ok: true, items }
  } catch (err) {
    return { ok: false, error: String(err), items: [] }
  }
}

async function fetchYouTube() {
  const results = []
  for (const url of YOUTUBE_URLS) {
    try {
      const res = await fetch(
        `https://www.youtube.com/oembed?url=${encodeURIComponent(url)}&format=json`,
      )
      if (!res.ok) {
        results.push({ url, ok: false, status: res.status })
        continue
      }
      const data = await res.json()
      results.push({
        url,
        ok: true,
        title: data.title,
        author: data.author_name,
        thumbnail: data.thumbnail_url,
      })
    } catch (err) {
      results.push({ url, ok: false, error: String(err) })
    }
  }
  return results
}

async function fetchDuolingo() {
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
    if (!res.ok) return { ok: false, status: res.status }
    const data = await res.json()
    const user = data?.users?.[0]
    if (!user) return { ok: false, error: 'User not found' }
    return {
      ok: true,
      username: user.username,
      streak: user.streak,
      totalXp: user.totalXp,
      learningLanguage: user.learningLanguage,
    }
  } catch (err) {
    return { ok: false, error: String(err) }
  }
}

const [substack, youtube, duolingo] = await Promise.all([
  fetchSubstack(),
  fetchYouTube(),
  fetchDuolingo(),
])

console.log(JSON.stringify({ substack, youtube, duolingo }, null, 2))
