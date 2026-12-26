#!/usr/bin/env node
/**
 * Reads Apple Podcasts' local iCloud-synced SQLite database (MTLibrary.sqlite) in
 * read-only mode, finds the most recently played 1hr+ podcast episode (excluding sleep tracks),
 * and pushes a lightweight JSON snapshot to Nipun's public GitHub Gist when changed.
 */
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

const GIST_ID = '80227ac70810e1423b6a3ddecc67f910'
const MIN_DURATION_SEC = 3600 // 1 hour+
const EXCLUDE_SHOW_KEYWORDS = ['sleep', 'white noise', 'rain sounds']

const DB_PATH = path.join(
  os.homedir(),
  'Library',
  'Group Containers',
  '243LU875E5.groups.com.apple.podcasts',
  'Documents',
  'MTLibrary.sqlite',
)
const CACHE_PATH = path.join(os.tmpdir(), 'nipun-podcast-sync-last.json')

const SQL = `
SELECT
  p.ZTITLE AS show,
  p.ZCATEGORY AS category,
  p.ZSTORECOLLECTIONID AS showId,
  e.ZTITLE AS title,
  ROUND(m.ZDURATION) AS durationSec,
  ROUND(COALESCE(e.ZPLAYHEAD, 0)) AS playheadSec,
  e.ZPLAYSTATE AS playState,
  e.ZSTORETRACKID AS trackId,
  e.ZWEBPAGEURL AS webpageUrl,
  datetime(e.ZLASTDATEPLAYED + 978307200, 'unixepoch') AS lastPlayedUtc
FROM ZMTEPISODE e
JOIN ZMTPODCAST p ON e.ZPODCAST = p.Z_PK
JOIN ZMTMEDIAENCLOSURE m ON m.ZEPISODE = e.Z_PK
WHERE m.ZDURATION >= ${MIN_DURATION_SEC}
  AND e.ZLASTDATEPLAYED IS NOT NULL
ORDER BY e.ZLASTDATEPLAYED DESC
LIMIT 15;
`

function findBinary(name, fallbacks) {
  for (const candidate of fallbacks) {
    if (fs.existsSync(candidate)) return candidate
  }
  return name
}

function main() {
  if (!fs.existsSync(DB_PATH)) {
    console.error('Apple Podcasts database not found:', DB_PATH)
    process.exit(0)
  }

  const sqliteBin = findBinary('sqlite3', ['/usr/bin/sqlite3', '/opt/homebrew/bin/sqlite3'])
  const ghBin = findBinary('gh', ['/opt/homebrew/bin/gh', '/usr/local/bin/gh'])

  const raw = execFileSync(sqliteBin, ['-readonly', '-json', DB_PATH, SQL], {
    encoding: 'utf-8',
  }).trim()

  if (!raw) {
    console.log('No 1hr+ podcast episodes found yet.')
    process.exit(0)
  }

  const rows = JSON.parse(raw)
  const picked = rows.find((r) => {
    const hay = `${r.show || ''} ${r.title || ''}`.toLowerCase()
    return !EXCLUDE_SHOW_KEYWORDS.some((kw) => hay.includes(kw))
  })

  if (!picked) {
    console.log('No eligible 1hr+ podcast episode found after filtering.')
    process.exit(0)
  }

  const durationSec = Number(picked.durationSec) || 3600
  const playheadSec = Number(picked.playheadSec) || 0
  const durationMins = Math.round(durationSec / 60)

  // Apple Podcasts ZPLAYSTATE: 0 = played/completed, 1 = in-progress, 2 = unplayed/started
  let progress = 50
  if (picked.playState === 0) {
    progress = 100
  } else if (playheadSec > 0) {
    progress = Math.min(99, Math.max(5, Math.round((playheadSec / durationSec) * 100)))
  } else {
    progress = 10
  }

  const appleUrl =
    picked.showId && picked.trackId
      ? `https://podcasts.apple.com/podcast/id${picked.showId}?i=${picked.trackId}`
      : picked.webpageUrl || 'https://podcasts.apple.com/'

  const payload = {
    title: String(picked.title || '').trim(),
    show: String(picked.show || 'Podcast').trim(),
    category: String(picked.category || 'PODCAST').trim().toUpperCase(),
    durationMins,
    progress,
    url: appleUrl,
    note: `${durationMins} min episode · Synced live from Apple Podcasts`,
    lastPlayedUtc: picked.lastPlayedUtc,
  }

  const serialized = JSON.stringify(payload, null, 2) + '\n'

  // Skip GitHub Gist update if nothing changed since last run
  if (fs.existsSync(CACHE_PATH)) {
    const prev = fs.readFileSync(CACHE_PATH, 'utf-8')
    if (prev === serialized) {
      console.log('Unchanged:', payload.show, '-', payload.title)
      return
    }
  }

  const tmpFile = path.join(os.tmpdir(), 'now-listening.json')
  fs.writeFileSync(tmpFile, serialized, 'utf-8')
  execFileSync(ghBin, ['gist', 'edit', GIST_ID, '-f', 'now-listening.json', tmpFile], {
    stdio: 'inherit',
  })
  fs.writeFileSync(CACHE_PATH, serialized, 'utf-8')
  console.log('Synced to Gist:', payload.show, '-', payload.title, `(${progress}%)`)
}

main()
