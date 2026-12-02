"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

export interface ProcessClockPhase {
  step: string;
  label: string;
  angle: number;
}

const DEFAULT_PHASES: ProcessClockPhase[] = [
  { step: "01", label: "DISCOVER", angle: 0 },
  { step: "02", label: "STRATEGIZE", angle: 90 },
  { step: "03", label: "DESIGN", angle: 180 },
  { step: "04", label: "DELIVER", angle: 270 },
];

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(cb: () => void) {
  if (typeof window === "undefined") return () => {};
  const mq = window.matchMedia(REDUCED_MOTION_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

function getReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia?.(REDUCED_MOTION_QUERY)?.matches ?? false;
}

function getServerReducedMotion() {
  return false;
}

function computeClockAngles(now: Date) {
  const ms = now.getMilliseconds();
  const sec = now.getSeconds() + ms / 1000;
  const min = now.getMinutes() + sec / 60;
  const hr = (now.getHours() % 12) + min / 60;

  return {
    secondDeg: sec * 6,
    minuteDeg: min * 6,
    hourDeg: hr * 30,
  };
}

function ProcessStageStamp({
  phase,
  onHover,
  onLeave,
}: {
  phase: ProcessClockPhase;
  onHover: () => void;
  onLeave: () => void;
}) {
  return (
    <div
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      className="flex flex-col items-center gap-2 select-none"
    >
      <span className="inline-flex items-center border-x-2 border-[#2270c9] px-2 font-mono-ed text-xs font-bold tracking-[0.14em] text-[#111827]">
        {phase.step}
      </span>
      <span className="inline-flex min-w-[144px] items-center justify-center rounded-[2px] bg-[#2270c9] px-5 py-2.5 font-display text-sm font-extrabold tracking-[0.06em] text-[#f7f9fc] uppercase shadow-[0_6px_16px_rgba(24,85,156,0.18)] transition-colors duration-200 hover:bg-[#18559c] sm:min-w-[162px] sm:px-6 sm:py-2.5 sm:text-[15px]">
        {phase.label}
      </span>
    </div>
  );
}

function PremiumClockDialSvg({
  className,
  hourDeg,
  minuteDeg,
  secondDeg,
  targetAngle,
  reducedMotion,
}: {
  className: string;
  hourDeg: number;
  minuteDeg: number;
  secondDeg: number;
  targetAngle: number | null;
  reducedMotion: boolean;
}) {
  const displayMinuteDeg = targetAngle ?? minuteDeg;

  return (
    <svg
      viewBox="0 0 320 320"
      className={className}
      role="img"
      aria-label="Process clock showing Discover, Strategize, Design, and Deliver"
    >
      <defs>
        <radialGradient id="clock-face-grad" cx="50%" cy="42%" r="60%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="72%" stopColor="#f7f9fc" />
          <stop offset="100%" stopColor="#eef4fb" />
        </radialGradient>
        <filter id="clock-bezel-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow
            dx="0"
            dy="14"
            stdDeviation="16"
            floodColor="#111827"
            floodOpacity="0.1"
          />
        </filter>
      </defs>

      {/* Outer Architectural Bezel & Elevated Dial Plate */}
      <circle
        cx="160"
        cy="160"
        r="142"
        fill="url(#clock-face-grad)"
        stroke="#111827"
        strokeOpacity="0.12"
        strokeWidth="1.5"
        filter="url(#clock-bezel-shadow)"
      />

      {/* Precision Inner Chapter Ring */}
      <circle
        cx="160"
        cy="160"
        r="130"
        fill="none"
        stroke="#2270c9"
        strokeOpacity="0.16"
        strokeWidth="1"
      />

      {/* Subtle Inner Compass Track */}
      <circle
        cx="160"
        cy="160"
        r="92"
        fill="none"
        stroke="#111827"
        strokeOpacity="0.06"
        strokeWidth="1"
        strokeDasharray="3 6"
      />

      {/* Fine Crosshair Reference Lines */}
      <line
        x1="160"
        y1="36"
        x2="160"
        y2="284"
        stroke="#2270c9"
        strokeOpacity="0.08"
        strokeWidth="1"
      />
      <line
        x1="36"
        y1="160"
        x2="284"
        y2="160"
        stroke="#2270c9"
        strokeOpacity="0.08"
        strokeWidth="1"
      />

      {/* 60 Precision Dial Ticks (Cardinal batons, Hour marks, Second ticks) */}
      {Array.from({ length: 60 }).map((_, idx) => {
        const isCardinal = idx % 15 === 0;
        const isHour = idx % 5 === 0;
        const deg = idx * 6;
        const yOuter = isCardinal ? 24 : isHour ? 26 : 29;
        const yInner = isCardinal ? 46 : isHour ? 40 : 35;

        return (
          <line
            key={deg}
            x1="160"
            y1={yOuter}
            x2="160"
            y2={yInner}
            stroke={isCardinal ? "#2270c9" : "#111827"}
            strokeOpacity={isCardinal ? 0.9 : isHour ? 0.55 : 0.2}
            strokeWidth={isCardinal ? 2.5 : isHour ? 1.6 : 1}
            strokeLinecap="round"
            transform={`rotate(${deg} 160 160)`}
          />
        );
      })}

      {/* Architectural Hour Hand (with tail counterweight) */}
      <g
        style={{
          transform: `rotate(${hourDeg}deg)`,
          transformOrigin: "160px 160px",
        }}
      >
        <polygon
          points="155,184 165,184 163.5,82 156.5,82"
          fill="#111827"
        />
      </g>

      {/* Primary Tapered Minute Hand (guides smoothly toward hovered stage) */}
      <g
        style={{
          transform: `rotate(${displayMinuteDeg}deg)`,
          transformOrigin: "160px 160px",
          transition:
            targetAngle !== null && !reducedMotion
              ? "transform 560ms cubic-bezier(0.22, 1, 0.36, 1)"
              : "none",
        }}
      >
        <polygon
          points="156.2,190 163.8,190 162.2,44 157.8,44"
          fill="#18559c"
        />
      </g>

      {/* Live Sky-Accent Sweep Second Hand with Counterweight */}
      <g
        style={{
          transform: `rotate(${secondDeg}deg)`,
          transformOrigin: "160px 160px",
        }}
      >
        <line
          x1="160"
          y1="194"
          x2="160"
          y2="38"
          stroke="#38bdf8"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle cx="160" cy="186" r="3.5" fill="#38bdf8" />
      </g>

      {/* Signature Square Cobalt Hub & Precision Center Pin */}
      <rect
        x="144"
        y="144"
        width="32"
        height="32"
        rx="4"
        fill="#2270c9"
        stroke="#18559c"
        strokeWidth="1.5"
      />
      <circle cx="160" cy="160" r="6" fill="#111827" />
      <circle cx="160" cy="160" r="2.5" fill="#f7f9fc" />
    </svg>
  );
}

export function ProcessClock({
  eyebrow = "My Process",
  title = "From First Idea to Final Experience.",
  subtitle,
  phases = DEFAULT_PHASES,
}: {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  phases?: ProcessClockPhase[];
}) {
  const [hoveredAngle, setHoveredAngle] = useState<number | null>(null);
  const [angles, setAngles] = useState(() => computeClockAngles(new Date()));
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    getServerReducedMotion
  );

  // Drive smooth live mechanical clock movement unless reduced motion is set
  useEffect(() => {
    if (reducedMotion) return;
    let frameId = 0;
    const tick = () => {
      setAngles(computeClockAngles(new Date()));
      frameId = window.requestAnimationFrame(tick);
    };
    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [reducedMotion]);

  return (
    <section
      id="process"
      className="overflow-x-clip border-t border-[#111827]/12 bg-[#e9eff7] py-12 sm:py-14 lg:flex lg:min-h-[100svh] lg:items-center lg:py-10"
    >
      <div className="ed-container w-full">
        {/* Centered Header sized to keep the full compass clock in one viewport */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2.5 font-mono-ed text-[11px] font-medium tracking-[0.2em] text-[#111827] uppercase">
            <span className="h-1.5 w-1.5 rounded-[1px] bg-[#2270c9]" />
            <span>{eyebrow}</span>
            <span className="h-1.5 w-1.5 rounded-[1px] bg-[#2270c9]" />
          </div>
          <h2 className="font-display mt-2.5 text-3xl font-black leading-[1.1] tracking-tight text-[#111827] uppercase sm:text-4xl lg:text-[42px]">
            {title}
          </h2>
          {subtitle ? (
            <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-[#5b6575]">
              {subtitle}
            </p>
          ) : null}
        </div>

        {/* Centered Desktop 12 / 3 / 6 / 9 Compass Clock */}
        <div className="mx-auto mt-6 hidden max-w-[760px] grid-cols-[1fr_auto_1fr] grid-rows-[auto_1fr_auto] items-center justify-items-center gap-x-8 gap-y-2 md:grid lg:mt-8">
          {/* 12 o'clock — 01 DISCOVER */}
          <div className="col-start-2 row-start-1">
            <ProcessStageStamp
              phase={phases[0]}
              onHover={() => setHoveredAngle(phases[0].angle)}
              onLeave={() => setHoveredAngle(null)}
            />
          </div>

          {/* 9 o'clock — 04 DELIVER */}
          <div className="col-start-1 row-start-2 justify-self-end pr-2">
            <ProcessStageStamp
              phase={phases[3]}
              onHover={() => setHoveredAngle(phases[3].angle)}
              onLeave={() => setHoveredAngle(null)}
            />
          </div>

          {/* Center Premium Dial */}
          <div className="col-start-2 row-start-2 flex items-center justify-center p-1">
            <PremiumClockDialSvg
              className="h-[248px] w-[248px] lg:h-[268px] lg:w-[268px] xl:h-[288px] xl:w-[288px]"
              hourDeg={angles.hourDeg}
              minuteDeg={angles.minuteDeg}
              secondDeg={angles.secondDeg}
              targetAngle={hoveredAngle}
              reducedMotion={reducedMotion}
            />
          </div>

          {/* 3 o'clock — 02 STRATEGIZE */}
          <div className="col-start-3 row-start-2 justify-self-start pl-2">
            <ProcessStageStamp
              phase={phases[1]}
              onHover={() => setHoveredAngle(phases[1].angle)}
              onLeave={() => setHoveredAngle(null)}
            />
          </div>

          {/* 6 o'clock — 03 DESIGN */}
          <div className="col-start-2 row-start-3">
            <ProcessStageStamp
              phase={phases[2]}
              onHover={() => setHoveredAngle(phases[2].angle)}
              onLeave={() => setHoveredAngle(null)}
            />
          </div>
        </div>

        {/* Mobile Compact Dial + 2x2 Stamps */}
        <div className="mt-8 flex flex-col items-center gap-6 md:hidden">
          <PremiumClockDialSvg
            className="h-56 w-56"
            hourDeg={angles.hourDeg}
            minuteDeg={angles.minuteDeg}
            secondDeg={angles.secondDeg}
            targetAngle={hoveredAngle}
            reducedMotion={reducedMotion}
          />

          <div className="grid w-full max-w-sm grid-cols-2 gap-4">
            {phases.map((phase) => (
              <ProcessStageStamp
                key={phase.step}
                phase={phase}
                onHover={() => setHoveredAngle(phase.angle)}
                onLeave={() => setHoveredAngle(null)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
