"use client";
import { RefObject } from "react";
import { ScrollTrigger, useGSAP } from "./gsap";
import { useIsland, type IslandCta } from "./store";

/** Quand la section passe au centre de l'écran, la Dynamic Island affiche son contexte et son action. */
export function useIslandZone(ref: RefObject<HTMLElement | null>, context: string, cta?: IslandCta | null) {
  useGSAP(
    () => {
      if (!ref.current) return;
      const apply = () => useIsland.getState().set({ context, cta: cta ?? null });
      ScrollTrigger.create({
        trigger: ref.current,
        start: "top 50%",
        end: "bottom 50%",
        onEnter: apply,
        onEnterBack: apply,
        onLeaveBack: () => {
          const st = useIsland.getState();
          if (st.context === context) st.set({ context: null, cta: null });
        },
      });
    },
    { dependencies: [context, cta?.label, cta?.href] },
  );
}
