"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";

import { useReducedMotion } from "@/components/ui/integrations-8-utils/use-reduced-motion";
import { Icons } from "@/components/ui/integrations-8-utils/icons";

export type IntegrationItem = {
  label: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  description: string;
  detail?: string;
};

const defaultIntegrations: IntegrationItem[] = [
  {
    label: "Figma",
    icon: Icons.Figma,
    description: "Systems",
    detail: "Component libraries, Variables, Token Studio & interactive prototypes.",
  },
  {
    label: "Photoshop",
    icon: Icons.Photoshop,
    description: "Visual Craft",
    detail: "Precision masking, portrait cutouts, mockups & editorial compositing.",
  },
  {
    label: "Cursor",
    icon: Icons.Cursor,
    description: "Encode",
    detail: "Turning UX specifications directly into React, TypeScript & Tailwind code.",
  },
  {
    label: "Claude Code",
    icon: Icons.Claude,
    description: "Build",
    detail: "Full-stack AI-assisted product iteration, security fixes & live shipping.",
  },
  {
    label: "Gemini",
    icon: Icons.Gemini,
    description: "Explore",
    detail: "Rapid ideation, workflow synthesis & multimodal problem framing.",
  },
];

interface IntegrationProps {
  eyebrow?: string;
  headline?: [string, string];
  subtitle?: string;
  items?: IntegrationItem[];
}

export function Integration({
  eyebrow = "Toolset",
  headline = ["A stack built", "to ship UX."],
  subtitle = "From structuring systems in Figma and crafting visuals in Photoshop to encoding live interfaces with Cursor, Claude Code, and Gemini.",
  items = defaultIntegrations,
}: IntegrationProps) {
  const [active, setActive] = useState<number | null>(null);
  const fanRef = useRef<HTMLUListElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (active === null) return;

    function deselect(event: PointerEvent) {
      if (
        event.target instanceof Element &&
        fanRef.current?.contains(
          event.target.closest('[data-slot="integration-card"]'),
        )
      ) {
        return;
      }
      setActive(null);
    }

    document.addEventListener("pointerdown", deselect);
    return () => document.removeEventListener("pointerdown", deselect);
  }, [active]);

  const activeItem = active !== null ? items[active] : null;

  return (
    <section
      aria-label={eyebrow}
      className="@container mx-auto flex w-full max-w-6xl flex-col items-center gap-10 px-4 py-20 sm:px-6 lg:py-28"
    >
      <header className="flex max-w-xl flex-col items-center gap-4 text-center">
        <p className="font-mono-ed text-[11px] font-medium tracking-[0.22em] text-[#2270c9] uppercase">
          {eyebrow}
        </p>
        <h2 className="font-display text-3xl font-black tracking-tight text-balance text-[#111827] sm:text-5xl">
          {headline[0]}
          <br />
          {headline[1]}
        </h2>
        <p className="min-h-[48px] text-base text-pretty text-[#5b6575]">
          {activeItem?.detail ?? subtitle}
        </p>
      </header>

      <ul
        ref={fanRef}
        aria-label="Pick a tool"
        onKeyDown={(event) => {
          if (event.key === "Escape") setActive(null);
        }}
        className="relative mt-2 mb-10 aspect-7/4 w-full max-w-4xl sm:mb-14"
      >
        {items.map(({ label, description, icon: Icon }, index) => {
          const isSelected = active === index;
          return (
            <li
              key={label}
              className="absolute top-[6%] aspect-4/5 w-[24%]"
              style={{
                left: `${6 + index * 16}%`,
                zIndex: isSelected ? 10 : 5 - Math.abs(index - 2),
              }}
            >
              <motion.button
                type="button"
                data-slot="integration-card"
                aria-label={`Select ${label}`}
                aria-pressed={isSelected}
                onClick={() =>
                  setActive((selected) => (selected === index ? null : index))
                }
                initial={false}
                animate={{
                  y: isSelected ? "-8%" : `${Math.abs(index - 2) * 32}%`,
                  rotate: isSelected ? 0 : (index - 2) * 9,
                  scale: isSelected ? 1.04 : 1,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.25,
                }}
                className={`flex size-full cursor-pointer flex-col items-center justify-between gap-1 rounded-2xl border bg-card p-2 shadow-elevated-md transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring focus-visible:outline-solid @sm:gap-3 @sm:rounded-3xl @sm:p-4 @lg:rounded-4xl @lg:p-6 ${
                  isSelected
                    ? "border-[#2270c9] ring-2 ring-[#2270c9]/20"
                    : "border-[#111827]/10 hover:border-[#2270c9]/50"
                }`}
              >
                <Icon
                  className="my-auto h-auto w-2/5 max-w-16 shrink-0"
                  aria-hidden="true"
                />
                <span className="flex flex-col items-center gap-0.5 text-center">
                  <span className="text-xs font-semibold text-[#111827] @sm:text-sm @lg:text-base">
                    {label}
                  </span>
                  <span className="font-mono-ed text-[10px] text-[#5b6575] uppercase tracking-wider @lg:text-xs">
                    {description}
                  </span>
                </span>
              </motion.button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default Integration;
