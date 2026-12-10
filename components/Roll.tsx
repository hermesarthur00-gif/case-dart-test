"use client";
import { useLayoutEffect, useRef, useState } from "react";
import { gsap, reduced } from "@/lib/gsap";

/** Valeur qui défile verticalement à chaque changement (compteur, prix). */
export default function Roll({ value, className = "" }: { value: string | number; className?: string }) {
  const [items, setItems] = useState<{ v: string; k: number }[]>([{ v: String(value), k: 0 }]);
  const box = useRef<HTMLSpanElement>(null);
  const prev = useRef(String(value));
  const key = useRef(0);
  const dir = useRef(1);

  useLayoutEffect(() => {
    const v = String(value);
    if (v === prev.current) return;
    const a = parseFloat(prev.current.replace(/[^\d.]/g, "")) || 0;
    const b = parseFloat(v.replace(/[^\d.]/g, "")) || 0;
    dir.current = b >= a ? 1 : -1;
    prev.current = v;
    key.current += 1;
    setItems((it) => [it[it.length - 1], { v, k: key.current }]);
  }, [value]);

  useLayoutEffect(() => {
    const el = box.current;
    if (!el || items.length < 2) return;
    const [out, inn] = Array.from(el.children) as HTMLElement[];
    if (reduced()) {
      setItems([items[1]]);
      return;
    }
    const d = dir.current;
    gsap.set(el, { width: Math.max(out.offsetWidth, 1) });
    const tl = gsap.timeline({ onComplete: () => { setItems((it) => [it[it.length - 1]]); gsap.set(el, { clearProps: "width" }); } });
    tl.to(out, { yPercent: -110 * d, opacity: 0, filter: "blur(4px)", duration: 0.45, ease: "power3.in" })
      .fromTo(inn, { yPercent: 110 * d, opacity: 0, filter: "blur(4px)" }, { yPercent: 0, opacity: 1, filter: "blur(0px)", duration: 0.6, ease: "expo.out" }, 0.18)
      .to(el, { width: inn.offsetWidth, duration: 0.5, ease: "expo.out" }, 0.1);
  }, [items]);

  return (
    <span ref={box} className={`relative inline-grid overflow-hidden align-bottom ${className}`} style={{ gridTemplateAreas: "'a'" }}>
      {items.map((it) => (
        <span key={it.k} style={{ gridArea: "a", whiteSpace: "nowrap" }}>
          {it.v}
        </span>
      ))}
    </span>
  );
}
