import { useState } from 'react'
import { ArrowUpRight, Award, Check, Copy, Download, GraduationCap, Mail, Phone } from 'lucide-react'
import Elias, { type EliasBook } from '@/components/ui/elias-author-hero'
import { NotchedProjectCard } from '@/components/ui/notched-project-card'
import { LogoCloud } from '@/components/ui/logo-cloud-2'
import { ProcessClock } from '@/components/ui/process-clock'
import { CaseStudyModal } from '@/components/CaseStudyModal'
import { AboutMeSection } from '@/components/AboutMeSection'
import { ExperienceSection } from '@/components/ExperienceSection'
import { SkillsToolsSection } from '@/components/SkillsToolsSection'
import { HERO_BOOKS, PROFILE, PROJECTS, type ProjectItem } from '@/data/portfolio'

const CATEGORIES = ['All', 'EdTech', 'Enterprise', 'Product', 'Mobile', 'Civic Tech', 'SportsTech', 'Research'] as const

export function App() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All')
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null)
  const [toast, setToast] = useState<string | null>(null)

  const handleCopy = (text: string, label = 'Copied to clipboard') => {
    navigator.clipboard?.writeText(text)
    setToast(label)
    window.setTimeout(() => setToast(null), 2200)
  }

  const handleSelectHeroBook = (book: EliasBook) => {
    if (book.caseId === 'stepsai') {
      document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' })
      return
    }
    const found = PROJECTS.find(p => p.id === book.caseId)
    if (found) setActiveProject(found)
  }

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter(p => p.cat.includes(selectedCategory))

  const habitiq = PROJECTS.find(p => p.id === 'habitiq')

  return (
    <div className="min-h-screen bg-[#f7f9fc] text-[#111827]">
      {/* ── 1. EDITORIAL HERO (Elias Component) ─────────────────────────── */}
      <Elias
        brand={{ name: 'JASWANTH', href: '#top' }}
        navStatus={{ label: 'STEPSAI', detail: 'HYDERABAD' }}
        navLinks={{
          left: [
            { label: 'Experience', href: '#experience' },
            { label: 'Work', href: '#work', active: true },
          ],
          right: [
            { label: 'About', href: '#about' },
            { label: 'Contact', href: '#contact' },
          ],
        }}
        navCta={{ label: 'Resume', href: PROFILE.resume, external: true }}
        name={{ first: PROFILE.firstName, last: PROFILE.lastName }}
        portrait={{
          src: '/jaswanth-cutout.png',
          alt: `${PROFILE.fullName} — ${PROFILE.role}`,
          width: 1024,
          height: 1024,
        }}
        books={HERO_BOOKS}
        bookCard={{
          href: '#work',
          open: 'Open',
          close: 'Close and show the next case study',
          folio: '01',
        }}
        onSelectBook={handleSelectHeroBook}
      />

      {/* ── 2. INDIVIDUAL ABOUT ME SECTION ──────────────────────────────── */}
      <AboutMeSection />

      {/* ── 3. STICKY EXPERIENCES ──────────────────────────────────────── */}
      <ExperienceSection />

      {/* ── 3. CASE STUDIES & FEATURED PRODUCT ──────────────────────────── */}
      <section id="work" className="border-t border-[#111827]/12 py-20 sm:py-28">
        <div className="ed-container">
          {/* Featured Build — Habitiq */}
          {habitiq && (
            <div className="mb-16 overflow-hidden rounded-2xl border border-[#111827]/15 bg-[#e9eff7]">
              <div className="grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <div className="font-mono-ed inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] text-[#2270c9] uppercase">
                    <span className="h-2 w-2 rounded-full bg-[#2270c9]" />
                    Product Building · Live Experience
                  </div>
                  <h2 className="font-display mt-3 text-3xl font-black tracking-tight text-[#111827] sm:text-4xl">
                    Habitiq — Shared Living Management
                  </h2>
                  <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#111827]/80">
                    Contributed to taking Habitiq from concept to live PWA: problem framing, user flows, feature prioritization, brand direction, and AI-assisted workflows (Claude Code &amp; Gemini) — helping resolve 8 security vulnerabilities before first user sign-in.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    {habitiq.liveUrl && (
                      <a
                        href={habitiq.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#2270c9] px-5 py-2.5 text-xs font-semibold tracking-[0.1em] text-[#f7f9fc] uppercase transition hover:bg-[#111827]"
                      >
                        Try Live App <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => setActiveProject(habitiq)}
                      className="cursor-pointer rounded-full border border-[#111827]/25 bg-[#f7f9fc] px-5 py-2.5 text-xs font-semibold tracking-[0.1em] text-[#111827] uppercase transition hover:border-[#111827] hover:bg-[#111827] hover:text-[#f7f9fc]"
                    >
                      View Case Study
                    </button>
                  </div>
                </div>
                <div className="lg:col-span-5">
                  <div className="aspect-[4/3] overflow-hidden rounded-xl border border-[#111827]/12 bg-[#f7f9fc]">
                    <img
                      src={habitiq.cover}
                      alt={habitiq.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Header & Category Filter */}
          <div className="flex flex-col justify-between gap-6 border-b border-[#111827]/12 pb-8 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono-ed text-[11px] font-medium tracking-[0.22em] text-[#2270c9] uppercase">
                Selected Work
              </p>
              <h2 className="font-display mt-2 text-3xl font-black tracking-tight text-[#111827] sm:text-5xl">
                Case Studies
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-medium tracking-[0.06em] uppercase transition ${
                    selectedCategory === cat
                      ? 'border-[#111827] bg-[#111827] text-[#f7f9fc]'
                      : 'border-[#111827]/15 bg-[#ffffff] text-[#5b6575] hover:border-[#111827]/40 hover:text-[#111827]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Project Grid */}
          <div className="mt-12 grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-8">
            {filteredProjects.map(project => (
              <NotchedProjectCard
                key={project.id}
                href={`#case-${project.id}`}
                onClick={e => {
                  e.preventDefault()
                  setActiveProject(project)
                }}
                title={project.name}
                description={project.brief}
                image={project.cover}
                imageAlt={project.name}
                fallbackEyebrow={project.platform}
                badge={
                  project.confidential
                    ? `NDA · ${project.timeline}`
                    : project.liveUrl
                      ? 'Live PWA · 2026'
                      : project.timeline
                }
                tags={[project.role.split(' · ')[0], ...project.cat]}
                surface="#f7f9fc"
                accent="#2270c9"
                accentForeground="#f7f9fc"
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. TOOLSET (Fanned Cards) ───────────────────────────────────── */}
      <SkillsToolsSection />

      {/* ── 5. OUR PROCESS · HOW I WORK (Clock Showcase) ─────────────────── */}
      <ProcessClock />

      {/* ── 6. CAPABILITIES & CREDENTIALS ───────────────────────────────── */}
      <section id="capabilities" className="overflow-x-clip border-t border-[#111827]/12 py-20 sm:py-28">
        <div className="ed-container space-y-20">
          {/* Capabilities — Skills & Design Process (LogoCloud checkerboard) */}
          <div>
            <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="font-mono-ed text-[11px] font-medium tracking-[0.22em] text-[#2270c9] uppercase">
                  Capabilities
                </p>
                <h2 className="font-display mt-2 text-3xl font-black tracking-tight text-[#111827] sm:text-4xl">
                  Skills &amp; Design Process
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#5b6575]">
                Core product design disciplines applied from early problem framing and research through edge-case specification and developer handoff.
              </p>
            </div>

            <LogoCloud />
          </div>

          {/* Education & Certifications */}
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-[#111827]/12 bg-[#ffffff] p-6 sm:p-8">
              <div className="flex items-center gap-2 font-mono-ed text-[11px] font-medium tracking-[0.18em] text-[#2270c9] uppercase">
                <GraduationCap className="h-4 w-4" /> Education
              </div>
              <p className="mt-3 text-[15px] font-semibold leading-relaxed text-[#111827]">
                {PROFILE.education}
              </p>
            </div>

            <div className="rounded-2xl border border-[#111827]/12 bg-[#ffffff] p-6 sm:p-8">
              <div className="flex items-center gap-2 font-mono-ed text-[11px] font-medium tracking-[0.18em] text-[#2270c9] uppercase">
                <Award className="h-4 w-4" /> Certifications
              </div>
              <div className="mt-4 space-y-4">
                {PROFILE.certifications.map(cert => (
                  <div key={cert.title} className="border-b border-[#111827]/10 pb-3 last:border-b-0 last:pb-0">
                    <div className="text-sm font-semibold text-[#111827]">{cert.title}</div>
                    <div className="font-mono-ed mt-0.5 text-xs text-[#5b6575]">
                      {cert.issuer} · {cert.year}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. CONTACT & FOOTER ─────────────────────────────────────────── */}
      <footer id="contact" className="border-t border-[#111827]/12 bg-[#e9eff7] py-20">
        <div className="ed-container">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono-ed text-[11px] font-medium tracking-[0.22em] text-[#2270c9] uppercase">
                Get in Touch
              </p>
              <h2 className="font-display mt-3 text-3xl font-black tracking-tight text-[#111827] sm:text-5xl">
                Let’s build something that matters.
              </h2>
              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#5b6575]">
                Open to thoughtful product design conversations, NDA work walkthroughs, and full-time opportunities.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#111827] px-6 py-3 text-xs font-semibold tracking-[0.1em] text-[#f7f9fc] uppercase transition hover:bg-[#2270c9]"
                >
                  <Mail className="h-3.5 w-3.5" /> Email Me
                </a>
                <a
                  href={PROFILE.resume}
                  download
                  className="inline-flex items-center gap-2 rounded-full border border-[#111827]/25 bg-[#f7f9fc] px-6 py-3 text-xs font-semibold tracking-[0.1em] text-[#111827] uppercase transition hover:border-[#111827]"
                >
                  <Download className="h-3.5 w-3.5" /> Download Resume
                </a>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:col-span-5">
              <button
                type="button"
                onClick={() => handleCopy(PROFILE.email, 'Email copied to clipboard')}
                className="flex cursor-pointer items-center justify-between rounded-xl border border-[#111827]/12 bg-[#f7f9fc] p-4 text-left transition hover:border-[#111827]/40"
              >
                <div className="min-w-0">
                  <div className="font-mono-ed text-[10px] tracking-[0.16em] text-[#5b6575] uppercase">Email</div>
                  <div className="mt-1 break-all text-[13px] font-semibold text-[#111827]">{PROFILE.email}</div>
                </div>
                <Copy className="ml-3 h-4 w-4 shrink-0 text-[#2270c9]" />
              </button>

              <button
                type="button"
                onClick={() => handleCopy(PROFILE.phone, 'Phone number copied')}
                className="flex cursor-pointer items-center justify-between rounded-xl border border-[#111827]/12 bg-[#f7f9fc] p-4 text-left transition hover:border-[#111827]/40"
              >
                <div>
                  <div className="font-mono-ed text-[10px] tracking-[0.16em] text-[#5b6575] uppercase">Phone</div>
                  <div className="mt-1 text-sm font-semibold text-[#111827]">{PROFILE.phone}</div>
                </div>
                <Phone className="ml-3 h-4 w-4 shrink-0 text-[#2270c9]" />
              </button>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-[#111827]/12 bg-[#f7f9fc] p-4 transition hover:border-[#111827]/40"
              >
                <div>
                  <div className="font-mono-ed text-[10px] tracking-[0.16em] text-[#5b6575] uppercase">LinkedIn</div>
                  <div className="mt-1 text-sm font-semibold text-[#111827]">Venkata Sai Jaswanth</div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#2270c9]" />
              </a>

              <a
                href={PROFILE.behance}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-[#111827]/12 bg-[#f7f9fc] p-4 transition hover:border-[#111827]/40"
              >
                <div>
                  <div className="font-mono-ed text-[10px] tracking-[0.16em] text-[#5b6575] uppercase">Behance</div>
                  <div className="mt-1 text-sm font-semibold text-[#111827]">behance.net/jaswanthevs</div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#2270c9]" />
              </a>
            </div>
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-[#111827]/12 pt-6">
            <span className="font-mono-ed text-xs text-[#5b6575]">
              © {new Date().getFullYear()} {PROFILE.fullName} · {PROFILE.location}
            </span>
            <a
              href="#top"
              className="font-mono-ed text-xs font-medium tracking-[0.14em] text-[#111827] uppercase hover:text-[#2270c9]"
            >
              Back to top ↑
            </a>
          </div>
        </div>
      </footer>

      {/* Case Study Modal */}
      <CaseStudyModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onCopy={handleCopy}
      />

      {/* Toast */}
      {toast && (
        <div className="fixed right-5 bottom-5 z-[70] inline-flex items-center gap-2 rounded-full bg-[#111827] px-4 py-2.5 text-xs font-medium text-[#f7f9fc] shadow-xl">
          <Check className="h-3.5 w-3.5 text-[#2270c9]" />
          {toast}
        </div>
      )}
    </div>
  )
}

export default App
