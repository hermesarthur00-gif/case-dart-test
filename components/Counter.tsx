"use client";
import { useRef } from "react";
import { gsap, reduced, useGSAP } from "@/lib/gsap";

/** Nombre qui compte de 0 à sa valeur quand il apparaît. */
export default function Counter({ value, className = "" }: { value: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useGSAP(() => {
    const el = ref.current;
    if (!el || reduced()) return;
    const o = { v: 0 };
    gsap.to(o, {
      v: value,
      duration: 1.8,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 92%", once: true },
      onUpdate: () => { el.textContent = Math.round(o.v).toString(); },
    });
  }, { dependencies: [value] });
  return <span ref={ref} className={className}>{value}</span>;
}
