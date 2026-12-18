export type ProjectSpriteKey = 'readingmap' | 'podmind' | 'jobpilot' | 'youtube-notes'

export interface ProjectItem {
  id: string
  name: string
  tag: string
  status: 'LIVE DEMO' | 'BETA' | 'CHROME EXT' | 'COMING SOON'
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

export const PROFILE = {
  name: 'Nipun',
  handle: '#CURIOUS-BUILDER',
  college: "QUEENS' COLLEGE, CAMBRIDGE",
  location: 'Cambridge, UK',
  // Easily editable bio line
  bio: "Curious person with a lot of interests, always eager to learn. Background in tech, drawn to product thinking—building small tools to scratch real itches, rowing on the Cam, and chasing good stories.",
  status: 'EXPLORING PRODUCT & BUILDING',
  email: 'nipuntewari11@gmail.com',
  resumeUrl: '/resume.pdf',
  links: {
    github: 'https://github.com/NipunSyn23',
    linkedin: 'https://www.linkedin.com/in/nipun-tewari/',
    substack: 'https://nipuntewari.substack.com/',
    email: 'mailto:nipuntewari11@gmail.com',
  },
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'readingmap',
    name: 'ReadingMap',
    tag: 'WEB APP · READING',
    status: 'COMING SOON',
    sprite: 'readingmap',
    tagline: 'Turn scattered books and highlights into a visual map of ideas.',
    problem:
      'Reading great books is easy to forget when notes live in isolated lists. I wanted a way to see how ideas, themes, and authors connect over time.',
    tradeoff:
      'Prioritized a fast visual canvas and frictionless book logging over heavy social feeds or complex Goodreads imports in v1.',
    whatsNext:
      'Smart theme clustering across books and a lightweight shareable shelf embed.',
    stack: ['React', 'TypeScript', 'Tailwind'],
    demoUrl: '#demo-readingmap',
    accentHex: '#38BDF8',
  },
  {
    id: 'podmind',
    name: 'PodMind',
    tag: 'AI TOOL · PODCASTS',
    status: 'COMING SOON',
    sprite: 'podmind',
    tagline: 'Capture, synthesize, and revisit the best moments from long-form podcasts.',
    problem:
      'Long episodes (like Acquired or deep history dives) are packed with mental models that vanish the moment the episode ends.',
    tradeoff:
      'Focused on crisp episode takeaways and searchable key moments rather than trying to replace a full podcast player.',
    whatsNext:
      'Cross-episode knowledge graph and spaced-repetition digest emails.',
    stack: ['Next.js', 'AI', 'Postgres'],
    demoUrl: '#demo-podmind',
    accentHex: '#A78BFA',
  },
  {
    id: 'jobpilot',
    name: 'JobPilot',
    tag: 'WORKFLOW · CAREER',
    status: 'COMING SOON',
    sprite: 'jobpilot',
    tagline: 'A calm, structured command center for tracking applications and outreach.',
    problem:
      'Spreadsheets break down during an active PM job search—follow-ups slip, referral context gets lost, and prep feels chaotic.',
    tradeoff:
      'Kept the pipeline intentionally opinionated with quick keyboard actions instead of bloated CRM customization.',
    whatsNext:
      'Interview prep rubrics per company and automated follow-up nudges.',
    stack: ['React', 'Node.js', 'SQL'],
    demoUrl: '#demo-jobpilot',
    accentHex: '#34D399',
  },
  {
    id: 'youtube-study-notes',
    name: 'YouTube Study Notes',
    tag: 'CHROME EXT · LEARNING',
    status: 'COMING SOON',
    sprite: 'youtube-notes',
    tagline: 'Timestamped, structured study notes right alongside any YouTube lecture.',
    problem:
      'Switching tabs between a technical video and a notes app breaks flow and makes it painful to jump back to exact explanations.',
    tradeoff:
      'Designed as an ultra-lightweight side companion with instant timestamp capture rather than a full video editor.',
    whatsNext:
      'One-click Markdown/Notion export and AI chapter summaries.',
    stack: ['Chrome API', 'TypeScript', 'React'],
    demoUrl: '#demo-youtube-notes',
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
      'A masterclass in economy of language. Every sentence carries weight—a reminder that incentives and power dynamics quietly reshape every system.',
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
      'Unforgettable narrative perspective. Proof that framing and voice can turn even the heaviest moments in history into something deeply human.',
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
      'Razor-sharp wit wrapped around a timeless warning about vanity, aesthetics, and the hidden cost of chasing surface appearances.',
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
      'Deep, nuanced storytelling on pivotal historical turning points—shows how human psychology, incentives, and accidents shape the world.',
    currentlyListening: true,
  },
  {
    id: 'acquired',
    title: 'Acquired',
    host: 'Ben Gilbert & David Rosenthal',
    category: 'BUSINESS & TECH',
    accentHex: '#38BDF8',
    whyILoveIt:
      'The gold standard for dissecting how iconic companies and products were actually built—strategy, distribution, and lucky breaks.',
  },
  {
    id: 'coffee-break-spanish',
    title: 'Coffee Break Spanish',
    host: 'Mark & Kara',
    category: 'LANGUAGE',
    accentHex: '#FACC15',
    whyILoveIt:
      'Bite-sized daily immersion—a great reminder that consistency beats intensity when learning anything new (plus, ¡Vamos Rafa!).',
  },
]

export const ARTICLES: ArticleItem[] = [
  {
    id: 'crumb-003',
    issue: '#03',
    title: 'audiocrumb#003: It Started With a Song on a Pen Drive. It Ended With the IRA.',
    subtitle:
      'A curiosity-led detour tracing an unexpected thread from a song on a pen drive all the way to the IRA.',
    date: 'Jun 2025',
    readTime: 'Audio Crumb',
    tag: 'HISTORY & MUSIC',
    url: 'https://nipuntewari.substack.com/p/audiocrumb003-it-started-with-a-song',
  },
  {
    id: 'crumb-005',
    issue: '#05',
    title: 'audiocrumb#005: Game, Set, Match — The Beauty and Brutality of Tennis',
    subtitle: 'What Tennis Taught Me About Love, Loss, and Starting at Zero',
    date: 'Jun 2025',
    readTime: 'Audio Crumb',
    tag: 'TENNIS & LIFE',
    url: 'https://nipuntewari.substack.com/p/audiocrumb005-game-set-match-the',
  },
  {
    id: 'crumb-007',
    issue: '#07',
    title: 'crumb#007: Behind the Vault Door — The Real Story of Stockholm Syndrome',
    subtitle:
      'How a bank robbery became a nation’s live drama and the beginning of a legend.',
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
    takeaway:
      'Tracing how modern institutions, political incentives, and global power shifts actually work beneath the headlines.',
    url: 'https://youtube.com/playlist?list=PLh9mgdi4rNeyViG2ar68jkgEi4y6doNZy&si=Wtuy4xECcFeuX_X1',
  },
  {
    id: 'lec-3b1b-calculus',
    courseCode: 'YT-02',
    title: 'Essence of Calculus',
    source: '3Blue1Brown',
    topic: 'MATHEMATICS',
    status: 'WATCHING',
    progress: 60,
    takeaway:
      'Visual intuition over rote formulas—the gold standard for turning abstract ideas into crystal-clear mental models.',
    url: 'https://youtube.com/playlist?list=PLZHQObOWTQDMsr9K-rj53DwVRMYO3t5Yr&si=YSkinORU9CsOyQB4',
  },
  {
    id: 'lec-oxford-phil',
    courseCode: 'YT-03',
    title: 'General Philosophy',
    source: 'University of Oxford',
    topic: 'PHILOSOPHY',
    status: 'COMPLETED',
    progress: 100,
    takeaway:
      'Skepticism, knowledge, free will, and mind—a great workout in questioning first principles (even as a Cambridge student).',
    url: 'https://youtube.com/playlist?list=PL2FEB728FF960FBD9&si=Zio6zkS1MIdYQR-t',
  },
]

export const CURRENTLY = {
  updatedLabel: 'CAMBRIDGE · DEC 2026',
  watching: {
    title: 'Power and Politics in Today’s World',
    source: 'YaleCourses',
    topic: 'POLITICAL ECONOMY',
    progress: 55,
    note: 'Tracing how modern institutions, political incentives, and global power shifts actually work beneath the headlines.',
    url: 'https://youtube.com/playlist?list=PLh9mgdi4rNeyViG2ar68jkgEi4y6doNZy&si=Wtuy4xECcFeuX_X1',
  },
  reading: {
    title: 'The Master and Margarita',
    author: 'Mikhail Bulgakov',
    progress: 35,
    note: 'Wickedly sharp Soviet satire, chaos, and surrealism—the devil arrives in Moscow with a giant talking black cat.',
  },
  listening: {
    title: 'Formula 1: The History and Business',
    show: 'Acquired',
    category: 'BUSINESS & SPORT',
    note: 'How a niche European racing championship turned into a global media, engineering, and commercial juggernaut.',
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
    note: '“Grove Street, home.” Endless curiosity, cheat codes, Los Santos radio, and the first game world that felt truly alive.',
  },
  {
    id: 'fifa-14',
    sprite: 'fifa-14',
    title: 'FIFA 14',
    year: '2013',
    tag: 'DREAMING · CAREER MODE',
    accentHex: '#38BDF8',
    note: 'Peak FIFA soundtrack (Smallpools’ Dreaming on loop), late-night Career Mode rebuilds, and classic Rooney volleys.',
  },
  {
    id: 'ac-syndicate',
    sprite: 'ac-syndicate',
    title: "Assassin's Creed Syndicate",
    year: '2015',
    tag: 'VICTORIAN LONDON',
    accentHex: '#EAB308',
    note: 'Ziplining across Victorian London rooftops, industrial-era history, and the Thames rendered in unforgettable detail.',
  },
]

export const FAVORITE_ART = {
  title: 'The Hunters in the Snow',
  artist: 'Pieter Bruegel the Elder',
  year: '1565',
  medium: 'Oil on wood',
  museum: 'Kunsthistorisches Museum, Vienna',
  note:
    'A whole winter world held inside a single frame—weary hunters and hounds descending past bare trees, the warmth of the inn fire on the left, tiny skaters across frozen ponds below, and jagged peaks rising into a cold pale sky. Every time you zoom in, there is another human story unfolding.',
}

export const SPANISH_STREAK = '1,145'
export const SPANISH_XP = '390,355'

export const LEXICON = {
  englishWord: {
    term: 'Cwtch',
    note: 'A warm hug or a safe, cozy little haven',
  },
  spanishPhrase: {
    term: '¿Qué pasa?',
    note: 'Effortless everyday Spanish',
  },
  motto: {
    term: '“Be curious, not judgmental.”',
    note: 'Ted Lasso',
  },
}
