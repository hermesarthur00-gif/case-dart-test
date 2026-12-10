"use client";
import { useRef } from "react";
import { Heart } from "@phosphor-icons/react";
import { gsap, reduced } from "@/lib/gsap";
import { useLocale } from "@/lib/locale";
import { useStore } from "@/lib/store";
import { flyTo } from "./fly";

/** Cœur qui se remplit avec un éclat de particules. */
export default function FavButton({ slug, className = "", size = 40, tone = "light" }: { slug: string; className?: string; size?: number; tone?: "light" | "dark" }) {
  const { t } = useLocale();
  const fav = useStore((s) => s.favorites.includes(slug));
  const toggle = useStore((s) => s.toggleFav);
  const ref = useRef<HTMLButtonElement>(null);
  const burst = useRef<HTMLSpanElement>(null);

  const onClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggle(slug);
    if (reduced()) return;
    const svg = ref.current?.querySelector("svg");
    if (!fav) {
      gsap.fromTo(svg ?? null, { scale: 0.4 }, { scale: 1, duration: 0.7, ease: "elastic.out(1.2, 0.4)" });
      const dots = burst.current?.children ?? [];
      Array.from(dots).forEach((d, i) => {
        const a = (i / 8) * Math.PI * 2;
        gsap.fromTo(d, { x: 0, y: 0, scale: 1, opacity: 1 }, { x: Math.cos(a) * size * 0.75, y: Math.sin(a) * size * 0.75, scale: 0, opacity: 0, duration: 0.65, ease: "power3.out" });
      });
      flyTo("fav", null, null);
    } else {
      gsap.fromTo(svg ?? null, { scale: 0.7 }, { scale: 1, duration: 0.5, ease: "back.out(2)" });
    }
  };

  const base = tone === "dark" ? "bg-ink-2 text-white hover:bg-ink-3" : "bg-paper/90 text-ink backdrop-blur hover:bg-white";
  return (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      aria-pressed={fav}
      aria-label={fav ? t.common.removeFavorite : t.common.addFavorite}
      className={`icon-btn relative ${base} ${className}`}
      style={{ width: size, height: size }}
    >
      <span ref={burst} aria-hidden className="pointer-events-none absolute inset-0 grid place-items-center">
        {Array.from({ length: 8 }).map((_, i) => (
          <span key={i} className="absolute h-1.5 w-1.5 rounded-full bg-royal opacity-0" />
        ))}
      </span>
      <Heart size={size * 0.43} weight={fav ? "fill" : "light"} className={fav ? "text-royal" : ""} />
    </button>
  );
}
