// Built using Hyperiux Vault: https://vault.hyperiux.com
"use client";

import {
  type CSSProperties,
  useLayoutEffect,
  useRef,
  useSyncExternalStore,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText);
}

function useGSAP(
  callback: () => void | (() => void),
  options?: {
    dependencies?: unknown[];
    scope?: { current: Element | null } | Element | null;
  }
) {
  const deps = options?.dependencies ?? [];
  const scope = options?.scope;
  const ctxRef = useRef<gsap.Context | null>(null);
  const cleanupRef = useRef<(() => void) | undefined>(undefined);

  useLayoutEffect(() => {
    const el =
      scope && typeof scope === "object" && "current" in scope
        ? scope.current
        : (scope as Element | null);
    ctxRef.current = gsap.context(() => {}, el ?? undefined);
    return () => {
      cleanupRef.current?.();
      cleanupRef.current = undefined;
      ctxRef.current?.revert();
      ctxRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useLayoutEffect(() => {
    if (!ctxRef.current) return;
    cleanupRef.current?.();
    const ret = ctxRef.current.add(callback);
    cleanupRef.current = typeof ret === "function" ? ret : undefined;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

export type TimelineLogoKey =
  | "google"
  | "internshala"
  | "mcb"
  | "habitiq"
  | "stepsai";

export interface TimelineLogo {
  name: string;
  mark?: TimelineLogoKey;
  imageSrc?: string;
}

export interface JourneyItem {
  id: string;
  year: string;
  period: string;
  company: string;
  role: string;
  content: string;
  position: "top" | "bottom";
  logos?: TimelineLogo[];
}

type SplitTextInstance = InstanceType<typeof SplitText>;

export type TimelineProps = {
  eyebrow?: string;
  title?: string;
  periodLabel?: string;
  textColor?: string;
  mutedTextColor?: string;
  activeColor?: string;
  backgroundColor?: string;
  imageUrl?: string;
  imageAlt?: string;
  items?: JourneyItem[];
  /** Reveal animation duration, in seconds. */
  duration?: number;
  /** Fallback reveal duration when `duration` is omitted, in seconds. */
  scrollDuration?: number;
};

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotion(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const mediaQueryList = window.matchMedia(REDUCED_MOTION_QUERY);
  mediaQueryList.addEventListener("change", callback);
  return () => mediaQueryList.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  if (typeof window === "undefined") return false;
  return window.matchMedia?.(REDUCED_MOTION_QUERY)?.matches ?? false;
}

function getServerReducedMotionSnapshot() {
  return false;
}

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotionSnapshot,
    getServerReducedMotionSnapshot
  );
}

function TimelineLogoMark({
  mark,
  className = "h-6 w-6 shrink-0",
}: {
  mark: TimelineLogoKey;
  className?: string;
}) {
  switch (mark) {
    case "google":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M21.8 12.23c0-.7-.06-1.4-.19-2.07H12v3.92h5.5a4.7 4.7 0 0 1-2.04 3.09v2.56h3.3c1.93-1.78 3.04-4.4 3.04-7.5Z"
            fill="#4285F4"
          />
          <path
            d="M12 22c2.76 0 5.08-.91 6.77-2.47l-3.3-2.56c-.91.61-2.08.98-3.47.98-2.67 0-4.93-1.8-5.74-4.22H2.85v2.64A10 10 0 0 0 12 22Z"
            fill="#34A853"
          />
          <path
            d="M6.26 13.73A6 6 0 0 1 5.95 12c0-.6.11-1.18.31-1.73V7.63H2.85A10 10 0 0 0 2 12c0 1.61.39 3.14 1.07 4.37l3.19-2.64Z"
            fill="#FBBC05"
          />
          <path
            d="M12 6.05c1.5 0 2.85.52 3.91 1.53l2.93-2.93C17.07 3 14.76 2 12 2a10 10 0 0 0-9.15 5.63l3.41 2.64c.81-2.42 3.07-4.22 5.74-4.22Z"
            fill="#EA4335"
          />
        </svg>
      );
    case "internshala":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect width="24" height="24" rx="6" fill="#00A5EC" />
          <path
            d="M5.5 11.4 18.2 6.5l-4.5 11.6-2.4-4.3-5.8-2.4Z"
            fill="#FFFFFF"
          />
          <path d="m11.3 13.8 6.9-7.3-4.5 11.6-2.4-4.3Z" fill="#BAE6FD" />
        </svg>
      );
    case "mcb":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect width="24" height="24" rx="6" fill="#18559C" />
          <text
            x="12"
            y="14.5"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="7.4"
            fontWeight="800"
            fontFamily="Inter, system-ui, sans-serif"
            letterSpacing="0.02em"
          >
            MCB
          </text>
        </svg>
      );
    case "habitiq":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect width="24" height="24" rx="6" fill="#5B3CF5" />
          <path
            d="M6.8 6.5h2.7v4.3h5V6.5h2.7v11h-2.7v-4.3h-5v4.3H6.8v-11Z"
            fill="#FFFFFF"
          />
          <circle cx="17.8" cy="6.5" r="2" fill="#38BDF8" />
        </svg>
      );
    case "stepsai":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect width="24" height="24" rx="6" fill="#111827" />
          <path
            d="M5.5 16.5h4.2v-2.8h3.6v-2.8h3.6V8H19v5.1h-3.6v2.8h-3.6v2.8H5.5v-2.2Z"
            fill="#FFFFFF"
          />
          <path
            d="M17.2 5.2 17.8 6.8 19.4 7.4 17.8 8 17.2 9.6 16.6 8 15 7.4 16.6 6.8 17.2 5.2Z"
            fill="#38BDF8"
          />
        </svg>
      );
  }
}

function TimelineLogoPanel({ item }: { item: JourneyItem }) {
  if (!item.logos?.length) return null;

  if (item.logos.length > 1) {
    return (
      <div
        className={`logos-${item.id} flex w-[132px] shrink-0 flex-col gap-2 sm:w-[148px]`}
      >
        {item.logos.map((logo) => (
          <div
            key={`${item.id}-${logo.name}`}
            className="flex items-center gap-2 rounded-xl border border-[#111827]/12 bg-white px-2.5 py-2.5 shadow-[0_2px_8px_rgba(17,24,39,0.05)]"
          >
            {logo.imageSrc ? (
              <img
                src={logo.imageSrc}
                alt={logo.name}
                className="h-6 w-6 shrink-0 rounded-md object-contain"
              />
            ) : logo.mark ? (
              <TimelineLogoMark mark={logo.mark} className="h-6 w-6 shrink-0" />
            ) : null}
            <span className="font-mono-ed whitespace-nowrap text-[10.5px] font-semibold tracking-[0.03em] text-[#111827] sm:text-[11px]">
              {logo.name}
            </span>
          </div>
        ))}
      </div>
    );
  }

  const singleLogo = item.logos[0];
  return (
    <div
      className={`logos-${item.id} flex w-[120px] shrink-0 flex-col items-center justify-center gap-2 rounded-2xl border border-[#111827]/12 bg-white p-3.5 text-center shadow-[0_4px_14px_rgba(17,24,39,0.06)] sm:min-h-[124px] sm:w-[144px]`}
    >
      {singleLogo.imageSrc ? (
        <img
          src={singleLogo.imageSrc}
          alt={singleLogo.name}
          className="h-14 w-full max-w-[112px] shrink-0 object-contain"
        />
      ) : singleLogo.mark ? (
        <TimelineLogoMark
          mark={singleLogo.mark}
          className="h-11 w-11 shrink-0"
        />
      ) : null}
      <span className="font-mono-ed text-[10px] font-semibold tracking-[0.12em] text-[#111827] uppercase">
        {singleLogo.name}
      </span>
    </div>
  );
}

function TimelineMilestoneBody({
  item,
  mutedTextStyle,
  spacingClass,
}: {
  item: JourneyItem;
  mutedTextStyle: CSSProperties;
  spacingClass: string;
}) {
  return (
    <div
      className={`flex items-center justify-between gap-4 sm:gap-5 ${spacingClass}`}
    >
      <div className="min-w-0 flex-1 space-y-2">
        <div className={`title-${item.id}`}>
          <div className="flex flex-wrap items-baseline gap-2.5">
            <span className="font-display text-2xl font-black tracking-tight text-[#111827] sm:text-[28px]">
              {item.year}
            </span>
            <span className="font-mono-ed text-[11px] font-medium tracking-[0.14em] text-[#2270c9] uppercase">
              {item.period}
            </span>
          </div>
          <h3 className="mt-1 text-base font-bold leading-[1.25] tracking-tight text-[#111827] sm:text-lg">
            {item.company}
          </h3>
          <div className="font-mono-ed mt-0.5 text-[11px] font-medium text-[#18559c]">
            {item.role}
          </div>
        </div>
        <p
          className={`description-${item.id} pb-1 text-sm leading-[1.55] sm:text-[14.5px]`}
          style={mutedTextStyle}
        >
          {item.content}
        </p>
      </div>
      <TimelineLogoPanel item={item} />
    </div>
  );
}

const DEFAULT_JOURNEY_ITEMS: JourneyItem[] = [
  {
    id: "2025-foundations",
    year: "2025",
    period: "Certifications & Concepts",
    company: "Google UX & Internshala",
    role: "UX Research & Product Case Studies",
    content:
      "Completed Google UX Design & Internshala UI/UX training; researched and prototyped Comingle and Indian Railways PNR-Bridge.",
    position: "bottom",
    logos: [
      { name: "Google", mark: "google" },
      { name: "Internshala", mark: "internshala" },
    ],
  },
  {
    id: "2026-mcb-ia",
    year: "2026",
    period: "Jan – Jul 2026",
    company: "MyClassboard (mcbApp.com)",
    role: "UX/UI Designer · Enterprise EdTech",
    content:
      "Redesigned the Canteen Management System (60+ screens for parents, admins, and operators), cutting time to role clarity by 40%.",
    position: "top",
    logos: [{ name: "MyClassboard", mark: "mcb", imageSrc: "/logos/mcb-logo.png" }],
  },
  {
    id: "2026-mcb-scale",
    year: "2026",
    period: "Spring – Jul 2026",
    company: "MyClassboard · Scale & Handoff",
    role: "90+ Screens · QA Cycles 3 → 1",
    content:
      "Expanded to 90+ screens across Student App & Admissions; mapped edge cases early and built Daily Money Tracking for accountants.",
    position: "bottom",
    logos: [{ name: "MyClassboard", mark: "mcb", imageSrc: "/logos/mcb-logo.png" }],
  },
  {
    id: "2026-habitiq",
    year: "2026",
    period: "Mid 2026",
    company: "Habitiq",
    role: "Product Design Contributor · Live PWA",
    content:
      "Helped take a shared-living PWA from concept to live launch with Claude Code & Gemini, resolving 8 security issues pre-launch.",
    position: "top",
    logos: [{ name: "Habitiq", mark: "habitiq", imageSrc: "/logos/habitiq-logo.png" }],
  },
  {
    id: "2026-stepsai",
    year: "2026",
    period: "Jul 2026 – Present",
    company: "StepsAI",
    role: "UX/UI Designer · AI-Agent Platform",
    content:
      "Shaping guided AI-agent setup, website ingestion, knowledge-base uploads, and multichannel flows across Web, WhatsApp, Instagram, and Messenger.",
    position: "bottom",
    logos: [{ name: "StepsAI", mark: "stepsai", imageSrc: "/logos/stepsai-logo.png" }],
  },
];

export default function Timeline({
  eyebrow = "Experience & Career Timeline",
  title = "Company Journey & Impact",
  periodLabel = "2025 — Present",
  textColor = "var(--color-foreground, #111827)",
  mutedTextColor = "var(--color-muted-foreground, #5b6575)",
  activeColor = "#2270c9",
  backgroundColor = "var(--color-background, #f7f9fc)",
  items = DEFAULT_JOURNEY_ITEMS,
  duration,
  scrollDuration = 1.0,
}: TimelineProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const wholeSliderRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const animationDuration = duration ?? scrollDuration;
  const normalizedDuration = Math.max(0.2, animationDuration);

  const sectionStyle: CSSProperties = {
    color: textColor,
    backgroundColor,
  };
  const activeStyle: CSSProperties = {
    backgroundColor: activeColor,
  };
  const mutedTextStyle: CSSProperties = {
    color: mutedTextColor,
  };

  // Measure exact horizontal overflow and drive both the horizontal track and
  // per-milestone reveals on one deterministic ScrollTrigger scrub timeline so
  // StepsAI completes right before unpinning into #work with zero trailing dead scroll.
  useGSAP(
    () => {
      const section = sectionRef.current;
      const sticky = stickyRef.current;
      const slider = wholeSliderRef.current;
      if (!section || !sticky || !slider) return;

      const getTravel = () =>
        Math.max(160, slider.scrollWidth - sticky.clientWidth);

      const syncLayout = () => {
        const travel = getTravel();
        section.style.height = `${window.innerHeight + travel}px`;
        return travel;
      };

      syncLayout();

      if (reducedMotion) {
        gsap.set(slider, { x: 0 });
        gsap.set(".journey-line", { width: "100%" });
        items.forEach((item) => {
          gsap.set(`.jl-${item.id}`, { scaleY: 1 });
          gsap.set(`.jd-${item.id}`, { scale: 1 });
          gsap.set(`.logos-${item.id}`, { opacity: 1, clearProps: "transform" });
          gsap.set(`.title-${item.id}`, { opacity: 1, clearProps: "transform" });
          gsap.set(`.description-${item.id}`, {
            opacity: 1,
            clearProps: "transform",
          });
        });
        return;
      }

      items.forEach((item) => {
        gsap.set(`.jl-${item.id}`, {
          scaleY: 0,
          transformOrigin:
            item.position === "top" ? "bottom bottom" : "top top",
        });
        gsap.set(`.jd-${item.id}`, { scale: 0 });
        gsap.set(`.logos-${item.id}`, { opacity: 0, y: 10 });
        gsap.set(`.title-${item.id}`, { opacity: 0, y: 12 });
        gsap.set(`.description-${item.id}`, { opacity: 1 });
      });

      const descriptionSplits: Partial<Record<string, SplitTextInstance>> = {};

      items.forEach((item) => {
        descriptionSplits[item.id] = new SplitText(`.description-${item.id}`, {
          type: "lines",
          mask: "lines",
        });
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          invalidateOnRefresh: true,
        },
        defaults: {
          ease: "none",
        },
      });

      tl.fromTo(
        slider,
        { x: 0 },
        {
          x: () => -getTravel(),
          duration: 1,
        },
        0
      );

      tl.fromTo(
        ".journey-line",
        { width: "12%" },
        {
          width: "100%",
          duration: 0.92,
        },
        0
      );

      const scrollItems = Math.max(items.length - 2, 1);

      items.forEach((item, index) => {
        const lineSelector = `.jl-${item.id}`;
        const dotSelector = `.jd-${item.id}`;
        const logosSelector = `.logos-${item.id}`;
        const titleSelector = `.title-${item.id}`;
        const descriptionLines = descriptionSplits[item.id]?.lines || [];

        const itemTl =
          index <= 1
            ? gsap.timeline({
                scrollTrigger: {
                  trigger: section,
                  start: index === 0 ? "top 72%" : "top 64%",
                  end: index === 0 ? "top 18%" : "top 10%",
                  scrub: true,
                },
              })
            : gsap.timeline();

        itemTl
          .to(lineSelector, {
            scaleY: 1,
            duration: 0.32 * normalizedDuration,
          })
          .to(
            dotSelector,
            {
              scale: 1,
              duration: 0.32 * normalizedDuration,
            },
            "<"
          )
          .fromTo(
            logosSelector,
            { y: 10, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.45 * normalizedDuration,
              ease: "power2.out",
            },
            "-=0.15"
          )
          .fromTo(
            titleSelector,
            { y: 12, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.55 * normalizedDuration,
              ease: "power2.out",
            },
            "<"
          )
          .fromTo(
            descriptionLines,
            { yPercent: 110 },
            {
              yPercent: 0,
              duration: 0.72 * normalizedDuration,
              stagger: 0.03,
              ease: "power2.out",
            },
            "<"
          );

        if (index >= 2) {
          const revealStart = ((index - 2) / scrollItems) * 0.5 + 0.08;
          const revealSlot = 0.24;
          itemTl.duration(revealSlot);
          tl.add(itemTl, revealStart);
        }
      });

      const handleResize = () => {
        syncLayout();
        ScrollTrigger.refresh();
      };

      window.addEventListener("resize", handleResize);

      return () => {
        window.removeEventListener("resize", handleResize);
        Object.values(descriptionSplits).forEach((split) => split?.revert?.());
      };
    },
    { dependencies: [normalizedDuration, reducedMotion, items], scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative min-h-screen w-full border-t border-[#111827]/12"
      style={sectionStyle}
    >
      <div
        ref={stickyRef}
        className="sticky top-0 flex h-screen w-full flex-col justify-center overflow-hidden"
      >
        {/* Top editorial bar inside the pinned frame */}
        <div className="ed-container mb-6 flex items-end justify-between gap-4 border-b border-[#111827]/10 pb-4 sm:mb-8">
          <div>
            <p className="font-mono-ed text-[11px] font-medium tracking-[0.22em] text-[#2270c9] uppercase">
              {eyebrow}
            </p>
            <h2 className="font-display mt-1.5 text-2xl font-black tracking-tight text-[#111827] sm:text-4xl">
              {title}
            </h2>
          </div>
          <div className="hidden items-center gap-3 sm:flex">
            <span className="font-mono-ed text-xs font-medium text-[#5b6575]">
              {periodLabel}
            </span>
            <span className="font-mono-ed rounded-full border border-[#2270c9]/30 bg-[#e9eff7] px-3 py-1 text-[10px] font-semibold tracking-[0.14em] text-[#18559c] uppercase">
              Scroll ↓
            </span>
          </div>
        </div>

        {/* Horizontal track sized tightly to its content (no extra dead tail) */}
        <div
          ref={wholeSliderRef}
          className="flex h-[min(68vh,580px)] w-max items-center gap-8 px-6 pr-12 sm:gap-10 sm:px-10 sm:pr-16"
        >
          {/* Anchor Illustrator Vector Card */}
          <div className="relative flex h-[88%] w-[250px] shrink-0 flex-col justify-between overflow-hidden rounded-2xl border border-[#111827]/15 bg-[#0f172a] shadow-lg sm:w-[300px]">
            <svg
              viewBox="0 0 300 440"
              className="absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="tl-card-bg" x1="0" y1="0" x2="300" y2="440" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#0f172a" />
                  <stop offset="55%" stopColor="#13223e" />
                  <stop offset="100%" stopColor="#0b1324" />
                </linearGradient>
                <radialGradient id="tl-card-glow" cx="190" cy="145" r="150" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.28" />
                  <stop offset="55%" stopColor="#2270c9" stopOpacity="0.12" />
                  <stop offset="100%" stopColor="#2270c9" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="tl-step-grad" x1="40" y1="300" x2="260" y2="90" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#2270c9" />
                  <stop offset="100%" stopColor="#38bdf8" />
                </linearGradient>
              </defs>

              <rect width="300" height="440" fill="url(#tl-card-bg)" />
              <rect width="300" height="440" fill="url(#tl-card-glow)" />

              {/* Fine architectural blueprint grid */}
              <g stroke="#60a5fa" strokeOpacity="0.09" strokeWidth="1">
                <line x1="50" y1="0" x2="50" y2="440" />
                <line x1="100" y1="0" x2="100" y2="440" />
                <line x1="150" y1="0" x2="150" y2="440" />
                <line x1="200" y1="0" x2="200" y2="440" />
                <line x1="250" y1="0" x2="250" y2="440" />
                <line x1="0" y1="70" x2="300" y2="70" />
                <line x1="0" y1="140" x2="300" y2="140" />
                <line x1="0" y1="210" x2="300" y2="210" />
                <line x1="0" y1="280" x2="300" y2="280" />
              </g>

              {/* Concentric orbit & vector compass */}
              <circle cx="192" cy="146" r="88" fill="none" stroke="#38bdf8" strokeOpacity="0.18" strokeWidth="1" strokeDasharray="4 6" />
              <circle cx="192" cy="146" r="54" fill="none" stroke="#60a5fa" strokeOpacity="0.25" strokeWidth="1.2" />

              {/* Ascending bezier career curve with Illustrator anchor handles */}
              <path
                d="M 42 292 C 92 292, 92 232, 138 220 C 184 208, 174 148, 224 134 L 254 110"
                fill="none"
                stroke="url(#tl-step-grad)"
                strokeWidth="3"
                strokeLinecap="round"
              />

              {/* Illustrator tangent handles */}
              <line x1="92" y1="292" x2="92" y2="232" stroke="#93c5fd" strokeOpacity="0.45" strokeWidth="1" />
              <circle cx="92" cy="232" r="2.5" fill="#93c5fd" />
              <line x1="174" y1="148" x2="224" y2="134" stroke="#93c5fd" strokeOpacity="0.45" strokeWidth="1" />

              {/* Stepped product milestone blocks */}
              <rect x="34" y="274" width="48" height="32" rx="7" fill="#1e293b" stroke="#38bdf8" strokeOpacity="0.38" />
              <rect x="44" y="284" width="28" height="4" rx="2" fill="#93c5fd" />
              <rect x="44" y="292" width="18" height="4" rx="2" fill="#38bdf8" fillOpacity="0.55" />

              <rect x="112" y="198" width="56" height="42" rx="8" fill="#1e293b" stroke="#60a5fa" strokeOpacity="0.5" />
              <rect x="122" y="210" width="34" height="5" rx="2.5" fill="#f7f9fc" />
              <rect x="122" y="220" width="22" height="4" rx="2" fill="#60a5fa" />

              {/* Current AI-agent star node */}
              <circle cx="224" cy="134" r="18" fill="#2270c9" fillOpacity="0.28" />
              <circle cx="224" cy="134" r="10" fill="#2270c9" stroke="#f7f9fc" strokeWidth="2" />
              <path
                d="M 254 96 L 257 104 L 265 107 L 257 110 L 254 118 L 251 110 L 243 107 L 251 104 Z"
                fill="#38bdf8"
              />

              {/* Milestone anchor squares */}
              <rect x="38" y="288" width="7" height="7" rx="1.5" fill="#38bdf8" />
              <rect x="134" y="216" width="7" height="7" rx="1.5" fill="#f7f9fc" stroke="#2270c9" strokeWidth="1.5" />
            </svg>

            <div className="relative z-10 p-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-3 py-1 font-mono-ed text-[10px] font-medium tracking-[0.16em] text-sky-300 uppercase">
                Career Arc
              </span>
            </div>

            <div className="relative z-10 bg-gradient-to-t from-[#0b1324] via-[#0f172a]/90 to-transparent p-5 text-[#f7f9fc]">
              <div className="font-mono-ed text-[10px] tracking-[0.18em] text-sky-300 uppercase">
                {periodLabel}
              </div>
              <div className="mt-1 text-lg font-bold tracking-tight">
                {title}
              </div>
              <div className="mt-1.5 font-mono-ed text-[10px] tracking-[0.08em] text-slate-300/85">
                Foundations · EdTech · Live PWA · AI
              </div>
            </div>
          </div>

          {/* Timeline Spine + Alternating Non-Overlapping Columns */}
          <div className="relative flex h-full items-stretch gap-6 pl-5 sm:gap-8 sm:pl-6">
            {/* Horizontal Center Spine Line */}
            <div className="pointer-events-none absolute top-1/2 left-0 flex h-fit w-full -translate-y-1/2 items-center">
              <div
                className="h-3 w-3 shrink-0 rounded-full"
                style={activeStyle}
              />
              <div className="h-[2px] flex-1 overflow-hidden bg-[#111827]/10">
                <div
                  className="journey-line h-full w-[0%] rounded-full"
                  style={activeStyle}
                />
              </div>
              <div
                className="h-3 w-3 shrink-0 rounded-full"
                style={activeStyle}
              />
            </div>

            {/* Opening Timeline Header Split Above/Below the Spine */}
            <div className="grid h-full w-[190px] shrink-0 grid-rows-2 sm:w-[230px]">
              <div className="flex flex-col justify-end pb-6">
                <span className="font-mono-ed text-[11px] font-medium tracking-[0.18em] text-[#2270c9] uppercase">
                  Timeline
                </span>
                <p className="font-display mt-1 text-2xl font-black leading-tight tracking-tight text-[#111827] sm:text-3xl">
                  {periodLabel}
                </p>
              </div>
              <div className="pt-6">
                <p
                  className="max-w-[215px] text-xs leading-relaxed sm:text-sm"
                  style={mutedTextStyle}
                >
                  From certified UX foundations to enterprise EdTech systems and AI-agent products.
                </p>
              </div>
            </div>

            {/* Sequential Milestones: next container starts cleanly after the previous ends */}
            {items.map((item) => {
              const isTop = item.position === "top";
              return (
                <div
                  key={item.id}
                  className="relative grid h-full w-[360px] shrink-0 grid-rows-2 sm:w-[500px]"
                >
                  {isTop ? (
                    <>
                      <div className="relative flex flex-col justify-start pt-1 pb-5 pl-7">
                        <div className="pointer-events-none absolute top-0 bottom-0 left-0 flex flex-col items-center">
                          <div
                            className={`h-3.5 w-3.5 shrink-0 rounded-full jd-${item.id}`}
                            style={activeStyle}
                          />
                          <div
                            className={`w-[1.5px] flex-1 origin-bottom jl-${item.id}`}
                            style={activeStyle}
                          />
                        </div>
                        <TimelineMilestoneBody
                          item={item}
                          mutedTextStyle={mutedTextStyle}
                          spacingClass="my-auto pb-2"
                        />
                      </div>
                      <div aria-hidden="true" />
                    </>
                  ) : (
                    <>
                      <div aria-hidden="true" />
                      <div className="relative flex flex-col justify-end pt-5 pb-1 pl-7">
                        <div className="pointer-events-none absolute top-0 bottom-0 left-0 flex flex-col items-center">
                          <div
                            className={`w-[1.5px] flex-1 origin-top jl-${item.id}`}
                            style={activeStyle}
                          />
                          <div
                            className={`h-3.5 w-3.5 shrink-0 rounded-full jd-${item.id}`}
                            style={activeStyle}
                          />
                        </div>
                        <TimelineMilestoneBody
                          item={item}
                          mutedTextStyle={mutedTextStyle}
                          spacingClass="my-auto pt-2"
                        />
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
