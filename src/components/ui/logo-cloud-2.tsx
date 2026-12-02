import * as React from "react";
import {
  BarChart3,
  Code2,
  GitBranch,
  Layers,
  LayoutGrid,
  MousePointerClick,
  PlusIcon,
  Search,
  ShieldAlert,
} from "lucide-react";
import { cn } from "@/lib/utils";

export type CapabilityItem = {
  title: string;
  detail: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
};

export const DEFAULT_CAPABILITIES: CapabilityItem[] = [
  {
    title: "Information Architecture",
    detail: "Role-based menus & clear hierarchy",
    icon: Layers,
  },
  {
    title: "User Research & Empathy",
    detail: "Interviews, context & usability testing",
    icon: Search,
  },
  {
    title: "Journeys & Onboarding",
    detail: "Guided setup & multi-step flows",
    icon: GitBranch,
  },
  {
    title: "Interaction Design",
    detail: "Micro-states, feedback & prototyping",
    icon: MousePointerClick,
  },
  {
    title: "Design Systems",
    detail: "Tokens, variables & reusable UI",
    icon: LayoutGrid,
  },
  {
    title: "SaaS Dashboards",
    detail: "Complex tables & responsive web",
    icon: BarChart3,
  },
  {
    title: "Edge-Case Mapping",
    detail: "Empty states, swaps & fallbacks",
    icon: ShieldAlert,
  },
  {
    title: "Developer Handoff",
    detail: "Annotated specs & QA reduction",
    icon: Code2,
  },
];

type LogoCloudProps = React.ComponentProps<"div"> & {
  items?: CapabilityItem[];
};

const CELL_CLASSES = [
  "relative border-r border-b bg-secondary",
  "border-b md:border-r bg-card",
  "relative border-r border-b bg-card md:bg-secondary",
  "relative border-b bg-secondary md:bg-card",
  "relative border-r border-b bg-secondary md:border-b-0 md:bg-card",
  "border-b bg-card md:border-r md:border-b-0 md:bg-secondary",
  "border-r bg-card",
  "bg-secondary",
];

export function LogoCloud({
  items = DEFAULT_CAPABILITIES,
  className,
  ...props
}: LogoCloudProps) {
  return (
    <div
      className={cn(
        "relative grid grid-cols-2 border-x border-border md:grid-cols-4",
        className,
      )}
      {...props}
    >
      <div className="-translate-x-1/2 -top-px pointer-events-none absolute left-1/2 w-screen border-t border-border" />

      {items.slice(0, 8).map((item, idx) => {
        const Icon = item.icon;
        return (
          <LogoCard
            key={item.title}
            item={item}
            icon={<Icon className="h-5 w-5 text-[#2270c9]" strokeWidth={1.75} />}
            className={CELL_CLASSES[idx] ?? "border-r border-b bg-card"}
          >
            {idx === 0 && (
              <PlusIcon
                className="-right-[12.5px] -bottom-[12.5px] absolute z-10 size-6 text-[#111827]/45"
                strokeWidth={1}
              />
            )}
            {idx === 2 && (
              <>
                <PlusIcon
                  className="-right-[12.5px] -bottom-[12.5px] absolute z-10 size-6 text-[#111827]/45"
                  strokeWidth={1}
                />
                <PlusIcon
                  className="-bottom-[12.5px] -left-[12.5px] absolute z-10 hidden size-6 text-[#111827]/45 md:block"
                  strokeWidth={1}
                />
              </>
            )}
            {idx === 4 && (
              <PlusIcon
                className="-right-[12.5px] -bottom-[12.5px] md:-left-[12.5px] absolute z-10 size-6 text-[#111827]/45 md:hidden"
                strokeWidth={1}
              />
            )}
          </LogoCard>
        );
      })}

      <div className="-translate-x-1/2 -bottom-px pointer-events-none absolute left-1/2 w-screen border-b border-border" />
    </div>
  );
}

type LogoCardProps = React.ComponentProps<"div"> & {
  item: CapabilityItem;
  icon: React.ReactNode;
};

function LogoCard({ item, icon, className, children, ...props }: LogoCardProps) {
  return (
    <div
      className={cn(
        "group flex flex-col items-start justify-between gap-4 border-border px-5 py-7 transition-colors hover:bg-[#e9eff7]/65 md:p-7",
        className,
      )}
      {...props}
    >
      <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#111827]/10 bg-[#f7f9fc] transition-colors group-hover:border-[#2270c9]/40">
        {icon}
      </div>
      <div>
        <div className="text-sm font-semibold tracking-tight text-[#111827] sm:text-[15px]">
          {item.title}
        </div>
        <div className="mt-1 text-xs leading-relaxed text-[#5b6575]">
          {item.detail}
        </div>
      </div>
      {children}
    </div>
  );
}

export default LogoCloud;
