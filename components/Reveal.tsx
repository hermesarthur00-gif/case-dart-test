"use client";
import { createElement, useRef, type ElementType } from "react";
import { gsap, SplitText, ScrollTrigger, reduced, useGSAP } from "@/lib/gsap";
import { useLocale } from "@/lib/locale";

type SplitProps = {
  as?: ElementType;
  children: React.ReactNode;
  className?: string;
  type?: "words" | "lines";
  delay?: number;
  immediate?: boolean;
  id?: string;
};

/** Titre révélé mot par mot (ou ligne par ligne), masqué, au scroll. */
export function SplitReveal({ as = "h2", children, className = "", type = "words", delay = 0, immediate = false, id }: SplitProps) {
  const ref = useRef<HTMLElement>(null);
  const { locale } = useLocale();
  useGSAP(
    () => {
      const el = ref.current;
      if (!el || reduced()) return;
      let split: SplitText | null = null;
      let tween: gsap.core.Tween | null = null;
      const run = () => {
        split = SplitText.create(el, {
          type: type === "words" ? "lines,words" : "lines",
          mask: "lines",
          linesClass: "split-line",
          autoSplit: true,
          onSplit: (self) => {
            const targets = type === "words" ? self.words : self.lines;
            tween = gsap.from(targets, {
              yPercent: 115,
              rotate: type === "words" ? 4 : 0,
              duration: 1.1,
              ease: "expo.out",
              stagger: type === "words" ? 0.055 : 0.09,
              delay,
              scrollTrigger: immediate ? undefined : { trigger: el, start: "top 88%", once: true },
            });
            return tween;
          },
        });
      };
      document.fonts?.ready ? document.fonts.ready.then(run) : run();
      return () => {
        tween?.kill();
        split?.revert();
      };
    },
    { dependencies: [locale], revertOnUpdate: true },
  );
  return createElement(as, { ref, className, id, key: locale }, children);
}

/** Paragraphe révélé ligne par ligne, avec un léger flou. */
export function TextReveal({ as = "p", children, className = "", delay = 0, immediate = false }: SplitProps) {
  const ref = useRef<HTMLElement>(null);
  const { locale } = useLocale();
  useGSAP(
    () => {
      const el = ref.current;
      if (!el || reduced()) return;
      let split: SplitText | null = null;
      const run = () => {
        split = SplitText.create(el, {
          type: "lines",
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.lines, {
              y: 18,
              opacity: 0,
              filter: "blur(8px)",
              duration: 1,
              ease: "power3.out",
              stagger: 0.08,
              delay,
              scrollTrigger: immediate ? undefined : { trigger: el, start: "top 90%", once: true },
            }),
        });
      };
      document.fonts?.ready ? document.fonts.ready.then(run) : run();
      return () => split?.revert();
    },
    { dependencies: [locale], revertOnUpdate: true },
  );
  return createElement(as, { ref, className, key: locale }, children);
}

/** Groupe d'éléments qui apparaissent en cascade : ajoutez data-reveal aux enfants. */
export function Reveal({
  children,
  className = "",
  y = 40,
  stagger = 0.08,
  start = "top 85%",
  as = "div",
  delay = 0,
  id,
}: {
  children: React.ReactNode;
  className?: string;
  y?: number;
  stagger?: number;
  start?: string;
  as?: ElementType;
  delay?: number;
  id?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    const el = ref.current;
    if (!el || reduced()) return;
    const items = el.querySelectorAll("[data-reveal]");
    const targets = items.length ? items : [el];
    gsap.from(targets, { y, opacity: 0, duration: 1.1, ease: "expo.out", stagger, delay, scrollTrigger: { trigger: el, start, once: true } });
  });
  return createElement(as, { ref, className, id }, children);
}

/** Masque d'image qui s'ouvre avec un léger dézoom. Le parent doit avoir overflow hidden. */
export function useImageReveal(scope: React.RefObject<HTMLElement | null>, selector = "[data-img-reveal]") {
  useGSAP(
    () => {
      if (!scope.current || reduced()) return;
      scope.current.querySelectorAll<HTMLElement>(selector).forEach((box) => {
        const img = box.querySelector("img");
        const tl = gsap.timeline({ scrollTrigger: { trigger: box, start: "top 90%", once: true } });
        tl.fromTo(box, { clipPath: "inset(18% 8% 0% 8% round 32px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 1.4, ease: "expo.out" });
        if (img) tl.fromTo(img, { scale: 1.25 }, { scale: 1, duration: 1.6, ease: "expo.out" }, 0);
        tl.from(box.querySelectorAll(".notch"), { opacity: 0, scale: 0.6, transformOrigin: "100% 100%", duration: 0.7, ease: "back.out(1.6)", stagger: 0.08 }, 0.5);
      });
    },
    { scope },
  );
}

export function refresh() {
  ScrollTrigger.refresh();
}
