"use client";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react";
import Magnetic from "@/components/Magnetic";

type Base = { href: string; children: React.ReactNode; className?: string; onClick?: (e: React.MouseEvent) => void };

/** Bouton pilule avec pastille d'icône : la flèche pivote au survol. */
export function PillLink({ href, children, className = "", tone = "ink", icon = "up", full = false, onClick }: Base & { tone?: "ink" | "royal" | "white"; icon?: "up" | "right"; full?: boolean }) {
  const tones = {
    ink: "bg-ink text-white hover:bg-[#1f1f1f]",
    royal: "bg-royal text-white hover:bg-[#1a33c0]",
    white: "bg-white text-ink hover:bg-paper",
  }[tone];
  const dot = { ink: "bg-royal text-white", royal: "bg-white text-royal", white: "bg-royal text-white" }[tone];
  const Icon = icon === "up" ? ArrowUpRight : ArrowRight;
  const inner = (
    <Link
      href={href}
      onClick={onClick}
      className={`group/pill inline-flex h-[54px] items-center gap-4 rounded-full pl-6 pr-[7px] text-[15px] font-semibold transition-colors duration-300 md:h-14 md:pl-[26px] md:pr-2 ${full ? "w-full justify-between" : ""} ${tones} ${className}`}
    >
      {children}
      <span className={`icon-btn h-10 w-10 ${dot} transition-transform duration-500 ease-[var(--ease-expo)] group-hover/pill:rotate-45 md:h-[42px] md:w-[42px]`}>
        <Icon size={16} weight="bold" />
      </span>
    </Link>
  );
  return full ? inner : <Magnetic strength={0.2}>{inner}</Magnetic>;
}

export function GhostLink({ href, children, className = "", onClick }: Base) {
  return (
    <Magnetic strength={0.2}>
      <Link
        href={href}
        onClick={onClick}
        className={`inline-flex h-[54px] items-center rounded-full border border-line-2 px-6 text-[15px] font-semibold transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-white md:h-14 md:px-[26px] ${className}`}
      >
        {children}
      </Link>
    </Magnetic>
  );
}

export function ArrowLink({ href, children, className = "" }: Base) {
  return (
    <Link href={href} className={`group/al inline-flex items-center gap-2.5 text-[15px] font-semibold ${className}`}>
      <span className="ulink">{children}</span>
      <span className="icon-btn h-10 w-10 bg-ink text-white transition-transform duration-500 ease-[var(--ease-expo)] group-hover/al:translate-x-1">
        <ArrowRight size={16} weight="bold" />
      </span>
    </Link>
  );
}
