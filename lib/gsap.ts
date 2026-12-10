"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { Flip } from "gsap/Flip";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, Flip, useGSAP);
  gsap.defaults({ ease: "power3.out", duration: 0.9 });
}

/**
 * Les animations font partie de l'expérience : elles restent actives même quand le système
 * demande de réduire les mouvements (réglage souvent coupé par défaut sous Windows).
 * Passer FORCE_REDUCED à true pour respecter ce réglage.
 */
const FORCE_REDUCED = false;
export const reduced = () =>
  FORCE_REDUCED && typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export { gsap, ScrollTrigger, SplitText, Flip, useGSAP };
