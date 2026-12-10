"use client";
import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import { gsap, reduced } from "@/lib/gsap";
import { FRAMES } from "@/lib/data";

/** Œuvre dans son cadre : chaque changement de finition est animé (épaisseur, couleur, passe-partout). */
export default function FramedArt({ src, alt, frame, className = "", ratio = "4 / 5", imgRef }: { src: string; alt: string; frame: number; className?: string; ratio?: string; imgRef?: React.Ref<HTMLImageElement> }) {
  const box = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const f = FRAMES[frame];
    const none = f.key === "none";
    const w = el.offsetWidth;
    const border = none ? 0 : Math.round(w * 0.047);
    const pad = none ? 0 : Math.round(w * 0.066);
    const props = {
      borderWidth: border,
      padding: pad,
      borderColor: none ? "rgba(0,0,0,0)" : f.color,
      backgroundColor: none ? "rgba(255,255,255,0)" : f.mat,
      boxShadow: none ? "0 30px 60px rgba(14,14,14,0.22)" : "0 40px 70px rgba(14,14,14,0.28), 0 6px 14px rgba(14,14,14,0.15)",
    };
    if (first.current || reduced()) {
      gsap.set(el, props);
      first.current = false;
      return;
    }
    gsap.to(el, { ...props, duration: 0.8, ease: "expo.out" });
    gsap.fromTo(el, { scale: 0.97 }, { scale: 1, duration: 0.9, ease: "elastic.out(1, 0.5)" });
  }, [frame]);
  return (
    <div ref={box} className={`relative box-content border-solid ${className}`}>
      <div className="relative w-full" style={{ aspectRatio: ratio }}>
        <Image ref={imgRef} data-work-image src={src} alt={alt} fill sizes="(min-width:768px) 420px, 60vw" className="object-cover" />
      </div>
    </div>
  );
}
