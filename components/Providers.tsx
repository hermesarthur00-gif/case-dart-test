"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { LocaleProvider } from "@/lib/locale";
import { useStore } from "@/lib/store";
import { gsap, ScrollTrigger, reduced } from "@/lib/gsap";
import type { Locale } from "@/lib/data";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

function SmoothScroll() {
  const pathname = usePathname();
  useEffect(() => {
    if (reduced()) return;
    const lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), touchMultiplier: 1.4 });
    window.__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      window.__lenis = undefined;
    };
  }, []);
  useEffect(() => {
    window.__lenis?.scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 120);
    return () => window.clearTimeout(id);
  }, [pathname]);
  return null;
}

function Hydrate() {
  useEffect(() => {
    useStore.persist.rehydrate();
  }, []);
  return null;
}

export default function Providers({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <LocaleProvider initial={locale}>
      <Hydrate />
      <SmoothScroll />
      {children}
    </LocaleProvider>
  );
}
