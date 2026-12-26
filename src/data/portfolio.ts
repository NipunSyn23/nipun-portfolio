export type ProjectSpriteKey =
  | 'readingmap'
  | 'podmind'
  | 'jobpilot'
  | 'youtube-notes'
  | 'subtext'

export type ProjectCategory = 'web' | 'extension'

export interface ProjectItem {
  id: string
  name: string
  shortName: string
  category: ProjectCategory
  tag: string
  status: 'LIVE DEMO' | 'BETA' | 'CHROME EXT' | 'CHROME + SAFARI' | 'COMING SOON'
  sprite: ProjectSpriteKey
  tagline: string
  problem: string
  tradeoff: string
  whatsNext: string
  stack: string[]
  demoUrl: string
  repoUrl?: string
  accentHex: string
}

export interface BookItem {
  id: string
  title: string
  shortLabel: string
  author: string
  year: string
  spineHeight: number // px
  spineWidth: number // px
  accentHex: string
  secondaryHex: string
  takeaway: string
  favoriteLine?: string
}

export interface PodcastItem {
  id: string
  title: string
  host: string
  category: string
  accentHex: string
  whyILoveIt: string
  currentlyListening?: boolean
}

export interface ArticleItem {
  id: string
  issue: string
  title: string
  subtitle: string
  date: string
  readTime: string
  tag: string
  url: string
}

export interface LectureItem {
  id: string
  courseCode: string
  title: string
  source: string
  topic: string
  status: 'WATCHING' | 'COMPLETED' | 'QUEUED'
  progress: number // 0 - 100
  takeaway: string
  url: string
}

export interface GameItem {
  id: string
  sprite: 'gta-sa' | 'fifa-14' | 'ac-syndicate'
  title: string
  year: string
  tag: string
  accentHex: string
  note: string
}

export const SUBSTACK_URL = 'https://nipuntewari.substack.com/'
export const DUOLINGO_USERNAME = 'nipunsyn'
export const FORMAL_DINNERS_COUNT = 6
export const SPANISH_XP_FALLBACK = '358,424'

export const PROFILE = {
  name: 'Nipun Tewari',
  handle: 'CAMBRIDGE · BUILDER',
  role: 'Cambridge MBA Distinction Scholar · Ex-ML Engineer',
  college: "QUEENS' COLLEGE, CAMBRIDGE",
  location: 'Cambridge, UK',
  bio: 'Spent four years building ML systems at Groww and JioStar. Now at Cambridge for my MBA, rowing early mornings on the Cam, tinkering with small tools, and figuring out what to build next.',
  status: 'BUILDING & EXPLORING',
  email: 'nipuntewari11@gmail.com',
  resumeUrl: '/resume.pdf',
  links: {
    github: 'https://github.com/NipunSyn23',
    linkedin: 'https://www.linkedin.com/in/nipun-tewari/',
    substack: 'https://nipuntewari.substack.com/',
    calendar: 'https://cal.com/nipun-tewari-yoykdn/15min',
    email: 'mailto:nipuntewari11@gmail.com',
  },
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'jobpilot',
    name: 'JobPilot',
    shortName: 'JobPilot',
    category: 'web',
    tag: 'WORKFLOW · CAREER',
    status: 'LIVE DEMO',
    sprite: 'jobpilot',
    tagline: 'A simple workspace for tracking applications, referrals, and follow-ups.',
    problem:
      'Spreadsheets get messy fast during a job search. Follow-ups slip, referral notes get scattered, and prep feels chaotic.',
    tradeoff:
      'Kept the stages opinionated with quick keyboard shortcuts instead of overbuilding custom CRM settings.',
    whatsNext: 'Company-specific prep notes and gentle follow-up reminders.',
    stack: ['MBA Job Hunt', 'No Spreadsheets', 'Daily Habit'],
    demoUrl: 'https://jobpilot-demo-eight.vercel.app',
    accentHex: '#34D399',
  },
  {
    id: 'podmind',
    name: 'PodMind',
    shortName: 'PodMind',
    category: 'web',
    tag: 'AI TOOL · PODCASTS',
    status: 'LIVE DEMO',
    sprite: 'podmind',
    tagline: 'Save and revisit the best parts of long-form podcasts.',
    problem:
      'Long episodes like Acquired or history deep dives are full of good ideas that I usually forget a week later.',
    tradeoff:
      'Focused on crisp episode takeaways and searchable moments rather than trying to build another podcast player.',
    whatsNext: 'Linking related moments across episodes and a simple weekly recap.',
    stack: ['3hr Podcasts', 'Memory', 'Idea Capture'],
    demoUrl: 'https://podmind-demo.vercel.app',
    accentHex: '#A78BFA',
  },
  {
    id: 'readingmap',
    name: 'ReadingMap',
    shortName: 'ReadingMap',
    category: 'web',
    tag: 'WEB APP · READING',
    status: 'LIVE DEMO',
    sprite: 'readingmap',
    tagline: 'A visual way to map out books, notes, and how ideas connect.',
    problem:
      'I read a lot, but my highlights end up buried in separate lists and I forget how different books tie together.',
    tradeoff:
      'Kept v1 focused on a clean visual map and fast book logging instead of adding social feeds or heavy imports.',
    whatsNext: 'Grouping themes across books and an easy way to share a reading shelf.',
    stack: ['Personal Itch', 'Visual Notes', 'Book Nerd'],
    demoUrl: 'https://readingmap-showcase.vercel.app',
    accentHex: '#38BDF8',
  },
  {
    id: 'subtext',
    name: 'Subtext',
    shortName: 'Subtext',
    category: 'extension',
    tag: 'EXTENSION · LANGUAGES',
    status: 'LIVE DEMO',
    sprite: 'subtext',
    tagline: 'Passive Spanish immersion layered onto the web pages you already read.',
    problem:
      'Flashcards and daily streaks only go so far. Real fluency needs constant exposure in context without breaking your normal reading flow.',
    tradeoff:
      'Built it local-first with zero backend using Chrome on-device AI and an offline CEFR dictionary, trading cloud sync for instant speed and privacy.',
    whatsNext: 'One-click Anki sync and expanding regional vocab packs beyond Spanish.',
    stack: ['Local AI', 'Spanish', 'Anki Export'],
    demoUrl: '/demos/subtext/',
    repoUrl: 'https://github.com/NipunSyn23/subtext',
    accentHex: '#F59E0B',
  },
  {
    id: 'lectura',
    name: 'Lectura',
    shortName: 'Lectura',
    category: 'extension',
    tag: 'CHROME EXT · AI STUDY',
    status: 'LIVE DEMO',
    sprite: 'youtube-notes',
    tagline: 'Turn any YouTube lecture or playlist into university-grade visual study sheets in one click.',
    problem:
      'Most AI video tools spit out walls of linear bullet points you never re-read, and jumping between lecture tabs breaks focus.',
    tradeoff:
      'Built a local-first engine and Chrome extension that synthesizes non-linear A4 PDF sheets with bespoke SVG diagrams and active-recall Q&As instead of another generic summary sidebar.',
    whatsNext: 'Full-playlist course architecture packs and automated local knowledge-base indexing.',
    stack: ['Yale Lectures', 'Visual PDFs', 'Local-First'],
    demoUrl: '/demos/lectura/',
    accentHex: '#FB7185',
  },
]

export const BOOKS: BookItem[] = [
  {
    id: 'animal-farm',
    title: 'Animal Farm',
    shortLabel: 'Animal Farm',
    author: 'George Orwell',
    year: '1945',
    spineHeight: 168,
    spineWidth: 44,
    accentHex: '#EF4444',
    secondaryHex: '#F59E0B',
    takeaway:
      'Short, sharp, and hard to forget. Still the clearest book I have read on how power and incentives quietly twist even the best intentions.',
    favoriteLine: '“All animals are equal, but some animals are more equal than others.”',
  },
  {
    id: 'the-book-thief',
    title: 'The Book Thief',
    shortLabel: 'Book Thief',
    author: 'Markus Zusak',
    year: '2005',
    spineHeight: 204,
    spineWidth: 52,
    accentHex: '#F59E0B',
    secondaryHex: '#38BDF8',
    takeaway:
      'Told from an unusual perspective, and it somehow makes a very dark period in history feel deeply personal and human.',
    favoriteLine: '“I have hated the words and I have loved them, and I hope I have made them right.”',
  },
  {
    id: 'dorian-gray',
    title: 'The Picture of Dorian Gray',
    shortLabel: 'Dorian Gray',
    author: 'Oscar Wilde',
    year: '1890',
    spineHeight: 186,
    spineWidth: 48,
    accentHex: '#10B981',
    secondaryHex: '#EAB308',
    takeaway:
      'Smart, funny, and uncomfortable in the best way. Wilde packs more into one sentence than most books fit into a chapter.',
    favoriteLine: '“To define is to limit.”',
  },
]

export const PODCASTS: PodcastItem[] = [
  {
    id: 'conflicted',
    title: 'Conflicted',
    host: 'Zach Cornwell',
    category: 'HISTORY',
    accentHex: '#F97316',
    whyILoveIt:
      'Great storytelling on messy turning points in history. Very easy to get hooked on.',
    currentlyListening: true,
  },
  {
    id: 'acquired',
    title: 'Acquired',
    host: 'Ben Gilbert & David Rosenthal',
    category: 'BUSINESS & TECH',
    accentHex: '#38BDF8',
    whyILoveIt:
      'Long, thorough breakdowns of how big companies actually got built. My go-to for long walks.',
  },
  {
    id: 'coffee-break-spanish',
    title: 'Coffee Break Spanish',
    host: 'Mark & Kara',
    category: 'LANGUAGE',
    accentHex: '#FACC15',
    whyILoveIt:
      'Short daily episodes that actually stick. A big part of keeping my Spanish going over the last few years.',
  },
]

export const ARTICLES: ArticleItem[] = [
  {
    id: 'crumb-003',
    issue: '#03',
    title: 'audiocrumb#003: It Started With a Song on a Pen Drive. It Ended With the IRA.',
    subtitle: 'Tracing an unexpected thread from a song on a pen drive all the way to the IRA.',
    date: 'Jun 2025',
    readTime: 'Audio Crumb',
    tag: 'HISTORY & MUSIC',
    url: 'https://nipuntewari.substack.com/p/audiocrumb003-it-started-with-a-song',
  },
  {
    id: 'crumb-005',
    issue: '#05',
    title: 'audiocrumb#005: Game, Set, Match: The Beauty and Brutality of Tennis',
    subtitle: 'What Tennis Taught Me About Love, Loss, and Starting at Zero',
    date: 'Jun 2025',
    readTime: 'Audio Crumb',
    tag: 'TENNIS & LIFE',
    url: 'https://nipuntewari.substack.com/p/audiocrumb005-game-set-match-the',
  },
  {
    id: 'crumb-007',
    issue: '#07',
    title: 'crumb#007: Behind the Vault Door: The Real Story of Stockholm Syndrome',
    subtitle: 'How a bank robbery became a nation’s live drama and the beginning of a legend.',
    date: 'Jun 2025',
    readTime: '9 min read',
    tag: 'HISTORY & PSYCH',
    url: 'https://nipuntewari.substack.com/p/crumb007-behind-the-vault-door-the',
  },
]

export const LECTURES: LectureItem[] = [
  {
    id: 'lec-yale-power',
    courseCode: 'YT-01',
    title: 'Power and Politics in Today’s World',
    source: 'YaleCourses',
    topic: 'POLITICAL ECONOMY',
    status: 'WATCHING',
    progress: 55,
    takeaway: 'Good lectures on how institutions, elections, and global politics actually play out.',
    url: 'https://youtube.com/playlist?list=PLh9mgdi4rNeyViG2ar68jkgEi4y6doNZy&si=Wtuy4xECcFeuX_X1',
  },
]

export const CURRENTLY = {
  updatedLabel: 'CAMBRIDGE · DEC 2026',
  watching: {
    title: 'Power and Politics in Today’s World',
    source: 'YaleCourses',
    topic: 'POLITICAL ECONOMY',
    progress: 55,
    note: 'Good lectures on how institutions, elections, and global politics actually play out.',
    url: 'https://youtube.com/playlist?list=PLh9mgdi4rNeyViG2ar68jkgEi4y6doNZy&si=Wtuy4xECcFeuX_X1',
  },
  reading: {
    title: 'The Master and Margarita',
    author: 'Mikhail Bulgakov',
    progress: 35,
    note: 'Strange, funny Soviet satire about the devil showing up in Moscow with a giant talking black cat.',
  },
  listening: {
    title: 'Formula 1: The History and Business',
    show: 'Acquired',
    category: 'BUSINESS & SPORT',
    note: 'How a European racing series turned into a massive global business.',
    url: 'https://podcasts.apple.com/in/podcast/acquired/id1050462261?i=1000752750417',
  },
}

export const GAMES: GameItem[] = [
  {
    id: 'gta-san-andreas',
    sprite: 'gta-sa',
    title: 'GTA: San Andreas',
    year: '2004',
    tag: 'GROVE STREET · OPEN WORLD',
    accentHex: '#22C55E',
    note: 'Grove Street, home. Cheat codes, Los Santos radio, and the first open world I got completely lost in.',
  },
  {
    id: 'fifa-14',
    sprite: 'fifa-14',
    title: 'FIFA 14',
    year: '2013',
    tag: 'DREAMING · CAREER MODE',
    accentHex: '#38BDF8',
    note: 'Peak FIFA soundtrack (Dreaming on loop), late-night Career Mode, and Rooney volleys.',
  },
  {
    id: 'ac-syndicate',
    sprite: 'ac-syndicate',
    title: "Assassin's Creed Syndicate",
    year: '2015',
    tag: 'VICTORIAN LONDON',
    accentHex: '#EAB308',
    note: 'Climbing around Victorian London rooftops and ziplining across the Thames.',
  },
]

export const FAVORITE_ART = {
  title: 'The Hunters in the Snow',
  artist: 'Pieter Bruegel the Elder',
  year: '1565',
  medium: 'Oil on wood',
  museum: 'Kunsthistorisches Museum, Vienna',
  note: 'There is an entire winter day happening inside one painting. Tired hunters walking down the hill, people warming up by the inn fire, tiny skaters on the frozen ponds below, and sharp mountains in the back. Every time you look closer, you spot something new.',
}

export const SPANISH_STREAK = '1,146'

export const CD_TRACKS = [
  {
    id: 'rhcp-snow',
    index: '01',
    artist: 'RHCP',
    song: 'SNOW (HEY OH)',
    reason: 'Snow (Hey Oh): My favourite guitar riff of all time.',
  },
  {
    id: 'beatles-all-my-loving',
    index: '02',
    artist: 'THE BEATLES',
    song: 'ALL MY LOVING',
    reason: 'All My Loving: My favourite Beatles song.',
  },
  {
    id: 'fifa-dreaming',
    index: '03',
    artist: 'SMALLPOOLS',
    song: 'DREAMING',
    reason: 'Dreaming (FIFA 14): My favourite FIFA song of all time.',
  },
] as const
export const SPANISH_XP = '390,355'

export const LEXICON = {
  englishWord: {
    term: 'Cwtch',
    note: 'A warm hug or a safe, cozy little spot',
  },
  spanishPhrase: {
    term: '¿Qué pasa?',
    note: 'Everyday Spanish',
  },
  motto: {
    term: '“Be curious, not judgmental.”',
    note: 'Ted Lasso',
  },
}
