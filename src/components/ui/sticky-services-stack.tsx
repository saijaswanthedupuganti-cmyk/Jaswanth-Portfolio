"use client";

import React, { useId, useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { cn } from "@/lib/utils";

export type StickyServicesTheme = "auto" | "light" | "dark";
export type ServicePreviewVariant =
  | "identities"
  | "systems"
  | "guidelines"
  | "toolkits"
  | "direction"
  | "prototyping"
  | "spatial"
  | "designops";

export interface CardColorPalette {
  lightSurface: string;
  darkSurface: string;
  lightGradient: string;
  darkGradient: string;
  spotlightColor: string;
  accentDot: string;
  badgeClasses: string;
  numberGlow: string;
}

export interface ServiceStackItem {
  id: string;
  indexLabel?: string;
  category: string;
  headline: string;
  description: string;
  previewVariant?: ServicePreviewVariant;
  customPreview?: React.ReactNode;
  palette?: CardColorPalette;
}

export interface StickyServicesStackProps
  extends React.HTMLAttributes<HTMLElement> {
  sectionLabel?: string;
  sectionIntro?: string;
  ctaLabel?: string;
  ctaHref?: string;
  onCtaClick?: React.MouseEventHandler<HTMLAnchorElement>;
  items?: ServiceStackItem[];
  cardCount?: number;
  theme?: StickyServicesTheme;
  enableStackDimming?: boolean;
  animatePreviews?: boolean;
}

const CARD_PALETTES: CardColorPalette[] = [
  // 1. Electric Cobalt & Mist
  {
    lightSurface: "bg-[#F7F9FC] text-[#111827] border-[#111827]/10",
    darkSurface: "bg-[#080A11] text-zinc-50 border-blue-400/15",
    lightGradient:
      "radial-gradient(80% 90% at 85% 15%, rgba(147, 197, 253, 0.52) 0%, rgba(219, 234, 254, 0.35) 50%, transparent 100%)",
    darkGradient:
      "radial-gradient(75% 85% at 85% 15%, rgba(59, 130, 246, 0.2) 0%, rgba(99, 102, 241, 0.09) 55%, transparent 100%)",
    spotlightColor: "rgba(34, 112, 201, 0.12)",
    accentDot: "bg-[#2270C9]",
    badgeClasses:
      "border-[#2270C9]/25 bg-[#2270C9]/10 text-[#18559C] dark:border-blue-400/25 dark:bg-blue-400/10 dark:text-blue-300",
    numberGlow: "text-[#111827] dark:text-blue-50",
  },
  // 2. Sky Sapphire & Soft Paper
  {
    lightSurface: "bg-[#EFF4FB] text-[#111827] border-[#111827]/10",
    darkSurface: "bg-[#070C10] text-zinc-50 border-sky-400/15",
    lightGradient:
      "radial-gradient(80% 90% at 88% 14%, rgba(125, 211, 252, 0.45) 0%, rgba(191, 219, 254, 0.3) 50%, transparent 100%)",
    darkGradient:
      "radial-gradient(75% 85% at 88% 14%, rgba(56, 189, 248, 0.18) 0%, rgba(37, 99, 235, 0.08) 55%, transparent 100%)",
    spotlightColor: "rgba(34, 112, 201, 0.14)",
    accentDot: "bg-[#2270C9]",
    badgeClasses:
      "border-[#2270C9]/25 bg-white/80 text-[#18559C] dark:border-sky-400/25 dark:bg-sky-400/10 dark:text-sky-300",
    numberGlow: "text-[#111827] dark:text-sky-50",
  },
  // 3. Crisp Alabaster & Slate Sky
  {
    lightSurface: "bg-[#FFFFFF] text-[#111827] border-[#111827]/10",
    darkSurface: "bg-[#090D16] text-zinc-50 border-blue-400/15",
    lightGradient:
      "radial-gradient(80% 90% at 86% 15%, rgba(186, 230, 253, 0.55) 0%, rgba(224, 242, 254, 0.35) 50%, transparent 100%)",
    darkGradient:
      "radial-gradient(75% 85% at 86% 15%, rgba(59, 130, 246, 0.18) 0%, rgba(14, 165, 233, 0.08) 55%, transparent 100%)",
    spotlightColor: "rgba(34, 112, 201, 0.12)",
    accentDot: "bg-[#2270C9]",
    badgeClasses:
      "border-[#2270C9]/25 bg-[#2270C9]/10 text-[#18559C] dark:border-blue-400/25 dark:bg-blue-400/10 dark:text-blue-300",
    numberGlow: "text-[#111827] dark:text-blue-50",
  },
  // 4. Deep Sky & Ice
  {
    lightSurface: "bg-[#E9EFF7] text-[#111827] border-[#111827]/10",
    darkSurface: "bg-[#070E0C] text-zinc-50 border-cyan-400/15",
    lightGradient:
      "radial-gradient(80% 90% at 86% 15%, rgba(147, 197, 253, 0.55) 0%, rgba(224, 242, 254, 0.35) 50%, transparent 100%)",
    darkGradient:
      "radial-gradient(75% 85% at 86% 15%, rgba(6, 182, 212, 0.18) 0%, rgba(14, 165, 233, 0.08) 55%, transparent 100%)",
    spotlightColor: "rgba(34, 112, 201, 0.13)",
    accentDot: "bg-[#2270C9]",
    badgeClasses:
      "border-[#2270C9]/25 bg-white/80 text-[#18559C] dark:border-cyan-400/25 dark:bg-cyan-400/10 dark:text-cyan-300",
    numberGlow: "text-[#111827] dark:text-cyan-50",
  },
];

function NoiseTextureOverlay({
  isDarkForced,
  isLightForced,
}: {
  isDarkForced: boolean;
  isLightForced: boolean;
}) {
  const filterId = useId();
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 z-[2] overflow-hidden mix-blend-overlay",
        isDarkForced
          ? "opacity-[0.26]"
          : isLightForced
            ? "opacity-[0.22]"
            : "opacity-[0.22] dark:opacity-[0.26]"
      )}
    >
      <svg className="h-full w-full">
        <filter id={filterId}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.85"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#${filterId})`} />
      </svg>
    </div>
  );
}

export const DEFAULT_SERVICE_ITEMS: ServiceStackItem[] = [
  {
    id: "identities",
    indexLabel: "1",
    category: "(Identities)",
    headline: "Creating motion identities that are compelling and distinct.",
    description:
      "We craft motion identities that embody the core and character of brands. Each identity is created with intention—to be distinct, differentiated, compelling and scalable into broader systems.",
    previewVariant: "identities",
  },
  {
    id: "systems",
    indexLabel: "2",
    category: "(Systems)",
    headline: "Building motion systems that scale your identity.",
    description:
      "We build motion systems that scale harmoniously across formats, teams, and touchpoints, ensuring consistency through detailed guidelines and toolkits.",
    previewVariant: "systems",
  },
];

const EDITORIAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface PreviewMediaProps {
  variant: ServicePreviewVariant;
  animate: boolean;
  prefersReducedMotion: boolean;
}

function ServicePreviewMedia({
  variant,
  animate,
  prefersReducedMotion,
}: PreviewMediaProps) {
  const hoverMotion = prefersReducedMotion
    ? undefined
    : { y: -3, scale: 1.025 };

  if (variant === "systems") {
    const tiles = [
      { bg: "bg-gradient-to-br from-[#1D4ED8] to-[#2270C9]", label: "" },
      { bg: "bg-[#0F172A]", shape: "arc" as const },
      { bg: "bg-[#F8FAFC] text-[#0F172A]", label: "R1", accent: "text-[#2270C9]" },
      { bg: "bg-[#F8FAFC] text-[#0F172A]", label: "R2", accent: "text-[#18559C]" },
      { bg: "bg-gradient-to-tr from-[#2270C9] to-[#60A5FA]", label: "" },
      { bg: "bg-[#020617]", shape: "cross" as const },
      { bg: "bg-gradient-to-br from-[#1E3A8A] to-[#38BDF8]", shape: "orb" as const },
      { bg: "bg-[#111827] text-white", label: "R3" },
    ];

    return (
      <motion.div
        whileHover={hoverMotion}
        transition={{ type: "spring", stiffness: 360, damping: 24 }}
        className="relative grid aspect-[16/9] w-[220px] grid-cols-4 grid-rows-2 gap-1 overflow-hidden rounded-[10px] border border-[#111827]/15 bg-[#090D16] p-1.5 shadow-lg shadow-[#111827]/15 sm:w-[250px]"
        aria-hidden="true"
      >
        {tiles.map((tile, idx) => (
          <motion.div
            key={idx}
            className={cn(
              "relative flex items-center justify-center overflow-hidden rounded-[4px] text-[12px] font-bold tracking-tight",
              tile.bg
            )}
            animate={
              animate
                ? {
                    opacity: [0.85, 1, 0.85],
                    scale: [1, 1.03, 1],
                  }
                : undefined
            }
            transition={
              animate
                ? {
                    duration: 3.4,
                    delay: idx * 0.16,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }
                : undefined
            }
          >
            {tile.shape === "arc" && (
              <svg viewBox="0 0 24 24" className="h-5 w-5">
                <path d="M4 20A16 16 0 0 1 20 4v16H4Z" fill="#3B82F6" />
                <circle cx="15" cy="15" r="4" fill="#93C5FD" />
              </svg>
            )}
            {tile.shape === "cross" && (
              <svg viewBox="0 0 24 24" className="h-4 w-4">
                <path
                  d="M5 5l14 14M19 5L5 19"
                  stroke="#38BDF8"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>
            )}
            {tile.shape === "orb" && (
              <div className="h-5 w-5 rounded-full bg-gradient-to-tr from-[#2270C9] via-[#38BDF8] to-[#DBEAFE]" />
            )}
            {tile.label && <span className={tile.accent}>{tile.label}</span>}
          </motion.div>
        ))}
      </motion.div>
    );
  }

  return (
    <motion.div
      whileHover={hoverMotion}
      transition={{ type: "spring", stiffness: 360, damping: 24 }}
      className="relative flex aspect-[16/9] w-[220px] flex-col justify-between overflow-hidden rounded-[10px] border border-[#111827]/15 bg-[#111827] p-3 text-white shadow-lg shadow-[#111827]/15 sm:w-[250px]"
      aria-hidden="true"
    >
      <div className="flex items-center justify-between text-[9px] font-mono text-sky-300/80">
        <span>WORKFLOW</span>
        <span className="rounded bg-sky-400/15 px-1.5 py-0.5 text-[8px] text-sky-200">
          LIVE
        </span>
      </div>
      <div className="flex items-center justify-between gap-2 px-1">
        <div className="rounded border border-white/15 bg-white/5 px-2 py-1 text-[9px] font-medium text-zinc-200">
          Problem
        </div>
        <div className="relative h-[2px] flex-1 overflow-hidden bg-white/15">
          <motion.div
            className="h-full w-1/2 bg-[#60A5FA]"
            animate={animate ? { x: ["-100%", "200%"] } : undefined}
            transition={
              animate
                ? { duration: 1.8, repeat: Infinity, ease: "easeInOut" }
                : undefined
            }
          />
        </div>
        <div className="rounded border border-sky-400/30 bg-sky-400/15 px-2 py-1 text-[9px] font-medium text-sky-200">
          Shipped
        </div>
      </div>
      <div className="flex items-center gap-1.5 text-[9px] text-zinc-400">
        <span className="h-1.5 w-1.5 rounded-full bg-[#60A5FA]" />
        <span>{variant}</span>
      </div>
    </motion.div>
  );
}

interface StickyServiceCardProps {
  item: ServiceStackItem;
  index: number;
  total: number;
  enableStackDimming: boolean;
  animatePreviews: boolean;
  prefersReducedMotion: boolean;
  isDarkForced: boolean;
  isLightForced: boolean;
}

function StickyServiceCard({
  item,
  index,
  total,
  enableStackDimming,
  animatePreviews,
  prefersReducedMotion,
  isDarkForced,
  isLightForced,
}: StickyServiceCardProps) {
  const cardRef = useRef<HTMLLIElement>(null);
  const headingId = useId();
  const isLast = index === total - 1;

  const palette = item.palette ?? CARD_PALETTES[index % CARD_PALETTES.length];

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  }

  const spotlightBg = useMotionTemplate`radial-gradient(520px circle at ${mouseX}px ${mouseY}px, ${palette.spotlightColor}, transparent 75%)`;

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start start", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    mass: 0.25,
  });

  const shouldDim = enableStackDimming && !prefersReducedMotion && !isLast;

  const overlayOpacity = useTransform(
    smoothProgress,
    [0.08, 0.88],
    shouldDim ? [0, 1] : [0, 0]
  );

  const cardScale = useTransform(
    smoothProgress,
    [0.08, 0.92],
    shouldDim ? [1, 0.968] : [1, 1]
  );

  const cardY = useTransform(
    smoothProgress,
    [0.08, 0.92],
    shouldDim ? [0, -14] : [0, 0]
  );

  const numberParallaxY = useTransform(
    smoothProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, -24]
  );

  const surfaceClasses = isDarkForced
    ? palette.darkSurface
    : isLightForced
      ? palette.lightSurface
      : `${palette.lightSurface} dark:${palette.darkSurface.split(" ").join(" dark:")}`;

  const mutedTextClasses = isDarkForced
    ? "text-zinc-400"
    : isLightForced
      ? "text-[#5B6575]"
      : "text-[#5B6575] dark:text-zinc-400";

  const dimOverlayClasses = isDarkForced
    ? "bg-[#050507]/65 backdrop-blur-[1.5px]"
    : isLightForced
      ? "bg-[#111827]/10 backdrop-blur-[1px]"
      : "bg-[#111827]/10 backdrop-blur-[1px] dark:bg-[#050507]/65 dark:backdrop-blur-[1.5px]";

  return (
    <li
      ref={cardRef}
      className="sticky top-0 list-none"
      style={{ zIndex: index + 1 }}
    >
      <motion.article
        aria-labelledby={headingId}
        onMouseMove={handleMouseMove}
        style={{
          scale: cardScale,
          y: cardY,
          transformOrigin: "top center",
        }}
        className={cn(
          "group relative w-full overflow-hidden border-t will-change-transform",
          index > 0 &&
            "shadow-[0_-14px_40px_rgba(17,24,39,0.08)] dark:shadow-[0_-18px_48px_rgba(0,0,0,0.72)]",
          surfaceClasses
        )}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-60"
        />

        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 z-[1]",
            isDarkForced
              ? "hidden"
              : isLightForced
                ? "block"
                : "block dark:hidden"
          )}
          style={{ background: palette.lightGradient }}
        />
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 z-[1]",
            isDarkForced
              ? "block"
              : isLightForced
                ? "hidden"
                : "hidden dark:block"
          )}
          style={{ background: palette.darkGradient }}
        />

        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[1] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            style={{ background: spotlightBg }}
          />
        )}

        <NoiseTextureOverlay
          isDarkForced={isDarkForced}
          isLightForced={isLightForced}
        />

        <motion.div
          aria-hidden="true"
          style={{ opacity: overlayOpacity }}
          className={cn(
            "pointer-events-none absolute inset-0 z-20",
            dimOverlayClasses
          )}
        />

        <div className="relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-y-6 px-4 pt-8 pb-16 sm:px-6 sm:pt-10 sm:pb-24 md:grid-cols-12 md:gap-x-6 lg:px-10">
          <div className="overflow-hidden md:col-span-3">
            <motion.span
              style={{ y: numberParallaxY }}
              initial={
                prefersReducedMotion
                  ? false
                  : { y: "45%", opacity: 0, filter: "blur(6px)" }
              }
              whileInView={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.72, ease: EDITORIAL_EASE }}
              className={cn(
                "block text-[4.5rem] leading-[0.84] font-medium tracking-[-0.05em] tabular-nums select-none sm:text-[6.5rem] lg:text-[8.75rem]",
                palette.numberGlow
              )}
              aria-hidden="true"
            >
              {item.indexLabel ?? String(index + 1)}
            </motion.span>
          </div>

          <div className="overflow-hidden md:col-span-3 md:pt-1">
            <motion.span
              initial={prefersReducedMotion ? false : { y: "100%", opacity: 0 }}
              whileInView={{ y: "0%", opacity: 1 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.55,
                delay: 0.05,
                ease: EDITORIAL_EASE,
              }}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11.5px] font-medium tracking-[0.02em] backdrop-blur-xs sm:text-[12.5px]",
                palette.badgeClasses
              )}
            >
              <motion.span
                animate={
                  animatePreviews && !prefersReducedMotion
                    ? { scale: [1, 1.35, 1], opacity: [0.8, 1, 0.8] }
                    : undefined
                }
                transition={{
                  duration: 2.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className={cn("h-1.5 w-1.5 rounded-full", palette.accentDot)}
              />
              {item.category}
            </motion.span>
          </div>

          <div className="flex flex-col md:col-span-6">
            <div className="overflow-hidden">
              <motion.h3
                id={headingId}
                initial={
                  prefersReducedMotion
                    ? false
                    : { y: "32%", opacity: 0, filter: "blur(4px)" }
                }
                whileInView={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.7,
                  delay: 0.08,
                  ease: EDITORIAL_EASE,
                }}
                className="max-w-[580px] text-[1.625rem] leading-[1.1] font-semibold tracking-[-0.03em] sm:text-[2.125rem] lg:text-[2.4rem]"
              >
                {item.headline}
              </motion.h3>
            </div>

            <motion.div
              initial={
                prefersReducedMotion
                  ? false
                  : { y: 18, scale: 0.96, opacity: 0 }
              }
              whileInView={{ y: 0, scale: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                type: "spring",
                stiffness: 240,
                damping: 24,
                delay: 0.12,
              }}
              className="mt-7 mb-7"
            >
              {item.customPreview ? (
                item.customPreview
              ) : (
                <ServicePreviewMedia
                  variant={item.previewVariant ?? "identities"}
                  animate={animatePreviews && !prefersReducedMotion}
                  prefersReducedMotion={prefersReducedMotion}
                />
              )}
            </motion.div>

            <motion.p
              initial={prefersReducedMotion ? false : { y: 14, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.62,
                delay: 0.18,
                ease: EDITORIAL_EASE,
              }}
              className={cn(
                "max-w-[540px] text-[13.5px] leading-[1.6] font-normal sm:text-[14.5px]",
                mutedTextClasses
              )}
            >
              {item.description}
            </motion.p>
          </div>
        </div>
      </motion.article>
    </li>
  );
}

export const StickyServicesStack = React.forwardRef<
  HTMLElement,
  StickyServicesStackProps
>(
  (
    {
      sectionLabel = "(Services)",
      sectionIntro = "From core brand foundations to cross-functional moments.",
      ctaLabel = "Let's work together",
      ctaHref = "#contact",
      onCtaClick,
      items = DEFAULT_SERVICE_ITEMS,
      cardCount,
      theme = "light",
      enableStackDimming = true,
      animatePreviews = true,
      className,
      ...rest
    },
    ref
  ) => {
    const prefersReducedMotion = Boolean(useReducedMotion());
    const sectionTitleId = useId();
    const containerRef = useRef<HTMLElement>(null);

    const isDarkForced = theme === "dark";
    const isLightForced = theme === "light";

    const { scrollYProgress } = useScroll({
      target: containerRef,
      offset: ["start start", "end end"],
    });

    const scaleX = useSpring(scrollYProgress, {
      stiffness: 180,
      damping: 30,
      restDelta: 0.001,
    });

    const containerThemeClasses = isDarkForced
      ? "bg-[#09090B] text-zinc-50"
      : isLightForced
        ? "bg-[#F7F9FC] text-[#111827]"
        : "bg-[#F7F9FC] text-[#111827] dark:bg-[#09090B] dark:text-zinc-50";

    const baseItems = items.length > 0 ? items : DEFAULT_SERVICE_ITEMS;
    const clampedCount =
      typeof cardCount === "number" && Number.isFinite(cardCount)
        ? Math.max(1, Math.min(baseItems.length, Math.round(cardCount)))
        : baseItems.length;
    const visibleItems = baseItems.slice(0, clampedCount);

    return (
      <section
        ref={(node) => {
          (containerRef as React.MutableRefObject<HTMLElement | null>).current =
            node;
          if (typeof ref === "function") ref(node);
          else if (ref)
            (ref as React.MutableRefObject<HTMLElement | null>).current = node;
        }}
        aria-labelledby={sectionTitleId}
        className={cn(
          "relative w-full font-sans antialiased",
          containerThemeClasses,
          className
        )}
        {...rest}
      >
        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            style={{ scaleX }}
            className="sticky top-0 z-50 h-[2px] w-full origin-left bg-gradient-to-r from-[#18559C] via-[#2270C9] to-[#60A5FA] opacity-85"
          />
        )}

        <header className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-y-4 px-4 pt-10 pb-14 sm:px-6 sm:pt-12 sm:pb-16 md:grid-cols-12 md:items-start md:gap-x-6 lg:px-10">
          <div className="md:col-span-5">
            <h2
              id={sectionTitleId}
              className="font-mono-ed text-[11px] font-medium tracking-[0.22em] text-[#2270C9] uppercase"
            >
              {sectionLabel}
            </h2>
          </div>

          <div className="md:col-span-4">
            <p className="max-w-[300px] text-[14px] leading-[1.45] font-medium tracking-[-0.01em] text-[#111827]">
              {sectionIntro}
            </p>
          </div>

          <div className="md:col-span-3 md:flex md:justify-end">
            {ctaLabel && (
              <motion.a
                whileHover={prefersReducedMotion ? undefined : { x: 2 }}
                href={ctaHref}
                onClick={onCtaClick}
                className={cn(
                  "inline-flex items-center gap-1.5 border-b pb-0.5 text-[12.5px] font-semibold tracking-[0.04em] uppercase transition-opacity duration-200 hover:opacity-75 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none sm:text-[13px]",
                  isDarkForced
                    ? "border-zinc-50 focus-visible:ring-zinc-400 focus-visible:ring-offset-[#09090B]"
                    : isLightForced
                      ? "border-[#111827] text-[#111827] focus-visible:ring-[#2270C9] focus-visible:ring-offset-[#F7F9FC]"
                      : "border-[#111827] focus-visible:ring-[#2270C9] focus-visible:ring-offset-[#F7F9FC] dark:border-zinc-50 dark:focus-visible:ring-zinc-400 dark:focus-visible:ring-offset-[#09090B]"
                )}
              >
                <span>{ctaLabel}</span>
                <span aria-hidden="true">↗</span>
              </motion.a>
            )}
          </div>
        </header>

        <ol className="relative m-0 flex flex-col p-0">
          {visibleItems.map((item, idx) => (
            <StickyServiceCard
              key={item.id}
              item={item}
              index={idx}
              total={visibleItems.length}
              enableStackDimming={enableStackDimming}
              animatePreviews={animatePreviews}
              prefersReducedMotion={prefersReducedMotion}
              isDarkForced={isDarkForced}
              isLightForced={isLightForced}
            />
          ))}
        </ol>
      </section>
    );
  }
);

StickyServicesStack.displayName = "StickyServicesStack";

export {
  StickyServicesStack as component,
  StickyServicesStack as Component,
};
export default StickyServicesStack;
