"use client";
import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";
import { ArrowDown, ArrowUpRight } from "@phosphor-icons/react";
import { gsap, reduced, useGSAP } from "@/lib/gsap";
import { useLocale } from "@/lib/locale";
import { useIslandZone } from "@/lib/useIslandZone";
import { getArtwork, TOTAL_WORKS, CATEGORIES } from "@/lib/data";
import { PillLink, GhostLink } from "@/components/ui/Buttons";
import FavButton from "@/components/FavButton";
import Counter from "@/components/Counter";

export default function Hero() {
  const { t, locale, price } = useLocale();
  const root = useRef<HTMLElement>(null);
  useIslandZone(root, t.island.home, { label: t.island.ctaExpo, href: "/exposition" });
  const heritage = getArtwork("heritage")!;
  const dancer = getArtwork("la-danseuse")!;
  const silence = getArtwork("silence-blanc")!;

  const scrollToSteps = (e: React.MouseEvent) => {
    const el = document.getElementById("acquerir");
    if (!el) return;
    e.preventDefault();
    window.__lenis ? window.__lenis.scrollTo(el, { offset: -100, duration: 1.6 }) : el.scrollIntoView({ behavior: "smooth" });
  };

  useGSAP(
    () => {
      if (reduced()) return;
      const q = gsap.utils.selector(root);
      const tl = gsap.timeline({ delay: 0.75 });
      tl.from(q("[data-hero-eyebrow]"), { y: 20, opacity: 0, duration: 0.9, ease: "expo.out" })
        .from(q("[data-hero-word]"), { yPercent: 115, rotate: 3, duration: 1.2, ease: "expo.out", stagger: 0.06 }, 0.05)
        .from(q("[data-hero-pill]"), { width: 0, opacity: 0, duration: 1.3, ease: "expo.inOut", stagger: 0.12, clearProps: "width,opacity" }, 0.35)
        .from(q("[data-hero-pill] img"), { scale: 1.6, duration: 1.5, ease: "expo.out", stagger: 0.12 }, 0.35)
        .from(q("[data-hero-sub]"), { y: 24, opacity: 0, filter: "blur(8px)", duration: 1, ease: "power3.out" }, 0.55)
        .from(q("[data-hero-cta]"), { y: 24, opacity: 0, duration: 1, ease: "expo.out", stagger: 0.08 }, 0.7)
        .from(q("[data-hero-card]"), { yPercent: 18, opacity: 0, duration: 1.5, ease: "expo.out", stagger: { each: 0.12, from: "center" } }, 0.6)
        .from(q("[data-hero-card] img"), { scale: 1.3, duration: 1.8, ease: "expo.out", stagger: { each: 0.12, from: "center" } }, 0.6)
        .from(q("[data-hero-card] .notch"), { opacity: 0, scale: 0.5, duration: 0.7, ease: "back.out(1.7)", stagger: 0.05 }, 1.3)
        .from(q("[data-hero-strip]"), { y: 16, opacity: 0, duration: 0.9, ease: "expo.out" }, 1.4);
      // Parallaxe douce des cartes latérales
      gsap.to(q("[data-par='side']"), { yPercent: -10, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
      gsap.to(q("[data-par='mid']"), { yPercent: -4, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
      gsap.to(q("[data-hero-scroll] svg"), { y: 4, repeat: -1, yoyo: true, duration: 0.9, ease: "sine.inOut" });
    },
    { scope: root, dependencies: [locale], revertOnUpdate: true },
  );

  const words = (s: string) =>
    s.split(" ").map((w, i) => (
      <span key={i} className="inline-block overflow-hidden pb-[0.06em] align-bottom">
        <span data-hero-word className="inline-block">
          {w}
          {" "}
        </span>
      </span>
    ));
  const pill = (src: string, cls: string) => (
    <span data-hero-pill className={`relative mx-1 inline-block overflow-hidden rounded-full align-middle ${cls}`}>
      <Image src={src} alt="" fill sizes="200px" className="object-cover" priority />
    </span>
  );

  return (
    <section ref={root} className="flex flex-col items-center gap-8 px-4 pt-[100px] md:gap-14 md:pt-[124px]">
      <div className="flex max-w-[1180px] flex-col items-center gap-5 pt-2 text-center md:gap-7 md:pt-6">
        <p data-hero-eyebrow className="m-0 inline-flex items-center gap-2.5 text-[11px] uppercase tracking-[0.14em] text-muted md:text-[13px]">
          <span className="hidden h-px w-7 bg-ink md:block" />
          {t.home.eyebrow}
          <span className="hidden h-px w-7 bg-ink md:block" />
        </p>
        <h1 className="m-0 font-display text-[40px] leading-[1.12] md:text-[64px] md:leading-[1.08] lg:text-[80px]">
          {words(t.home.title1)}
          {pill("/images/regard-d-airain.jpg", "h-[40px] w-[84px] md:h-[62px] md:w-[140px] lg:h-[76px] lg:w-[170px]")}
          <br className="hidden md:block" />
          {pill("/images/monochrome-i.jpg", "h-[40px] w-[64px] md:h-[62px] md:w-[100px] lg:h-[76px] lg:w-[120px]")}
          {words(t.home.title2)}
        </h1>
        <p data-hero-sub className="m-0 max-w-[620px] text-[15px] leading-[1.6] text-muted-2 md:text-lg">
          <span className="md:hidden">{t.home.introShort}</span>
          <span className="hidden md:inline">{t.home.intro}</span>
        </p>
        <div className="flex w-full flex-wrap justify-center gap-3 md:w-auto">
          <span data-hero-cta className="w-full md:w-auto">
            <span className="md:hidden">
              <PillLink href="/exposition" full>
                {t.home.cta}
              </PillLink>
            </span>
            <span className="hidden md:inline-flex">
              <PillLink href="/exposition">{t.home.cta}</PillLink>
            </span>
          </span>
          <span data-hero-cta className="hidden md:inline-flex">
            <GhostLink href="#acquerir" onClick={scrollToSteps}>
              {t.home.howTo}
            </GhostLink>
          </span>
        </div>
      </div>

      <div className="grid w-full max-w-[1568px] grid-cols-1 items-end gap-4 md:grid-cols-[1fr_1.25fr] lg:grid-cols-[1fr_1.25fr_1fr]">
        <div data-par="side" className="hidden lg:block">
          <div data-hero-card className="group relative h-[500px] overflow-hidden rounded-[32px] bg-stone text-white">
            <Link href={`/oeuvres/${heritage.slug}`} className="absolute inset-0" aria-label={heritage.title[locale]}>
              <Image src={heritage.image} alt={heritage.title[locale]} fill sizes="33vw" className="zoom-img object-cover" priority />
            </Link>
            <span className="pointer-events-none absolute left-6 top-6 flex flex-col gap-1 [text-shadow:0_1px_12px_rgba(0,0,0,.4)]">
              <span className="text-[13px] opacity-85">{CATEGORIES[2].label[locale]}</span>
              <span className="font-display text-[26px]">{heritage.title[locale]}</span>
            </span>
            <span className="notch notch-br">
              <span className="px-2 text-[15px] font-semibold text-ink">{price(heritage.price)}</span>
              <Link href={`/oeuvres/${heritage.slug}`} aria-label={heritage.title[locale]} className="icon-btn h-[46px] w-[46px] bg-ink text-white transition-transform duration-500 group-hover:rotate-45">
                <ArrowUpRight size={18} />
              </Link>
            </span>
          </div>
        </div>
        <div data-par="mid">
          <div data-hero-card className="group relative h-[440px] overflow-hidden rounded-[28px] bg-stone md:h-[560px] md:rounded-[32px] lg:h-[600px]">
            <Link href={`/oeuvres/${dancer.slug}`} className="absolute inset-0" aria-label={dancer.title[locale]}>
              <Image src={dancer.image} alt={dancer.title[locale]} fill sizes="(min-width:1200px) 40vw, (min-width:768px) 55vw, 100vw" className="zoom-img object-cover" priority />
            </Link>
            <span className="notch notch-tl notch-sm">
              <span className="inline-flex h-9 items-center gap-2 rounded-full bg-ink px-3.5 text-xs font-semibold text-white md:h-10 md:px-4 md:text-[13px]">
                <span className="h-1.5 w-1.5 rounded-full bg-royal-2" />
                {t.nav.workOfMonth}
              </span>
            </span>
            <span className="notch notch-bl" style={{ ["--p" as string]: "12px" }}>
              <span className="flex flex-col gap-0.5 pb-1 pl-4 pr-1 md:pl-[22px]">
                <span className="font-display text-[22px] md:text-[28px]">{dancer.title[locale]}</span>
                <span className="text-[13px] text-muted md:text-sm">
                  {dancer.medium[locale]} · {price(dancer.price)}
                </span>
              </span>
              <Link href={`/oeuvres/${dancer.slug}`} aria-label={dancer.title[locale]} className="icon-btn h-11 w-11 bg-royal text-white transition-transform duration-500 group-hover:rotate-45 md:h-[54px] md:w-[54px]">
                <ArrowUpRight size={20} />
              </Link>
            </span>
          </div>
        </div>
        <div data-par="side" className="hidden md:block">
          <div data-hero-card className="group relative h-[480px] overflow-hidden rounded-[32px] bg-stone lg:h-[500px]">
            <Link href={`/oeuvres/${silence.slug}`} className="absolute inset-0" aria-label={silence.title[locale]}>
              <Image src={silence.image} alt={silence.title[locale]} fill sizes="33vw" className="zoom-img object-cover" priority />
            </Link>
            <span className="notch notch-tr">
              <FavButton slug={silence.slug} size={46} />
            </span>
            <span className="pointer-events-none absolute bottom-6 left-6 flex flex-col gap-1">
              <span className="text-[13px] text-muted-2">{CATEGORIES[0].label[locale]}</span>
              <span className="font-display text-[26px]">{silence.title[locale]}</span>
              <span className="text-[15px] font-semibold">{price(silence.price)}</span>
            </span>
          </div>
        </div>
      </div>

      <div data-hero-strip className="flex w-full max-w-[1568px] flex-wrap items-center justify-between gap-4 px-1 text-[13px] text-muted md:px-2 md:text-sm">
        <span className="flex w-full justify-between gap-8 md:w-auto md:justify-start">
          <span><Counter value={TOTAL_WORKS} className="font-semibold text-ink" /> {t.common.exhibited}</span>
          <span><Counter value={6} className="font-semibold text-ink" /> {t.common.categories}</span>
          <span><Counter value={40} className="font-semibold text-ink" /> {t.common.countries}</span>
        </span>
        <span data-hero-scroll className="hidden items-center gap-2.5 md:inline-flex">
          {t.common.scroll}
          <span className="icon-btn h-9 w-9 border border-line-2">
            <ArrowDown size={14} />
          </span>
        </span>
      </div>
    </section>
  );
}
