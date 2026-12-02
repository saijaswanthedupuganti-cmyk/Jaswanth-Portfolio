import type { EliasBook, EliasLetter, EliasSocialLink } from '@/components/ui/elias-author-hero'

export interface ExperienceItem {
  id: string
  company: string
  subtitle?: string
  role: string
  period: string
  location: string
  current?: boolean
  summary: string
  bullets: string[]
  tags: string[]
}

export interface ProjectScreen {
  label: string
  src: string
  type: 'desktop' | 'mobile'
}

export interface ProjectItem {
  id: string
  type: 'office' | 'personal' | 'assignment'
  confidential?: boolean
  domain: string
  name: string
  brief: string
  cat: string[]
  role: string
  timeline: string
  platform: string
  tools: string
  status: 'published' | 'progress'
  accent: string
  cover: string
  liveUrl?: string
  pdfPath?: string
  figmaLink?: string
  embedUrl?: string
  problem: string
  solution: string
  highlights: string[]
  screens: ProjectScreen[]
}

export const PROFILE = {
  firstName: 'Jaswanth',
  lastName: 'Edupuganti',
  fullName: 'Venkata Sai Jaswanth Edupuganti',
  role: 'Product & UX/UI Designer',
  company: 'StepsAI',
  location: 'Hyderabad, Telangana, India',
  email: 'saijaswanthedupuganti@gmail.com',
  phone: '+91 94910 82728',
  linkedin: 'https://www.linkedin.com/in/venkata-sai-jaswanth-e',
  behance: 'https://www.behance.net/jaswanthevs',
  resume: '/SAI_JASWANTH_RESUMLOW.pdf',
  education: 'B.Tech, Information Technology · Vishnu Institute of Technology (Autonomous), 2017–2023',
  bio: 'Designing AI agent workflows at StepsAI and enterprise EdTech systems with clear structure and mapped edge cases.',
  stats: [
    { value: '90+', label: 'Enterprise Screens' },
    { value: '40%', label: 'Faster Role Clarity' },
    { value: '3→1', label: 'QA Cycles Reduced' },
    { value: '1', label: 'Live PWA Shipped' },
  ],
  howIWork: [
    { step: '01', title: 'Listen & understand', detail: 'Uncover the people, constraints, and real operational context behind a brief.' },
    { step: '02', title: 'Identify friction', detail: 'Pinpoint where multi-role journeys stall, split, or create cognitive drag.' },
    { step: '03', title: 'Map the journey', detail: 'Structure flows around user mental models rather than internal database tables.' },
    { step: '04', title: 'Simplify workflow', detail: 'Trim redundant steps and surface progressive disclosure where depth is needed.' },
    { step: '05', title: 'Challenge edge cases', detail: 'Specify empty states, payment failures, swaps, and permission gaps before handoff.' },
    { step: '06', title: 'Prototype & refine', detail: 'Validate with interactive prototypes, engineering feedback, and live iteration.' },
  ],
  skills: [
    'Product Design',
    'UX/UI Design',
    'User Empathy',
    'User Journeys',
    'Onboarding Flows',
    'Information Architecture',
    'Interaction Design',
    'UX Research',
    'Wireframing',
    'Prototyping',
    'SaaS Dashboards',
    'Responsive Web Design',
    'Design Systems',
    'Workflow Design',
    'Edge-Case Mapping',
    'Developer Handoff',
  ],
  tools: ['Figma', 'Photoshop', 'Cursor', 'Claude Code', 'Gemini', 'FigJam', 'Framer', 'Adobe XD', 'Token Studio', 'Figma Variables'],
  certifications: [
    { title: 'Google UX Design Professional Certificate', issuer: 'Google · Coursera', year: '2025' },
    { title: 'UI/UX Design Training', issuer: 'Internshala', year: '2025' },
  ],
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'stepsai',
    company: 'StepsAI',
    subtitle: 'AI-Agent Platform',
    role: 'UX/UI Designer',
    period: 'July 2026 – Present',
    location: 'Hyderabad, India',
    current: true,
    summary:
      'Shaping the end-to-end product and marketing experience for an AI-agent platform — from guided onboarding to multichannel deployment.',
    bullets: [
      'Shape guided agent setup flows covering account entry, agent creation, deployment choice, website content ingestion, brand & persona configuration, knowledge-base uploads, and app integrations.',
      'Design product flows for agent management and multichannel deployment across website, WhatsApp, Instagram, and Messenger touchpoints.',
      'Align responsive marketing pages, product onboarding, and dashboard journeys under a unified StepsAI visual and interaction system.',
    ],
    tags: ['AI Agents', 'Onboarding', 'Multichannel SaaS', 'Design Alignment'],
  },
  {
    id: 'myclassboard',
    company: 'MyClassboard',
    subtitle: 'mcbApp.com · Enterprise EdTech',
    role: 'UX/UI Designer',
    period: 'January 2026 – July 2026',
    location: 'Hyderabad, India',
    summary:
      'Designed 90+ enterprise EdTech screens across three user roles, cutting ambiguity at handoff and restructuring complex multi-role workflows.',
    bullets: [
      'Redesigned the Canteen Management System (60+ screens) for parents, school administrators, and canteen operators.',
      'Reworked information architecture and role-specific navigation, contributing to a reported 40% reduction in time to role clarity.',
      'Reduced developer handoff QA cycles from three to one by clarifying workflows and resolving cross-role navigation issues.',
      'Mapped critical edge cases before handoff: add-on swaps, wallet vs. online payments, empty calendar states, replace-vs-delete actions, and low-balance alerts.',
      'Simplified financial reporting for non-technical school accountants via clearer hierarchy, contextual filters, and a Daily Money Tracking view.',
    ],
    tags: ['Enterprise SaaS', 'EdTech', 'Role-Based IA', 'Edge-Case Mapping'],
  },
]

export const HERO_BOOKS: EliasBook[] = [
  {
    label: 'Current Role',
    title: 'StepsAI — Agent Platform',
    coverLines: ['Steps', 'AI', 'Flows'],
    topics: ['AI SaaS', 'Onboarding'],
    art: 'sunrise',
    colors: { cover: '#162742', type: '#f7f9fc', spine: '#2270c9' },
    chapter: '01 · StepsAI',
    chapterTitle: 'Guided Agent Setup',
    text: 'Guided onboarding for AI agents across web ingestion, persona configuration, knowledge uploads, and multichannel deployment.',
    caseId: 'stepsai',
  },
  {
    label: 'Enterprise SaaS',
    title: 'MyClassboard Canteen',
    coverLines: ['Canteen', 'SaaS', 'System'],
    topics: ['EdTech', '60+ Screens'],
    art: 'days',
    colors: { cover: '#1d3c6e', type: '#f7f9fc', spine: '#2270c9' },
    chapter: '02 · MyClassboard',
    chapterTitle: '40% Role Clarity',
    text: 'Separated parent, admin, and operator journeys across 60+ screens — cutting QA handoff cycles from three down to one.',
    caseId: 'canteen',
  },
  {
    label: 'Live Product',
    title: 'Habitiq — Shared Living',
    coverLines: ['Habitiq', 'Live', 'PWA'],
    topics: ['Product', 'AI-Built'],
    art: 'lamp',
    colors: { cover: '#1b2b3a', type: '#f7f9fc', spine: '#2270c9' },
    chapter: '03 · Product Build',
    chapterTitle: 'Concept to Live',
    text: 'Shared-living PWA taken from concept to live launch with smart duty rotation, split bills, and 8 pre-launch security fixes.',
    caseId: 'habitiq',
  },
  {
    label: 'Civic UX',
    title: 'Railways PNR-Bridge',
    coverLines: ['PNR', 'Bridge', 'Rail'],
    topics: ['Mobile', 'Transit UX'],
    art: 'path',
    colors: { cover: '#1e293b', type: '#f7f9fc', spine: '#2270c9' },
    chapter: '04 · Civic Tech',
    chapterTitle: '250m Geofence Fix',
    text: 'Solving the transfer booking gap on Indian Railways UTS by validating an arriving PNR within a 60-minute station window.',
    caseId: 'railways',
  },
]

export const HERO_LETTER: EliasLetter = {
  eyebrow: 'How I Work',
  greeting: 'Design notes,',
  stamp: 'Shipped',
  postmark: 'HYD',
  seal: 'JE',
  sealing: 'Next sprint',
  counter: 'Note',
  messages: [
    'Start by listening to the problem and understanding the people behind it before drawing a single rectangle.',
    'The best UX removes confusion quietly — structure information around how users think, not how tables are stored.',
    'Edge cases decide product quality. Map empty states, failed payments, and role handoffs before engineering asks.',
    'Systems before screens. Tokens before components. Ship, learn from real users, and refine with intent.',
  ],
}

export const HERO_SOCIALS: EliasSocialLink[] = [
  { label: 'LinkedIn', href: PROFILE.linkedin },
  { label: 'Behance', href: PROFILE.behance },
  { label: 'Email', href: `mailto:${PROFILE.email}` },
]

export const PROJECTS: ProjectItem[] = [
  {
    id: 'canteen',
    type: 'office',
    confidential: true,
    domain: 'Enterprise SaaS · EdTech · K-12',
    name: 'Canteen Management System',
    brief:
      'Redesigned 60+ screens for parents, school admins, and canteen operators — cutting time to role clarity by a reported 40% and reducing QA cycles from 3 to 1.',
    cat: ['EdTech', 'Enterprise'],
    role: 'UX/UI Designer · MyClassboard',
    timeline: 'Jan 2026 – Jul 2026',
    platform: 'Web SaaS Dashboard',
    tools: 'Figma · FigJam · Token Studio',
    status: 'published',
    accent: '#2270c9',
    cover: '/covers/canteen.jpg',
    problem:
      'The legacy canteen platform served parents, school administrators, and canteen operators inside one tangled interface. Non-technical school accountants struggled with financial reports, while payment logic blurred wallet balances and online checkout.',
    solution:
      'Separated the platform into three purpose-built role modules across 60+ screens. Rebuilt financial reporting into a Daily Money Tracking dashboard with clear hierarchy, contextual filters, and mapped edge cases prior to developer handoff.',
    highlights: [
      'Designed 60+ screens across Parent, Organization Admin, and Canteen Operator modules',
      'Reworked information architecture and role-specific navigation — 40% reported reduction in time to role clarity',
      'Reduced developer handoff QA cycles from 3 to 1 by resolving cross-role navigation gaps early',
      'Mapped edge cases before handoff: add-on swaps, wallet vs. online payments, empty calendar states, replace-vs-delete, low-balance alerts',
      'Redesigned financial reporting into a Daily Money Tracking view for non-technical school accountants',
    ],
    screens: [
      { label: 'Role Selection & Dashboard', src: '', type: 'desktop' },
      { label: 'Menu Planning (Admin)', src: '', type: 'desktop' },
      { label: 'Wallet & Payment Flow', src: '', type: 'desktop' },
      { label: 'Daily Money Tracking', src: '', type: 'desktop' },
    ],
  },
  {
    id: 'student',
    type: 'office',
    confidential: true,
    domain: 'Mobile · EdTech · K-12',
    name: 'Student Mobile App & Admissions Portal',
    brief:
      'Student-facing mobile app for homework, assessments, analytics, and attendance paired with modular institutional admissions landing pages.',
    cat: ['EdTech', 'Mobile'],
    role: 'UX/UI Designer · MyClassboard',
    timeline: 'Jan 2026 – Jul 2026',
    platform: 'Mobile App + Web Landing Pages',
    tools: 'Figma · FigJam',
    status: 'published',
    accent: '#1d3c6e',
    cover: '/covers/student.jpg',
    problem:
      'Students and parents faced a feature-heavy academic interface where every module competed equally for attention, while partner schools lacked consistent admissions landing templates.',
    solution:
      'Regrouped features by daily usage frequency using progressive disclosure to cut cognitive load, and created flexible admissions templates adaptable to partner school branding.',
    highlights: [
      'Designed core student flows: homework, assessments, study center, performance analytics, and attendance',
      'Applied cognitive-load grouping by frequency of use with progressive disclosure for secondary actions',
      'Built flexible institutional admissions templates adaptable across partner school brand guidelines',
    ],
    screens: [
      { label: 'Student Dashboard', src: '', type: 'mobile' },
      { label: 'Homework & Assessments', src: '', type: 'mobile' },
      { label: 'Admissions Landing Template', src: '', type: 'desktop' },
    ],
  },
  {
    id: 'habitiq',
    type: 'personal',
    domain: 'Product Building · PWA · Shared Living',
    name: 'Habitiq — Shared Living Management App',
    brief:
      'Shared-living product taken from concept to live launch — smart duty rotation, split bills, design-system decisions, and AI-assisted build workflows.',
    cat: ['Product', 'Mobile'],
    role: 'Product Design Contributor',
    timeline: '2026',
    platform: 'Progressive Web App (Next.js + Firebase)',
    tools: 'Figma · Claude Code · Gemini · Next.js · Firestore',
    status: 'published',
    accent: '#2270c9',
    cover: '/covers/habitiq.svg',
    liveUrl: 'https://garbage-liart.vercel.app',
    problem:
      'Shared flats run on scattered group chats — chores get forgotten, recurring expenses cause friction, and no lightweight product handles fair rotation without manual nagging.',
    solution:
      'Contributed to problem framing, user flows, feature prioritization, brand direction, and design-system decisions. Explored AI-assisted building with Claude Code and Gemini, addressing 8 security vulnerabilities before the first real user signed in.',
    highlights: [
      'Guided Habitiq from initial problem framing and user flows to a live production PWA',
      'Deterministic duty rotation engine with skip-away handling, swap requests, and projected turns',
      'Multi-currency recurring bills, ad-hoc expense splitting, and one-tap Settle Up balances',
      'Collaborated across AI-assisted workflows (Claude Code & Gemini) and resolved 8 pre-launch security vulnerabilities',
    ],
    screens: [
      { label: 'Live PWA — Try in Browser', src: '', type: 'mobile' },
    ],
  },
  {
    id: 'railways',
    type: 'personal',
    domain: 'Mobile · Civic Technology · Concept',
    name: 'Indian Railways PNR-Bridge',
    brief:
      'UX concept resolving the 250m geofencing block that stops transfer passengers from booking unreserved tickets while aboard an arriving train.',
    cat: ['Civic Tech', 'Mobile'],
    role: 'Solo UX Designer',
    timeline: 'Self-Initiated Concept',
    platform: 'Android-first Mobile App',
    tools: 'Figma · FigJam · Token Studio',
    status: 'published',
    accent: '#2270c9',
    cover: '/covers/railways.svg',
    pdfPath: '/casestudy/Railone_Case Study.pdf',
    problem:
      'At tight platform transfers, the UTS app 250m station geofence prevents passengers still arriving on a long-distance train from booking their next unreserved leg — blocking the exact users who need paperless ticketing.',
    solution:
      'Designed a 3-layer PNR-Bridge verification flow: passengers enter their arriving PNR, the system confirms arrival within a 60-minute window and account name match, and temporarily unlocks destination booking.',
    highlights: [
      'Identified the exact 250m geofence logic gap affecting transfer passengers at junctions',
      '3-layer validation: account name match → active leg detection → 60-minute station unlock window',
      'High-contrast Android UI designed for 2G/3G reliability in low-connectivity transit zones',
      'Documented edge cases: expired window, wrong leg, connectivity drop, and fraud-prevention audit trail',
    ],
    screens: [
      { label: 'Book Now & PNR Entry', src: '/IRTC/Book Now_IRTC.png', type: 'mobile' },
      { label: 'Select Destination', src: '/IRTC/Select Destination__IRTC.png', type: 'mobile' },
      { label: 'PNR Verified State', src: '/IRTC/VERIFIED_IRTC.png', type: 'mobile' },
      { label: 'Transfer Window Expired', src: '/IRTC/Transfer window expired_IRTC.png', type: 'mobile' },
      { label: 'Unreserved E-Ticket', src: '/IRTC/Unreserved E-Ticket_IRTC.png', type: 'mobile' },
    ],
  },
  {
    id: 'comingle',
    type: 'personal',
    domain: 'Mobile · Community · UX Research',
    name: 'Comingle — Skill-Sharing App',
    brief:
      'Community platform connecting nearby learners through structured skill exchange, backed by user interviews and A/B tested onboarding.',
    cat: ['Mobile', 'Research'],
    role: 'Solo UX Designer',
    timeline: 'Case Study',
    platform: 'Mobile App',
    tools: 'Figma · FigJam',
    status: 'published',
    accent: '#1d3c6e',
    cover: '/covers/comingle.jpg',
    pdfPath: '/casestudy/commingle_case_study.pdf',
    embedUrl:
      'https://embed.figma.com/proto/UeGxqRRU1JXg5owKdaC7BZ/Commingle?node-id=146-7012&viewport=-1553%2C236%2C0.21&scaling=scale-down&content-scaling=fixed&starting-point-node-id=366%3A4282&show-proto-sidebar=1&page-id=0%3A1&embed-host=share',
    problem:
      'Existing skill-sharing platforms felt either overly transactional or unfocused, giving people no structured way to discover nearby peers and exchange skills around real goals.',
    solution:
      'Conducted 8 user interviews, competitive benchmarking across 3 platforms, and A/B testing of 2 onboarding flows with 10 users to anchor a 4-tab IA around Skill Hub.',
    highlights: [
      '8 user interviews and competitive analysis across 3 peer platforms',
      '4-tab information architecture anchored around Skill Hub discovery and offers',
      'A/B tested 2 onboarding variants with 10 participants and refined the winning flow',
      'Interactive Figma prototype with end-to-end messaging and skill offer creation',
    ],
    screens: [
      { label: 'Onboarding Flow', src: '/commingles_screens/icon.png', type: 'mobile' },
      { label: 'Home Feed', src: '/commingles_screens/home_commit.png', type: 'mobile' },
      { label: 'Skill Hub', src: '/commingles_screens/skil-hub.png', type: 'mobile' },
      { label: 'Explore Peers', src: '/commingles_screens/explorer_clone.png', type: 'mobile' },
      { label: 'Skill Offer Form', src: '/commingles_screens/skill offer -form.png', type: 'mobile' },
      { label: 'Direct Messages', src: '/commingles_screens/meessgale_clone.png', type: 'mobile' },
    ],
  },
  {
    id: 'stupa-sports-analytics',
    type: 'assignment',
    domain: 'SportsTech · Tournament Operations',
    name: 'Stupa Sports Analytics — Tournament Operations',
    brief:
      'Single-surface operational scheduling workflow helping competition managers handle live fixtures, tables, and umpire conflicts under pressure.',
    cat: ['SportsTech', 'Enterprise'],
    role: 'UX Researcher & Product Designer',
    timeline: 'Design Assignment · 2026',
    platform: 'Web Dashboard',
    tools: 'Figma · UX Research · System Design',
    status: 'published',
    accent: '#2270c9',
    cover: '/covers/stupa.svg',
    figmaLink: 'https://www.figma.com/design/w6zRXfQxjXumI0mP53l3H6/sport?node-id=11-2664&t=UCPktthnsw3Xy6Z8-1',
    embedUrl:
      'https://embed.figma.com/proto/w6zRXfQxjXumI0mP53l3H6/sport?node-id=7-860&page-id=0%3A1&scaling=contain&content-scaling=fixed&embed-host=share',
    problem:
      'Competition managers coordinate overlapping fixtures, tables, and umpire assignments during live tournaments where sudden delays trigger cascading scheduling chaos.',
    solution:
      'Designed a single-surface scheduling cockpit prioritizing rapid conflict detection, explainable unscheduled states, and instant re-allocation.',
    highlights: [
      'Single-surface scheduling workflow reducing cross-tab operational overload',
      'Pre-confirmation conflict checks for table, player, and umpire overlaps',
      'Transparent failure reasons explaining why an auto-scheduled fixture could not lock',
    ],
    screens: [],
  },
]
