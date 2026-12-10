"use client";
import { useRef } from "react";
import { gsap, reduced, useGSAP, ScrollTrigger } from "@/lib/gsap";

/** Transition d'entrée de chaque page : un rideau noir se lève, le contenu remonte. */
export default function Template({ children }: { children: React.ReactNode }) {
  const curtain = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    if (reduced()) {
      gsap.set(curtain.current, { display: "none" });
      return;
    }
    const tl = gsap.timeline({ onComplete: () => { gsap.set(curtain.current, { display: "none" }); ScrollTrigger.refresh(); } });
    tl.to(curtain.current?.querySelector("span") ?? null, { yPercent: -120, opacity: 0, duration: 0.5, ease: "power3.in" }, 0.15)
      .to(curtain.current, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.9, ease: "expo.inOut" }, 0.2)
      .from(content.current, { y: 60, duration: 1.2, ease: "expo.out", clearProps: "transform" }, 0.5);
  });
  return (
    <>
      <div
        ref={curtain}
        aria-hidden
        className="curtain pointer-events-none fixed inset-0 z-[70] grid place-items-center bg-ink"
        style={{ clipPath: "inset(0% 0% 0% 0%)" }}
      >
        <span className="overflow-hidden font-display text-2xl tracking-[0.06em] text-white md:text-3xl">CASE D&apos;ART</span>
      </div>
      <div ref={content}>{children}</div>
    </>
  );
}
