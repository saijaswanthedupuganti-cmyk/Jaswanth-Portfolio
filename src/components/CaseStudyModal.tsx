import { useEffect, useState } from 'react'
import { ArrowUpRight, ChevronLeft, ChevronRight, Copy, ExternalLink, FileText, Lock, X } from 'lucide-react'
import type { ProjectItem, ProjectScreen } from '@/data/portfolio'
import { PROFILE } from '@/data/portfolio'

interface CaseStudyModalProps {
  project: ProjectItem | null
  onClose: () => void
  onCopy: (text: string, label?: string) => void
}

export function CaseStudyModal({ project, onClose, onCopy }: CaseStudyModalProps) {
  const [lbIndex, setLbIndex] = useState<number | null>(null)
  const [showPdf, setShowPdf] = useState(false)

  useEffect(() => {
    setLbIndex(null)
    setShowPdf(false)
  }, [project?.id])

  useEffect(() => {
    if (!project) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lbIndex !== null) setLbIndex(null)
        else if (showPdf) setShowPdf(false)
        else onClose()
      }
      if (lbIndex !== null && project) {
        const imgs = project.screens.filter(s => Boolean(s.src))
        if (e.key === 'ArrowRight' && imgs.length > 1) {
          setLbIndex((lbIndex + 1) % imgs.length)
        } else if (e.key === 'ArrowLeft' && imgs.length > 1) {
          setLbIndex((lbIndex - 1 + imgs.length) % imgs.length)
        }
      }
    }

    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKey)
    }
  }, [project, lbIndex, showPdf, onClose])

  if (!project) return null

  const imageScreens: ProjectScreen[] = project.screens.filter(s => Boolean(s.src))

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[#111827]/70 p-4 backdrop-blur-xs sm:p-6 md:p-10"
      onClick={e => {
        if (e.target === e.currentTarget) onClose()
      }}
      role="dialog"
      aria-modal="true"
      aria-label={project.name}
    >
      <div className="relative my-auto w-full max-w-4xl overflow-hidden rounded-2xl border border-[#111827]/15 bg-[#f7f9fc] text-[#111827] shadow-2xl">
        {/* Top bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[#111827]/12 bg-[#f7f9fc]/95 px-6 py-4 backdrop-blur-sm">
          <div className="font-mono-ed text-[11px] font-medium tracking-[0.18em] text-[#5b6575] uppercase">
            {project.domain}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#111827]/20 text-[#111827] transition hover:bg-[#111827] hover:text-[#f7f9fc]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Cover */}
        {project.cover ? (
          <div className="relative aspect-[16/7] w-full overflow-hidden border-b border-[#111827]/12 bg-[#e9eff7]">
            <img
              src={project.cover}
              alt={project.name}
              className="h-full w-full object-cover"
            />
          </div>
        ) : (
          <div className="border-b border-[#111827]/12 bg-[#e9eff7] px-6 py-10 sm:px-8">
            <span className="font-mono-ed inline-block rounded-full border border-[#111827]/15 bg-[#f7f9fc] px-3 py-1 text-[11px] uppercase tracking-[0.15em] text-[#5b6575]">
              {project.platform}
            </span>
          </div>
        )}

        {/* Body */}
        <div className="space-y-8 p-6 sm:p-8 md:p-10">
          <div>
            <h2 className="font-display text-2xl font-black tracking-tight text-[#111827] sm:text-3xl">
              {project.name}
            </h2>
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[#5b6575]">
              {project.brief}
            </p>

            {/* Primary Actions */}
            <div className="mt-6 flex flex-wrap gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#2270c9] px-5 py-2.5 text-xs font-semibold tracking-[0.1em] text-[#f7f9fc] uppercase transition hover:bg-[#111827]"
                >
                  Try Live App <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              {!project.confidential && project.pdfPath && (
                <>
                  <button
                    type="button"
                    onClick={() => setShowPdf(prev => !prev)}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#111827] px-5 py-2.5 text-xs font-semibold tracking-[0.1em] text-[#f7f9fc] uppercase transition hover:bg-[#2270c9]"
                  >
                    <FileText className="h-3.5 w-3.5" />
                    {showPdf ? 'Hide Case Study PDF' : 'Read Case Study PDF'}
                  </button>
                  <a
                    href={project.pdfPath}
                    download
                    className="inline-flex items-center gap-2 rounded-full border border-[#111827]/25 px-5 py-2.5 text-xs font-semibold tracking-[0.1em] text-[#111827] uppercase transition hover:border-[#111827] hover:bg-[#e9eff7]"
                  >
                    Download PDF <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </>
              )}
              {!project.confidential && project.figmaLink && (
                <a
                  href={project.figmaLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#111827]/25 px-5 py-2.5 text-xs font-semibold tracking-[0.1em] text-[#111827] uppercase transition hover:border-[#111827] hover:bg-[#e9eff7]"
                >
                  Open Figma <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              {project.confidential && (
                <button
                  type="button"
                  onClick={() => onCopy(PROFILE.email, 'Email copied for sample walkthrough request')}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#111827] px-5 py-2.5 text-xs font-semibold tracking-[0.1em] text-[#f7f9fc] uppercase transition hover:bg-[#2270c9]"
                >
                  <Copy className="h-3.5 w-3.5" />
                  Request Live Walkthrough
                </button>
              )}
            </div>
          </div>

          {/* Inline PDF viewer */}
          {showPdf && project.pdfPath && (
            <div className="overflow-hidden rounded-xl border border-[#111827]/15 bg-[#ffffff]">
              <div className="flex items-center justify-between border-b border-[#111827]/10 px-4 py-2.5">
                <span className="font-mono-ed text-[11px] uppercase tracking-[0.15em] text-[#5b6575]">
                  Case Study Document
                </span>
                <a
                  href={project.pdfPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono-ed inline-flex items-center gap-1 text-[11px] font-medium text-[#2270c9] hover:underline"
                >
                  Open in New Tab <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
              <iframe
                src={project.pdfPath}
                title={`${project.name} PDF`}
                className="h-[520px] w-full border-0"
              />
            </div>
          )}

          {/* Meta grid */}
          <div className="grid grid-cols-2 gap-4 border-y border-[#111827]/12 py-5 sm:grid-cols-4">
            <div>
              <div className="font-mono-ed text-[10px] tracking-[0.18em] text-[#5b6575] uppercase">Role</div>
              <div className="mt-1 text-sm font-medium text-[#111827]">{project.role}</div>
            </div>
            <div>
              <div className="font-mono-ed text-[10px] tracking-[0.18em] text-[#5b6575] uppercase">Timeline</div>
              <div className="mt-1 text-sm font-medium text-[#111827]">{project.timeline}</div>
            </div>
            <div>
              <div className="font-mono-ed text-[10px] tracking-[0.18em] text-[#5b6575] uppercase">Platform</div>
              <div className="mt-1 text-sm font-medium text-[#111827]">{project.platform}</div>
            </div>
            <div>
              <div className="font-mono-ed text-[10px] tracking-[0.18em] text-[#5b6575] uppercase">Tools</div>
              <div className="mt-1 text-sm font-medium text-[#111827]">{project.tools}</div>
            </div>
          </div>

          {/* Problem & Solution */}
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-[#111827]/10 bg-[#ffffff] p-6">
              <div className="font-mono-ed text-[11px] font-medium tracking-[0.18em] text-[#2270c9] uppercase">
                01 · The Problem
              </div>
              <p className="mt-3 text-[15px] leading-relaxed text-[#111827]/85">{project.problem}</p>
            </div>
            <div className="rounded-xl border border-[#111827]/10 bg-[#ffffff] p-6">
              <div className="font-mono-ed text-[11px] font-medium tracking-[0.18em] text-[#2270c9] uppercase">
                02 · The Solution
              </div>
              <p className="mt-3 text-[15px] leading-relaxed text-[#111827]/85">{project.solution}</p>
            </div>
          </div>

          {/* Key Highlights */}
          <div>
            <div className="font-mono-ed text-[11px] font-medium tracking-[0.18em] text-[#5b6575] uppercase">
              Key Decisions &amp; Outcomes
            </div>
            <ul className="mt-4 space-y-3">
              {project.highlights.map(item => (
                <li
                  key={item}
                  className="flex items-start gap-3 border-b border-[#111827]/8 pb-3 text-[14.5px] leading-relaxed text-[#111827]/90 last:border-b-0"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2270c9]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Confidential Notice */}
          {project.confidential && (
            <div className="flex flex-col gap-4 rounded-xl border border-[#111827]/15 bg-[#e9eff7] p-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#2270c9]" />
                <div>
                  <div className="font-mono-ed text-[11px] font-semibold tracking-[0.16em] text-[#111827] uppercase">
                    NDA Protected Enterprise Work
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-[#5b6575]">
                    Detailed production screens and internal artifacts from MyClassboard are under NDA. I can walk through the flows, edge cases, and outcomes live during an interview.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onCopy(PROFILE.email, 'Email copied to clipboard')}
                className="shrink-0 cursor-pointer rounded-full border border-[#111827]/25 bg-[#f7f9fc] px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#111827] transition hover:bg-[#111827] hover:text-[#f7f9fc]"
              >
                Copy Email
              </button>
            </div>
          )}

          {/* Screens Gallery */}
          {!project.confidential && imageScreens.length > 0 && (
            <div>
              <div className="font-mono-ed text-[11px] font-medium tracking-[0.18em] text-[#5b6575] uppercase">
                Selected Screens ({imageScreens.length})
              </div>
              <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
                {imageScreens.map((screen, idx) => (
                  <button
                    key={screen.label}
                    type="button"
                    onClick={() => setLbIndex(idx)}
                    className="group cursor-pointer overflow-hidden rounded-xl border border-[#111827]/12 bg-[#e9eff7] text-left transition hover:border-[#2270c9]"
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-[#ffffff]">
                      <img
                        src={screen.src}
                        alt={screen.label}
                        loading="lazy"
                        className="h-full w-full object-contain p-2 transition duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="border-t border-[#111827]/10 px-3 py-2 text-xs font-medium text-[#111827]">
                      {screen.label}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Interactive Figma Prototype */}
          {!project.confidential && project.embedUrl && (
            <div>
              <div className="font-mono-ed text-[11px] font-medium tracking-[0.18em] text-[#5b6575] uppercase">
                Interactive Prototype
              </div>
              <div className="mt-4 overflow-hidden rounded-xl border border-[#111827]/12 bg-[#ffffff]">
                <iframe
                  src={project.embedUrl}
                  title={`${project.name} Figma Prototype`}
                  allowFullScreen
                  className="h-[460px] w-full border-0"
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Lightbox */}
      {lbIndex !== null && imageScreens[lbIndex] && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#111827]/90 p-4"
          onClick={e => {
            if (e.target === e.currentTarget) setLbIndex(null)
          }}
        >
          <button
            type="button"
            onClick={() => setLbIndex(null)}
            aria-label="Close lightbox"
            className="absolute top-5 right-5 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#f7f9fc]/10 text-[#f7f9fc] transition hover:bg-[#2270c9]"
          >
            <X className="h-5 w-5" />
          </button>
          {imageScreens.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => setLbIndex((lbIndex - 1 + imageScreens.length) % imageScreens.length)}
                aria-label="Previous screen"
                className="absolute left-4 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-[#f7f9fc]/10 text-[#f7f9fc] transition hover:bg-[#2270c9]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => setLbIndex((lbIndex + 1) % imageScreens.length)}
                aria-label="Next screen"
                className="absolute right-4 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-[#f7f9fc]/10 text-[#f7f9fc] transition hover:bg-[#2270c9]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
          <div className="flex max-h-[88vh] max-w-4xl flex-col items-center">
            <img
              src={imageScreens[lbIndex].src}
              alt={imageScreens[lbIndex].label}
              className="max-h-[78vh] rounded-lg object-contain shadow-2xl"
            />
            <p className="font-mono-ed mt-3 text-xs tracking-[0.14em] text-[#f7f9fc]/80 uppercase">
              {imageScreens[lbIndex].label} ({lbIndex + 1} / {imageScreens.length})
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
