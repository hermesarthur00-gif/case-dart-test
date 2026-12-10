"use client";
import { SplitReveal } from "@/components/Reveal";

export function Eyebrow({ children, dark = false, className = "" }: { children: React.ReactNode; dark?: boolean; className?: string }) {
  return (
    <p className={`m-0 text-[11px] uppercase tracking-[0.14em] md:text-[13px] ${dark ? "text-mute-dark" : "text-muted"} ${className}`}>{children}</p>
  );
}

export function SectionHead({
  eyebrow,
  title,
  right,
  dark = false,
  className = "",
}: {
  eyebrow: string;
  title: string;
  right?: React.ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={`flex flex-wrap items-end justify-between gap-x-6 gap-y-4 ${className}`}>
      <div className="flex max-w-[760px] flex-col gap-2.5 md:gap-3.5">
        <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
        <SplitReveal as="h2" className="m-0 font-display text-[32px] leading-[1.08] md:text-[44px] lg:text-[52px] lg:leading-[1.05]">
          {title}
        </SplitReveal>
      </div>
      {right}
    </div>
  );
}
