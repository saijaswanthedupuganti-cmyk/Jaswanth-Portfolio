import { ArrowUpRight, Mail } from 'lucide-react'
import { HERO_SOCIALS, PROFILE } from '@/data/portfolio'

const DESIGN_ROLES = ['Product Designer', 'AI & Enterprise SaaS', 'Design Systems']

export function AboutMeSection() {
  return (
    <section
      id="about"
      className="border-t border-[#111827]/12 bg-[#e9eff7] py-20 sm:py-24 lg:py-28"
    >
      <div className="ed-container">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column — Editorial Story & Connect Links */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 font-mono-ed text-[11px] font-medium tracking-[0.22em] text-[#2270c9] uppercase">
              <span className="h-1.5 w-1.5 rounded-[1px] bg-[#2270c9]" />
              <span>About Me</span>
              <span className="h-1.5 w-1.5 rounded-[1px] bg-[#2270c9]" />
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono-ed text-[11px] font-semibold tracking-[0.14em] text-[#111827] uppercase">
              {DESIGN_ROLES.map((role, index) => (
                <span key={role} className="inline-flex items-center gap-3">
                  {index > 0 && <span aria-hidden className="text-[#2270c9]">/</span>}
                  <span>{role}</span>
                </span>
              ))}
            </div>

            <h2 className="font-display mt-3 text-3xl font-black leading-[1.08] tracking-tight text-[#111827] sm:text-5xl">
              Structure before style.
              <br />
              UX that ships.
            </h2>

            <div className="mt-5 h-[2px] w-14 bg-[#2270c9]" />

            <p className="mt-6 max-w-2xl text-[15px] leading-[1.7] text-[#111827] sm:text-base">
              I’m <strong>{PROFILE.fullName}</strong> — a {PROFILE.role} based in{' '}
              {PROFILE.location}, currently designing AI-agent setup and multichannel
              workflows at <strong>{PROFILE.company}</strong>.
            </p>
            <p className="mt-3.5 max-w-2xl text-[15px] leading-[1.7] text-[#5b6575]">
              {PROFILE.bio} Previously at MyClassboard (mcbApp.com), I redesigned
              60+ Canteen Management screens and scaled across 90+ enterprise EdTech
              screens while mapping edge cases early so products ship without
              handoff surprises.
            </p>

            {/* Social & Resume Actions moved cleanly out of the Hero */}
            <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-[#111827]/12 pt-6">
              <div className="flex flex-wrap items-center gap-4 text-sm font-semibold text-[#111827]">
                {HERO_SOCIALS.map((social, idx) => (
                  <span key={social.label} className="inline-flex items-center gap-4">
                    {idx > 0 && <span className="text-[#111827]/25">/</span>}
                    <a
                      href={social.href}
                      target={social.href.startsWith('http') ? '_blank' : undefined}
                      rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="inline-flex items-center gap-1 transition-colors hover:text-[#2270c9]"
                    >
                      {social.label}
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#2270c9]" />
                    </a>
                  </span>
                ))}
              </div>

              <a
                href={`mailto:${PROFILE.email}`}
                className="ml-auto inline-flex items-center gap-2 rounded-full bg-[#111827] px-5 py-2.5 text-xs font-semibold tracking-[0.1em] text-[#f7f9fc] uppercase transition hover:bg-[#2270c9]"
              >
                <Mail className="h-3.5 w-3.5" /> Get in Touch
              </a>
            </div>
          </div>

          {/* Right Column — Design Principle Note & Current Focus Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl border border-[#111827]/12 bg-[#ffffff] p-7 shadow-[0_14px_38px_rgba(17,24,39,0.06)] sm:p-8">
              <div className="flex items-center justify-between gap-4 border-b border-[#111827]/10 pb-4">
                <span className="font-mono-ed text-[11px] font-semibold tracking-[0.18em] text-[#2270c9] uppercase">
                  Design Philosophy
                </span>
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-[#2270c9]/50 font-mono-ed text-[8px] font-bold tracking-[0.12em] text-[#18559c] uppercase">
                  Shipped
                </span>
              </div>

              <blockquote className="font-serif-editorial mt-5 text-xl leading-[1.45] italic text-[#111827] sm:text-[22px]">
                “The best UX removes confusion quietly — structure information
                around how users think, not how tables are stored.”
              </blockquote>

              <div className="mt-6 space-y-3 border-t border-[#111827]/10 pt-5 text-sm">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-mono-ed text-[10px] tracking-[0.14em] text-[#5b6575] uppercase">
                    Current Role
                  </span>
                  <span className="font-semibold text-[#111827]">
                    UX/UI Designer · StepsAI
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-mono-ed text-[10px] tracking-[0.14em] text-[#5b6575] uppercase">
                    Core Strengths
                  </span>
                  <span className="text-right font-semibold text-[#111827]">
                    IA, Flows &amp; Edge Cases
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-mono-ed text-[10px] tracking-[0.14em] text-[#5b6575] uppercase">
                    Live Build
                  </span>
                  <span className="font-semibold text-[#111827]">
                    Habitiq PWA (2026)
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
