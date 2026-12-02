import Timeline, { type JourneyItem } from '@/components/ui/timeline'

const CAREER_TIMELINE: JourneyItem[] = [
  {
    id: '2025-ux-foundations',
    year: '2025',
    period: 'Certifications & Concepts',
    company: 'Google UX & Internshala',
    role: 'UX Research & Product Case Studies',
    content:
      'Completed Google UX Design & Internshala UI/UX training; researched and prototyped Comingle and Indian Railways PNR-Bridge.',
    position: 'bottom',
    logos: [
      { name: 'Google', mark: 'google' },
      { name: 'Internshala', mark: 'internshala' },
    ],
  },
  {
    id: '2026-myclassboard-ia',
    year: '2026',
    period: 'Jan – Jul 2026',
    company: 'MyClassboard (mcbApp.com)',
    role: 'UX/UI Designer · Enterprise EdTech',
    content:
      'Redesigned the Canteen Management System (60+ screens for parents, school admins, and operators), cutting time to role clarity by 40%.',
    position: 'top',
    logos: [{ name: 'MyClassboard', mark: 'mcb', imageSrc: '/logos/mcb-logo.png' }],
  },
  {
    id: '2026-myclassboard-scale',
    year: '2026',
    period: 'Spring – Jul 2026',
    company: 'MyClassboard · Scale & Handoff',
    role: '90+ Screens · QA Cycles 3 → 1',
    content:
      'Designed 90+ screens across Student App & Admissions; mapped edge cases early and simplified financial reporting for accountants.',
    position: 'bottom',
    logos: [{ name: 'MyClassboard', mark: 'mcb', imageSrc: '/logos/mcb-logo.png' }],
  },
  {
    id: '2026-habitiq',
    year: '2026',
    period: 'Mid 2026',
    company: 'Habitiq',
    role: 'Product Design Contributor · Live PWA',
    content:
      'Helped take a shared-living product from concept to live launch using Claude Code & Gemini, resolving 8 security issues pre-launch.',
    position: 'top',
    logos: [{ name: 'Habitiq', mark: 'habitiq', imageSrc: '/logos/habitiq-logo.png' }],
  },
  {
    id: '2026-stepsai',
    year: '2026',
    period: 'Jul 2026 – Present',
    company: 'StepsAI',
    role: 'UX/UI Designer · AI-Agent Platform',
    content:
      'Designing guided AI-agent setup, website ingestion, knowledge-base uploads, and multichannel flows across Web, WhatsApp, Instagram, and Messenger.',
    position: 'bottom',
    logos: [{ name: 'StepsAI', mark: 'stepsai', imageSrc: '/logos/stepsai-logo.png' }],
  },
]

export function ExperienceSection() {
  return (
    <Timeline
      eyebrow="Experience & Career Timeline"
      title="Company Journey & Impact"
      periodLabel="2025 — Present"
      textColor="#111827"
      mutedTextColor="#5b6575"
      activeColor="#2270c9"
      backgroundColor="#f7f9fc"
      items={CAREER_TIMELINE}
      duration={0.9}
    />
  )
}
