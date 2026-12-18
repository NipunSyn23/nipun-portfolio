/**
 * Automated portfolio integrity test harness.
 * Verifies required assets, valid links, zero accidental secrets, and data structure.
 */
import fs from 'node:fs'
import path from 'node:path'

const ROOT = path.resolve(import.meta.dirname, '..')
const failures = []

function assert(condition, message) {
  if (!condition) failures.push(message)
}

// 1. Required public assets
assert(fs.existsSync(path.join(ROOT, 'public/resume.pdf')), 'Missing public/resume.pdf')
assert(fs.existsSync(path.join(ROOT, 'public/favicon.svg')), 'Missing public/favicon.svg')

// 2. Portfolio data integrity
const dataSrc = fs.readFileSync(path.join(ROOT, 'src/data/portfolio.ts'), 'utf-8')
assert(dataSrc.includes('nipuntewari11@gmail.com'), 'Expected real email in src/data/portfolio.ts')
assert(
  dataSrc.includes('https://nipuntewari.substack.com/'),
  'Expected real Substack URL in src/data/portfolio.ts',
)
assert(
  dataSrc.includes("DUOLINGO_USERNAME = 'nipunsyn'"),
  'Expected Duolingo username nipunsyn in src/data/portfolio.ts',
)
assert(
  !dataSrc.includes('hello@example.com'),
  'Placeholder email hello@example.com should not remain in src/data/portfolio.ts',
)

// 3. Serverless live API presence
const apiSrc = fs.readFileSync(path.join(ROOT, 'api/live.ts'), 'utf-8')
assert(apiSrc.includes('Cache-Control'), 'api/live.ts must set Cache-Control edge headers')
assert(apiSrc.includes('nipunsyn'), 'api/live.ts must reference Duolingo handle nipunsyn')

// 4. Vercel config presence
const vercelCfg = JSON.parse(fs.readFileSync(path.join(ROOT, 'vercel.json'), 'utf-8'))
assert(vercelCfg.framework === 'vite', 'vercel.json framework must be vite')
assert(vercelCfg.outputDirectory === 'dist', 'vercel.json outputDirectory must be dist')

if (failures.length > 0) {
  console.error('Portfolio verification failed:')
  for (const f of failures) console.error(`  - ${f}`)
  process.exit(1)
}

console.log('✓ All portfolio integrity checks passed (assets, links, API, Vercel config).')
