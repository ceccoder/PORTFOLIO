export type ProjectCategory = 'All' | 'Systems & Hardware' | 'Full-Stack' | 'Automation & AI';

export interface Project {
  id: string;
  title: string;
  tagline: string;
  category: Exclude<ProjectCategory, 'All'>;
  status: string;
  highlight?: string;
  problem: string;
  engineering: string[];
  stack: string[];
  repoUrl: string;
  liveUrl?: string;
  liveLabel?: string;
  testsPassed?: string;
}

export interface Achievement {
  title: string;
  organization: string;
  detail: string;
  tag: string;
  link?: string;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export const PROFILE = {
  name: 'Muzammil Raza',
  handle: 'ceccoder',
  role: 'BTech CSE Undergrad · Backend Systems, Real-Time APIs & Applied AI',
  summary:
    'I build tested backend services, real-time WebSocket platforms, zero-cost automation pipelines, and embedded hardware integrations. Focused on clean architecture, verifiable engineering, and open-source systems.',
  githubUrl: 'https://github.com/ceccoder',
  linkedinUrl: 'https://www.linkedin.com/in/muzammil-raza-5699a3391',
  availability: 'Open to SWE Internships, Research Internships & GSoC / LFX',
};

export const PROJECTS: Project[] = [
  {
    id: 'navia',
    title: 'NAVIA',
    tagline: 'Accessible Indoor Navigation & ESP32-C3 Tactile Haptic Wearable',
    category: 'Systems & Hardware',
    status: 'Deployed · Hardware Prototype Phase 3',
    highlight: 'Vishwakarma Award Phase 3 — Maker Bhawan, IIT Indore',
    problem:
      'GPS fails indoors, leaving visually impaired and wheelchair users without reliable navigation in multi-story hospitals and public buildings.',
    engineering: [
      'FastAPI + NetworkX routing engine that prunes stairs and narrow doorways before running Dijkstra shortest-path and 2D turn-vector synthesis.',
      'Flutter mobile client fusing Google ML Kit OCR sign anchoring, TTS voice alerts, offline route fallback, and GitHub Releases OTA APK updates.',
      'ESP32-C3 SuperMini BLE GATT firmware driving NPN-switched dual haptic motors and 20 Hz VL53L0X Time-of-Flight obstacle detection (< 70 cm).',
    ],
    stack: ['Python', 'FastAPI', 'NetworkX', 'Flutter', 'ESP32-C3 (C++)', 'BLE GATT', 'Docker'],
    repoUrl: 'https://github.com/ceccoder/NAVIA',
    liveUrl: 'https://navia-ritk.onrender.com/health',
    liveLabel: 'Live API',
    testsPassed: '8/8 pytest',
  },
  {
    id: 'classpulse',
    title: 'ClassPulse',
    tagline: 'Real-Time YouTube Live Classroom Polling & Engagement Analytics',
    category: 'Full-Stack',
    status: 'Live in Production',
    problem:
      'Teachers streaming live classes on YouTube cannot manually count answers or run rapid comprehension checks across a fast-moving live chat.',
    engineering: [
      'YouTube Data API v3 live chat poller paired with a modular regex/extensible vote detection engine parsing concise and natural-language student replies.',
      'FastAPI WebSocket connection manager broadcasting live Chart.js poll visualizations, attendance (#present), and leaderboards with zero page refresh.',
      'Async SQLAlchemy supporting SQLite locally and PostgreSQL in production, with instant CSV export and automated GitHub Actions CI.',
    ],
    stack: ['Python', 'FastAPI', 'WebSockets', 'YouTube Data API', 'React', 'TypeScript', 'Tailwind CSS'],
    repoUrl: 'https://github.com/ceccoder/ClassPulse',
    liveUrl: 'https://class-pulse-flame.vercel.app',
    liveLabel: 'Live App',
    testsPassed: '31/31 pytest',
  },
  {
    id: 'hackathon-alert-system',
    title: 'Hackathon Alert System',
    tagline: 'Zero-Cost Multi-Platform Hackathon Discovery & Telegram Alert Pipeline',
    category: 'Automation & AI',
    status: 'Active · Daily Automated Runs',
    problem:
      'Engineering students miss hackathons scattered across Devfolio, Unstop, MLH, SIH, Hack2skill, and college portals without paying for hosted automation tools.',
    engineering: [
      'Modular scraper architecture per platform plus a JSON-driven generic scraper for university portals, with cross-platform normalization and deduplication.',
      'Runs daily at 03:30 UTC on GitHub Actions at ₹0/month, persisting SQLite + JSON state across ephemeral runners with 30-day artifact backups.',
      'Telegram Bot API client supporting digest mode, individual alerts, dry-run testing, and per-run rate limits backed by fixture-driven unit tests.',
    ],
    stack: ['Python', 'SQLite', 'BeautifulSoup', 'Telegram Bot API', 'GitHub Actions', 'Pytest'],
    repoUrl: 'https://github.com/ceccoder/hackathon-alert-system',
    testsPassed: '28/28 pytest',
  },
  {
    id: 'studymentor-ai',
    title: 'StudyMentor AI',
    tagline: 'Full-Stack AI Study Planner, Adaptive Quizzes & Mentor Chat',
    category: 'Automation & AI',
    status: 'Implemented · Docker & Render Ready',
    problem:
      'Students juggling multi-subject syllabi need structured daily schedules weighted toward weak topics and immediate diagnostic quizzes.',
    engineering: [
      'FastAPI backend with JWT authentication, Async SQLAlchemy, Alembic database migrations, and WebSocket mentor chat.',
      'Resilient LLM orchestration prioritizing Groq (llama-3.3-70b-versatile with llama-3.1-8b-instant fallback), optional OpenAI, and an offline pedagogy fallback.',
      'Full async API test suite covering auth, profiles, progress tracking, study plans, and quiz scoring.',
    ],
    stack: ['Python', 'FastAPI', 'Async SQLAlchemy', 'Alembic', 'Groq API', 'PostgreSQL', 'Docker'],
    repoUrl: 'https://github.com/ceccoder/StudyMentor-AI',
    testsPassed: '28/28 pytest',
  },
];

export const OPEN_SOURCE = {
  project: 'CNCF Meshery',
  prTitle: 'fix(mesheryctl): return clear error when dashboard endpoint is unreachable',
  prNumber: '#25100',
  prUrl: 'https://github.com/meshery/meshery/pull/25100',
  repoUrl: 'https://github.com/ceccoder/meshery',
  summary:
    'Improved CLI diagnostics in mesheryctl (Go) so users receive a clear, actionable error when the Meshery dashboard endpoint cannot be reached.',
};

export const ACHIEVEMENTS: Achievement[] = [
  {
    title: 'Vishwakarma Award — Phase 3 (Prototype Stage)',
    organization: 'Maker Bhawan, IIT Indore',
    detail: 'Selected for NAVIA, an independently built indoor navigation and haptic wearable system.',
    tag: 'National Award',
    link: 'https://github.com/ceccoder/NAVIA',
  },
  {
    title: 'Overall 1st Place (₹15,000)',
    organization: 'NAVKRITI Idea Rangmanch 2.0',
    detail: 'First place overall for technical innovation and real-world feasibility.',
    tag: 'Competition',
  },
  {
    title: 'Google Student Ambassador',
    organization: 'Google',
    detail: 'Completed Phase 1 over six months; currently progressing through Phase 2.',
    tag: 'Community',
  },
  {
    title: 'Oracle OCI AI Foundations Associate',
    organization: 'Oracle Cloud Infrastructure',
    detail: 'Certified with an 83% score covering AI/ML fundamentals and cloud AI services.',
    tag: 'Certification',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    label: 'Languages',
    items: ['Python', 'C++', 'TypeScript / JavaScript', 'Dart', 'SQL'],
  },
  {
    label: 'Backend & Data',
    items: ['FastAPI', 'Flask', 'Async SQLAlchemy', 'Alembic', 'REST APIs', 'WebSockets', 'PostgreSQL', 'MySQL', 'SQLite'],
  },
  {
    label: 'AI, Scraping & APIs',
    items: ['Groq API', 'OpenAI API', 'LangChain', 'YouTube Data API v3', 'Google ML Kit OCR', 'Telegram Bot API'],
  },
  {
    label: 'Hardware & DevOps',
    items: ['ESP32-C3 (PlatformIO)', 'BLE GATT', 'Docker & Compose', 'GitHub Actions CI/CD', 'Render', 'Vercel', 'Pytest', 'Git'],
  },
];
