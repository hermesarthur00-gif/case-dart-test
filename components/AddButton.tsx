"use client";
import { useRef } from "react";
import { Check, Plus } from "@phosphor-icons/react";
import { gsap, reduced } from "@/lib/gsap";
import { useLocale } from "@/lib/locale";
import { useStore } from "@/lib/store";
import { flyTo } from "./fly";

type Props = {
  slug: string;
  image: string;
  frame?: string;
  getRect?: () => DOMRect | null;
  className?: string;
  size?: number;
  disabled?: boolean;
  tone?: "light" | "dark";
};

/** Le « + » qui ajoute à la sélection : rotation, morph en ✓, éclat, puis vol vers la barre. */
export default function AddButton({ slug, image, frame = "none", getRect, className = "", size = 46, disabled, tone = "light" }: Props) {
  const { t } = useLocale();
  const inSel = useStore((s) => s.selection.some((x) => x.slug === slug));
  const add = useStore((s) => s.add);
  const remove = useStore((s) => s.remove);
  const btn = useRef<HTMLButtonElement>(null);
  const ring = useRef<HTMLSpanElement>(null);

  const onClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (disabled) return;
    if (inSel) {
      remove(slug);
      if (!reduced()) gsap.fromTo(btn.current, { scale: 0.85 }, { scale: 1, duration: 0.6, ease: "elastic.out(1, 0.4)" });
      return;
    }
    add(slug, frame);
    if (!reduced()) {
      const tl = gsap.timeline();
      tl.to(btn.current, { scale: 0.82, duration: 0.12, ease: "power2.out" })
        .to(btn.current, { scale: 1, duration: 0.8, ease: "elastic.out(1.1, 0.35)" })
        .fromTo(btn.current?.querySelector("svg") ?? null, { rotate: -120, scale: 0.4 }, { rotate: 0, scale: 1, duration: 0.6, ease: "back.out(2)" }, 0.1)
        .fromTo(ring.current, { scale: 0.6, opacity: 0.9 }, { scale: 2.1, opacity: 0, duration: 0.7, ease: "power2.out" }, 0.05);
    }
    flyTo("bag", image, getRect ? getRect() : (btn.current?.getBoundingClientRect() ?? null));
  };

  return (
    <button
      ref={btn}
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-pressed={inSel}
      aria-label={inSel ? t.common.inSelection : t.common.addToSelection}
      className={`icon-btn relative text-white disabled:opacity-40 ${inSel ? "bg-royal" : tone === "dark" ? "bg-ink-2 hover:bg-royal" : "bg-ink hover:bg-royal"} ${className}`}
      style={{ width: size, height: size }}
    >
      <span ref={ring} aria-hidden className="pointer-events-none absolute inset-0 rounded-full border-2 border-royal opacity-0" />
      {inSel ? <Check size={size * 0.38} weight="bold" /> : <Plus size={size * 0.38} weight="regular" />}
    </button>
  );
}
