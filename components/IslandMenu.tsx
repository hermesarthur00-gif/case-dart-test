"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, X } from "@phosphor-icons/react";
import { gsap, reduced } from "@/lib/gsap";
import { useLocale } from "@/lib/locale";
import { useIsland, useStore } from "@/lib/store";
import { getArtwork, TOTAL_WORKS } from "@/lib/data";

export default function IslandMenu() {
  const open = useIsland((s) => s.menuOpen);
  const setMenu = useIsland((s) => s.setMenu);
  const { t, locale, setLocale } = useLocale();
  const pathname = usePathname();
  const count = useStore((s) => s.selection.length);
  const favs = useStore((s) => s.favorites.length);
  const [mounted, setMounted] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const backdrop = useRef<HTMLDivElement>(null);
  const featured = getArtwork("sentinelle")!;

  useEffect(() => {
    if (open) setMounted(true);
  }, [open]);

  useEffect(() => {
    setMenu(false);
  }, [pathname, setMenu]);

  // Ouverture : le panneau naît de la pilule
  useEffect(() => {
    if (!mounted || !panel.current) return;
    const p = panel.current;
    const items = p.querySelectorAll("[data-menu-item]");
    if (open) {
      window.__lenis?.stop();
      const isl = document.querySelector<HTMLElement>("[data-island] nav:not([hidden])");
      const navs = Array.from(document.querySelectorAll<HTMLElement>("[data-island] nav")).filter((n) => n.offsetParent !== null);
      const from = (navs[0] ?? isl)?.getBoundingClientRect();
      if (reduced() || !from) {
        gsap.set(p, { opacity: 1 });
        gsap.set(items, { opacity: 1, y: 0 });
        return;
      }
      const to = p.getBoundingClientRect();
      gsap.set(p, { transformOrigin: "50% 0%" });
      const tl = gsap.timeline();
      tl.fromTo(backdrop.current, { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power2.out" }, 0)
        .fromTo(
          p,
          { clipPath: `inset(0px ${(to.width - from.width) / 2}px ${to.height - from.height}px ${(to.width - from.width) / 2}px round 999px)`, opacity: 1 },
          { clipPath: "inset(0px 0px 0px 0px round 36px)", duration: 0.85, ease: "expo.inOut" },
          0,
        )
        .fromTo(items, { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.05, ease: "expo.out" }, 0.38);
    } else {
      window.__lenis?.start();
      if (reduced()) {
        setMounted(false);
        return;
      }
      const tl = gsap.timeline({ onComplete: () => setMounted(false) });
      tl.to(items, { y: -16, opacity: 0, duration: 0.25, stagger: 0.02, ease: "power2.in" })
        .to(p, { clipPath: "inset(0px 40% 92% 40% round 999px)", duration: 0.55, ease: "expo.inOut" }, 0.1)
        .to(backdrop.current, { opacity: 0, duration: 0.4 }, 0.2);
    }
  }, [open, mounted]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, setMenu]);

  if (!mounted) return null;
  const links = [
    { href: "/", label: t.nav.home, meta: null },
    { href: "/exposition", label: t.nav.exhibition, meta: String(TOTAL_WORKS) },
    { href: "/a-propos", label: t.nav.house, meta: null },
    { href: "/contact", label: t.nav.contact, meta: null },
  ];
  const isActive = (h: string) => (h === "/" ? pathname === "/" : pathname.startsWith(h));

  return (
    <div className="fixed inset-0 z-[60]" role="dialog" aria-modal="true" aria-label="Menu">
      <div ref={backdrop} className="absolute inset-0 bg-paper/60 backdrop-blur-md" onClick={() => setMenu(false)} />
      <div className="pointer-events-none absolute inset-x-3 top-3 flex justify-center md:top-5">
        <div
          ref={panel}
          className="pointer-events-auto w-full max-w-[920px] rounded-[34px] bg-ink p-[14px] text-white opacity-0 shadow-[0_30px_80px_rgba(14,14,14,0.35)] md:rounded-[36px]"
        >
          <div className="grid gap-[14px] md:grid-cols-[1fr_300px]">
            <div className="flex flex-col gap-5 px-2 pb-1 pt-1.5 md:px-3.5 md:pt-2.5">
              <div className="flex items-center justify-between" data-menu-item>
                <span className="font-display text-lg tracking-[0.04em] md:text-[19px]">CASE D&apos;ART</span>
                <button type="button" onClick={() => setMenu(false)} aria-label={t.nav.closeMenu} className="icon-btn h-11 w-11 bg-ink-2 hover:bg-ink-3 md:h-[46px] md:w-[46px]">
                  <X size={16} weight="bold" />
                </button>
              </div>
              <nav className="flex flex-col">
                {links.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    data-menu-item
                    onClick={() => setMenu(false)}
                    className="group flex items-center justify-between border-b border-[#222] py-3 font-display text-[30px] leading-[1.15] text-white transition-colors last:border-0 hover:text-[#8FA2FF] md:border-0 md:py-0.5 md:text-[44px]"
                  >
                    <span className="inline-block transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-x-2">{l.label}</span>
                    {isActive(l.href) ? (
                      <span className="h-2 w-2 rounded-full bg-royal-2" />
                    ) : l.meta ? (
                      <span className="font-sans text-[13px] text-mute-dark">{l.meta}</span>
                    ) : null}
                  </Link>
                ))}
              </nav>
              <div className="grid grid-cols-2 gap-2 md:hidden" data-menu-item>
                <Link href="/selection" onClick={() => setMenu(false)} className="flex h-16 items-center justify-between rounded-[20px] bg-ink-2 px-4 text-sm font-semibold">
                  {t.nav.selection}
                  <span className="grid h-6 min-w-6 place-items-center rounded-full bg-royal px-1.5 text-xs">{count}</span>
                </Link>
                <Link href="/selection?tab=favoris" onClick={() => setMenu(false)} className="flex h-16 items-center justify-between rounded-[20px] bg-ink-2 px-4 text-sm font-semibold">
                  {t.nav.favorites}
                  <span className="grid h-6 min-w-6 place-items-center rounded-full bg-white px-1.5 text-xs text-ink">{favs}</span>
                </Link>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3" data-menu-item>
                <span className="text-[13px] text-mute-dark md:hidden">{t.nav.langCurrency}</span>
                <span className="inline-flex rounded-full bg-ink-2 p-1">
                  {(["fr", "en"] as const).map((l) => (
                    <button
                      key={l}
                      type="button"
                      onClick={() => setLocale(l)}
                      aria-pressed={locale === l}
                      className={`h-9 rounded-full px-3.5 text-[13px] font-semibold transition-colors duration-300 ${locale === l ? "bg-white text-ink" : "text-mute-dark-2 hover:text-white"}`}
                    >
                      {l === "fr" ? "FR · €" : "EN · $"}
                    </button>
                  ))}
                </span>
                <span className="hidden text-[13px] text-mute-dark md:inline">{t.nav.hours}</span>
              </div>
              <Link
                href="/contact#visite"
                onClick={() => setMenu(false)}
                data-menu-item
                className="flex h-14 items-center justify-between rounded-full bg-royal pl-[22px] pr-[7px] text-[15px] font-semibold md:hidden"
              >
                {t.nav.bookVisit}
                <span className="icon-btn h-[42px] w-[42px] bg-white text-royal">
                  <ArrowUpRight size={16} weight="bold" />
                </span>
              </Link>
            </div>
            <Link
              href={`/oeuvres/${featured.slug}`}
              onClick={() => setMenu(false)}
              data-menu-item
              className="group relative hidden min-h-[330px] overflow-hidden rounded-[26px] md:block"
            >
              <Image src={featured.image} alt={featured.title[locale]} fill sizes="300px" className="zoom-img object-cover" />
              <span className="absolute inset-x-0 bottom-0 flex flex-col gap-0.5 bg-gradient-to-t from-black/75 to-transparent p-[18px]">
                <span className="text-xs text-white/80">{t.nav.workOfMonth}</span>
                <span className="font-display text-2xl">{featured.title[locale]}</span>
              </span>
              <span className="notch notch-tr" style={{ ["--bg" as string]: "#0E0E0E" }}>
                <span className="icon-btn h-11 w-11 bg-royal text-white transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight size={16} weight="bold" />
                </span>
              </span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
