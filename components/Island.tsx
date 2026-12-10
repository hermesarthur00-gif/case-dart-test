"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Check, Handbag, Heart, List } from "@phosphor-icons/react";
import { gsap, ScrollTrigger, reduced, useGSAP } from "@/lib/gsap";
import { useLocale } from "@/lib/locale";
import { useIsland, useStore, type IslandCta } from "@/lib/store";
import { fmt } from "@/lib/i18n";
import { getArtwork, TOTAL_WORKS } from "@/lib/data";
import Roll from "./Roll";
import Magnetic from "./Magnetic";
import { flyTo } from "./fly";

function useRouteDefaults(): { context: string; cta: IslandCta } {
  const pathname = usePathname();
  const { t, locale, price } = useLocale();
  const count = useStore((s) => s.selection.length);
  const add = useStore((s) => s.add);
  const inSel = useStore((s) => s.selection);
  return useMemo(() => {
    const i = t.island;
    if (pathname.startsWith("/exposition"))
      return { context: fmt(i.exhibition, { n: TOTAL_WORKS }), cta: { label: fmt(i.ctaSelection, { n: count }), href: "/selection" } };
    if (pathname.startsWith("/oeuvres/")) {
      const w = getArtwork(pathname.split("/")[2] ?? "");
      if (w) {
        const has = inSel.some((x) => x.slug === w.slug);
        return {
          context: `${w.title[locale]} · ${price(w.price)}`,
          cta: has
            ? { label: i.ctaAdded, href: "/selection", done: true }
            : {
                label: i.ctaAdd,
                action: () => {
                  const img = document.querySelector<HTMLImageElement>("[data-work-image]");
                  add(w.slug);
                  flyTo("bag", w.image, img?.getBoundingClientRect() ?? null);
                },
              },
        };
      }
    }
    if (pathname === "/selection/confirmation") return { context: i.sent, cta: { label: i.ctaContinue, href: "/exposition" } };
    if (pathname.startsWith("/selection")) return { context: fmt(i.selection, { n: count }), cta: { label: i.ctaSend, href: "#demande" } };
    if (pathname.startsWith("/a-propos")) return { context: i.house, cta: { label: i.ctaVisit, href: "/contact#visite" } };
    if (pathname.startsWith("/contact")) return { context: i.contact, cta: { label: i.ctaVisit, href: "#visite" } };
    return { context: i.home, cta: { label: i.ctaExpo, href: "/exposition" } };
  }, [pathname, t, locale, price, count, inSel, add]);
}

function CtaInner({ cta, size = "lg" }: { cta: IslandCta; size?: "lg" | "sm" }) {
  return (
    <>
      <span data-cta-label className="whitespace-nowrap">{cta.label}</span>
      <span className={`icon-btn bg-white text-royal ${size === "lg" ? "h-[34px] w-[34px]" : "h-8 w-8"}`}>
        {cta.done ? <Check size={16} weight="bold" /> : <ArrowUpRight size={16} weight="bold" />}
      </span>
    </>
  );
}

function scrollToHash(href: string) {
  const el = document.querySelector(href);
  if (!el) return false;
  if (window.__lenis) window.__lenis.scrollTo(el as HTMLElement, { offset: -110, duration: 1.4 });
  else el.scrollIntoView({ behavior: "smooth" });
  return true;
}

function CtaButton({ cta, className, size }: { cta: IslandCta; className: string; size?: "lg" | "sm" }) {
  if (cta.action)
    return (
      <button type="button" onClick={cta.action} className={className}>
        <CtaInner cta={cta} size={size} />
      </button>
    );
  const href = cta.href ?? "/";
  if (href.startsWith("#"))
    return (
      <a href={href} onClick={(e) => { if (scrollToHash(href)) e.preventDefault(); }} className={className}>
        <CtaInner cta={cta} size={size} />
      </a>
    );
  return (
    <Link href={href} className={className}>
      <CtaInner cta={cta} size={size} />
    </Link>
  );
}

export default function Island() {
  const pathname = usePathname();
  const { t, locale, setLocale } = useLocale();
  const defaults = useRouteDefaults();
  const zoneContext = useIsland((s) => s.context);
  const zoneCta = useIsland((s) => s.cta);
  const setZone = useIsland((s) => s.set);
  const bump = useIsland((s) => s.bump);
  const favBump = useIsland((s) => s.favBump);
  const setMenu = useIsland((s) => s.setMenu);
  const menuOpen = useIsland((s) => s.menuOpen);
  const count = useStore((s) => s.selection.length);
  const favCount = useStore((s) => s.favorites.length);
  const [compact, setCompact] = useState(false);

  const context = zoneContext ?? defaults.context;
  const cta = zoneCta ?? defaults.cta;

  const wrap = useRef<HTMLDivElement>(null);
  const nav = useRef<HTMLElement>(null);
  const mnav = useRef<HTMLElement>(null);
  const ctxRef = useRef<HTMLSpanElement>(null);
  const mctxRef = useRef<HTMLSpanElement>(null);
  const first = useRef(true);
  const prevW = useRef<{ d: number; m: number }>({ d: 0, m: 0 });

  // Réinitialise le contexte de section à chaque changement de page
  useEffect(() => {
    setZone({ context: null, cta: null });
    setCompact(false);
  }, [pathname, setZone]);

  // Entrée de la barre au chargement
  useGSAP(() => {
    if (reduced()) return;
    gsap.fromTo(wrap.current, { y: -110, scale: 0.86, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 1.3, ease: "expo.out", delay: 0.25 });
  });

  // Se compacte quand on descend, revient quand on remonte
  useGSAP(() => {
    const st = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        const y = self.scroll();
        if (y < 160) setCompact(false);
        else if (self.direction === 1 && self.getVelocity() > 60) setCompact(true);
        else if (self.direction === -1 && self.getVelocity() < -60) setCompact(false);
      },
    });
    return () => st.kill();
  });

  // Morphing de largeur à chaque changement de contenu
  useLayoutEffect(() => {
    const morph = (el: HTMLElement | null, key: "d" | "m") => {
      if (!el || el.offsetParent === null) return;
      const from = prevW.current[key] || el.offsetWidth;
      gsap.killTweensOf(el, "width");
      el.style.width = "auto";
      const to = el.offsetWidth;
      prevW.current[key] = to;
      if (first.current || reduced() || Math.abs(from - to) < 1) return;
      gsap.fromTo(el, { width: from }, { width: to, duration: 0.75, ease: "expo.out", onComplete: () => { el.style.width = "auto"; } });
    };
    morph(nav.current, "d");
    morph(mnav.current, "m");
    if (!first.current && !reduced()) {
      [ctxRef.current, mctxRef.current].forEach((el) => el && gsap.fromTo(el, { y: 10, opacity: 0, filter: "blur(6px)" }, { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.6, ease: "expo.out" }));
      document.querySelectorAll<HTMLElement>("[data-island] [data-cta-label]").forEach((el) =>
        gsap.fromTo(el, { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, ease: "expo.out", delay: 0.05 }),
      );
    }
    first.current = false;
  }, [context, cta.label, compact, locale, count]);

  // Réaction à l'ajout dans la sélection
  useEffect(() => {
    if (!bump || reduced()) return;
    const tl = gsap.timeline();
    tl.fromTo(wrap.current, { scale: 1 }, { scale: 1.055, duration: 0.18, ease: "power2.out" })
      .to(wrap.current, { scale: 1, duration: 0.9, ease: "elastic.out(1, 0.35)" });
    document.querySelectorAll<HTMLElement>("[data-fly-target='bag']").forEach((el) => {
      gsap.timeline()
        .to(el, { backgroundColor: "#2340D8", duration: 0.15 })
        .fromTo(el.querySelector("svg"), { rotate: 0 }, { keyframes: { rotate: [-18, 14, -8, 0] }, duration: 0.6, ease: "power2.out" }, 0)
        .to(el, { backgroundColor: el.dataset.bg ?? "#1C1C1C", duration: 0.6, delay: 0.5 });
    });
  }, [bump]);

  useEffect(() => {
    if (!favBump || reduced()) return;
    document.querySelectorAll<HTMLElement>("[data-fly-target='fav']").forEach((el) => {
      gsap.fromTo(el, { scale: 1 }, { keyframes: { scale: [1.25, 0.92, 1] }, duration: 0.6, ease: "power2.out" });
    });
  }, [favBump]);

  const other = locale === "fr" ? "en" : "fr";
  const switchLang = () => setLocale(other);

  return (
    <div className={`pointer-events-none fixed inset-x-0 top-3.5 z-50 flex justify-center transition-opacity duration-300 md:top-5 ${menuOpen ? "opacity-0" : ""}`}>
    <div ref={wrap} data-island className={menuOpen ? "pointer-events-none" : "pointer-events-auto"}>
      {/* Desktop & tablette */}
      <nav
        ref={nav}
        aria-label="Navigation principale"
        className="hidden h-[60px] items-center gap-1.5 overflow-hidden rounded-full bg-ink py-1.5 pl-6 pr-1.5 text-white shadow-[0_18px_40px_rgba(14,14,14,0.22)] md:flex"
      >
        <Link href="/" className="whitespace-nowrap font-display text-[19px] tracking-[0.04em] text-white">
          CASE D&apos;ART
        </Link>
        {!compact && (
          <>
            <span aria-hidden className="ml-3.5 mr-3 hidden h-[22px] w-px bg-ink-3 lg:block" />
            <span ref={ctxRef} className="hidden items-center gap-2 whitespace-nowrap pr-2.5 text-[13px] text-mute-dark-2 lg:inline-flex">
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-royal-2" />
              {context}
            </span>
          </>
        )}
        <span className={compact ? "ml-3" : "ml-2 lg:ml-0"} />
        <Magnetic>
          <button type="button" aria-label={t.nav.openMenu} onClick={() => setMenu(true)} className="icon-btn h-[46px] w-[46px] bg-ink-2 text-white hover:bg-ink-3">
            <List size={18} weight="light" />
          </button>
        </Magnetic>
        {!compact && (
          <Magnetic>
            <Link
              href="/selection?tab=favoris"
              aria-label={`${t.nav.favorites}, ${favCount}`}
              data-fly-target="fav"
              className="icon-btn relative h-[46px] w-[46px] bg-ink-2 text-white hover:bg-ink-3"
            >
              <Heart size={18} weight={favCount ? "fill" : "light"} />
              {favCount > 0 && <span className="absolute right-2 top-[7px] h-[7px] w-[7px] rounded-full bg-white" />}
            </Link>
          </Magnetic>
        )}
        <Magnetic>
          <Link
            href="/selection"
            aria-label={`${t.nav.selection}, ${count}`}
            data-fly-target="bag"
            data-bg="#1C1C1C"
            className="inline-flex h-[46px] items-center gap-2 rounded-full bg-ink-2 pl-[13px] pr-3.5 text-[13px] font-semibold text-white"
          >
            <Handbag size={18} weight="light" />
            <Roll value={count} />
          </Link>
        </Magnetic>
        {!compact && (
          <button
            type="button"
            onClick={switchLang}
            aria-label={t.nav.switchLang}
            className="hidden h-[46px] items-center gap-1.5 whitespace-nowrap rounded-full border border-[#333] px-3.5 text-[13px] font-semibold text-white transition-colors hover:border-white lg:inline-flex"
          >
            <Roll value={locale === "fr" ? "FR" : "EN"} />
            <span className="text-[#6f6f6c]">/</span>
            <Roll value={locale === "fr" ? "€" : "$"} />
          </button>
        )}
        <Magnetic strength={0.18}>
          <CtaButton
            cta={cta}
            className={`ml-1 inline-flex h-12 items-center gap-3 whitespace-nowrap rounded-full pl-5 pr-2 text-sm font-semibold text-white transition-colors ${cta.done ? "bg-ink-3" : "bg-royal hover:bg-[#1a33c0]"}`}
          />
        </Magnetic>
      </nav>

      {/* Mobile */}
      <nav
        ref={mnav}
        aria-label="Navigation principale"
        className="flex h-[54px] items-center gap-1.5 overflow-hidden rounded-full bg-ink py-[5px] pl-[18px] pr-[5px] text-white shadow-[0_14px_30px_rgba(14,14,14,0.22)] md:hidden"
      >
        <Link href="/" className="mr-2 whitespace-nowrap font-display text-base tracking-[0.04em] text-white">
          CASE D&apos;ART
        </Link>
        {!compact && (
          <span ref={mctxRef} className="mr-1 inline-flex max-w-[118px] items-center gap-1.5 truncate whitespace-nowrap text-xs text-mute-dark-2">
            <span aria-hidden className="h-[5px] w-[5px] flex-none rounded-full bg-royal-2" />
            <span className="truncate">{context}</span>
          </span>
        )}
        <Link
          href="/selection"
          aria-label={`${t.nav.selection}, ${count}`}
          data-fly-target="bag"
          data-bg="#1C1C1C"
          className="icon-btn relative h-11 w-11 bg-ink-2 text-white"
        >
          <Handbag size={18} weight="light" />
          <span className="absolute -right-0.5 top-1 grid h-4 min-w-4 place-items-center rounded-full bg-royal px-1 text-[10px] font-bold">
            <Roll value={count} />
          </span>
        </Link>
        <button type="button" aria-label={t.nav.openMenu} onClick={() => setMenu(true)} className="icon-btn h-11 w-11 bg-royal text-white">
          <List size={18} weight="regular" />
        </button>
      </nav>
    </div>
    </div>
  );
}
