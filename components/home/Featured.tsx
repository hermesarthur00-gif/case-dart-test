"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { gsap, reduced, useGSAP } from "@/lib/gsap";
import { useLocale } from "@/lib/locale";
import { useIslandZone } from "@/lib/useIslandZone";
import { getArtwork, catLabel } from "@/lib/data";
import { fmt } from "@/lib/i18n";
import { Eyebrow } from "@/components/ui/Section";
import { SplitReveal, TextReveal } from "@/components/Reveal";
import { PillLink } from "@/components/ui/Buttons";
import FavButton from "@/components/FavButton";
import AddButton from "@/components/AddButton";

const VIEWS = [
  { src: "/images/sentinelle.jpg", pos: "50% 50%", scale: 1 },
  { src: "/images/sentinelle.jpg", pos: "50% 30%", scale: 2 },
  { src: "/images/gallery-salon.jpg", pos: "50% 50%", scale: 1 },
];

export default function Featured() {
  const { t, locale, price } = useLocale();
  const w = getArtwork("sentinelle")!;
  const root = useRef<HTMLElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const main = useRef<HTMLDivElement>(null);
  const [view, setView] = useState(0);
  useIslandZone(root, t.island.workOfMonth, { label: fmt(t.island.ctaDiscover, { t: w.title[locale] }), href: `/oeuvres/${w.slug}` });

  useGSAP(
    () => {
      if (reduced()) return;
      gsap.fromTo(
        inner.current,
        { clipPath: "inset(7% 5% 7% 5% round 56px)" },
        { clipPath: "inset(0% 0% 0% 0% round 36px)", ease: "none", scrollTrigger: { trigger: root.current, start: "top 95%", end: "top 25%", scrub: 0.6 } },
      );
      gsap.fromTo(main.current, { yPercent: -6 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
      gsap.from("[data-feat-row]", { y: 30, opacity: 0, stagger: 0.07, duration: 1, ease: "expo.out", scrollTrigger: { trigger: root.current, start: "top 55%", once: true } });
    },
    { scope: root },
  );

  const pick = (i: number) => {
    if (i === view) return;
    const el = main.current;
    if (!el || reduced()) return setView(i);
    gsap.to(el, {
      opacity: 0,
      scale: 1.04,
      duration: 0.3,
      ease: "power2.in",
      onComplete: () => {
        setView(i);
        gsap.fromTo(el, { opacity: 0, scale: 1.08 }, { opacity: 1, scale: 1, duration: 0.9, ease: "expo.out" });
      },
    });
  };

  const v = VIEWS[view];
  const rows = [
    { k: t.work.technique, v: w.medium[locale] },
    { k: t.work.dimensions, v: w.dimensions },
    { k: t.work.year, v: String(w.year) },
    { k: "Catégorie", v: catLabel(w.category, locale) },
  ];
  rows[3].k = locale === "fr" ? "Catégorie" : "Category";

  return (
    <section ref={root} className="mx-auto w-full max-w-[1600px] px-4" style={{ ["--bg" as string]: "#0E0E0E" }}>
      <div ref={inner} className="grid gap-4 rounded-[30px] bg-ink p-2.5 pb-6 text-white md:rounded-[36px] md:p-4 lg:grid-cols-[1.1fr_1fr]">
        <div className="relative h-[380px] overflow-hidden rounded-[22px] md:h-[560px] md:rounded-[26px] lg:h-[680px]">
          <div ref={main} className="absolute inset-[-6%_0]">
            <Image
              src={v.src}
              alt={w.title[locale]}
              fill
              sizes="(min-width:1200px) 55vw, 100vw"
              className="object-cover"
              style={{ objectPosition: v.pos, transform: `scale(${v.scale})` }}
            />
          </div>
          <span className="notch notch-tr notch-sm md:[--r:26px] md:[--p:10px]">
            <span className="inline-flex h-9 items-center rounded-full bg-ink-2 px-3.5 text-xs font-semibold md:h-11 md:px-[18px] md:text-[13px]">
              {t.common.unique} · {t.common.available}
            </span>
          </span>
          <span className="notch notch-bl hidden md:flex">
            <span className="flex gap-2">
              {VIEWS.map((x, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => pick(i)}
                  aria-label={[t.work.views.front, t.work.views.detail, t.work.views.situ][i]}
                  aria-pressed={view === i}
                  className={`relative h-16 w-16 overflow-hidden rounded-2xl transition-[color,background-color,border-color,opacity,scale,rotate,translate,box-shadow] duration-500 ${view === i ? "opacity-100 outline-2 -outline-offset-2 outline-white" : "opacity-50 hover:opacity-90"}`}
                >
                  <Image src={x.src} alt="" fill sizes="64px" className="object-cover" style={{ objectPosition: x.pos, transform: `scale(${x.scale})` }} />
                </button>
              ))}
            </span>
          </span>
        </div>
        <div className="flex flex-col justify-between gap-8 px-3 md:gap-10 md:px-8 md:pb-4 md:pt-8 lg:px-10 lg:pt-10">
          <div className="flex flex-col gap-3.5 md:gap-[22px]">
            <Eyebrow dark>{t.home.featEyebrow}</Eyebrow>
            <SplitReveal as="h2" className="m-0 font-display text-[44px] leading-none md:text-[64px] lg:text-[72px]">
              {w.title[locale]}
            </SplitReveal>
            <TextReveal className="m-0 max-w-[460px] text-[15px] leading-[1.65] text-mute-dark-2 md:text-[17px]">
              {w.short[locale]} {w.story[locale].split(". ")[0]}.
            </TextReveal>
          </div>
          <div className="grid grid-cols-2 border-t border-ink-3">
            {rows.map((r) => (
              <div key={r.k} data-feat-row className="flex flex-col gap-1 border-b border-ink-3 py-3.5 md:py-[18px]">
                <span className="text-xs text-mute-dark md:text-[13px]">{r.k}</span>
                <span className="text-sm md:text-base">{r.v}</span>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4" data-feat-row>
            <span className="font-display text-[28px] md:text-[40px]">{price(w.price)}</span>
            <span className="flex items-center gap-2.5">
              <FavButton slug={w.slug} size={56} tone="dark" />
              <AddButton slug={w.slug} image={w.image} size={56} getRect={() => main.current?.getBoundingClientRect() ?? null} tone="dark" />
              <PillLink href={`/oeuvres/${w.slug}`} tone="royal">
                {t.common.discover}
              </PillLink>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
