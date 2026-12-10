"use client";
import Image from "next/image";
import { useRef } from "react";
import { Play, Sparkle, ShieldCheck, User, FrameCorners } from "@phosphor-icons/react";
import { gsap, reduced, useGSAP } from "@/lib/gsap";
import { useLocale } from "@/lib/locale";
import { useIslandZone } from "@/lib/useIslandZone";
import { TOTAL_WORKS } from "@/lib/data";
import { fmt } from "@/lib/i18n";
import { SplitReveal, TextReveal, Reveal } from "@/components/Reveal";
import { Eyebrow, SectionHead } from "@/components/ui/Section";
import { ArrowLink, PillLink } from "@/components/ui/Buttons";
import Counter from "@/components/Counter";

const ICONS = [Sparkle, ShieldCheck, User, FrameCorners];

export default function AboutView() {
  const { t } = useLocale();
  const root = useRef<HTMLDivElement>(null);
  const space = useRef<HTMLElement>(null);
  const values = useRef<HTMLElement>(null);
  useIslandZone(space, t.about.spaceEyebrow, { label: t.island.ctaVisit, href: "/contact#visite" });
  useIslandZone(values, t.about.valEyebrow, { label: t.island.ctaExpo, href: "/exposition" });

  useGSAP(
    () => {
      if (reduced()) return;
      const hero = root.current!.querySelector("[data-about-hero]");
      gsap.fromTo(hero, { clipPath: "inset(12% 6% 0% 6% round 48px)" }, { clipPath: "inset(0% 0% 0% 0% round 36px)", duration: 1.6, ease: "expo.inOut", delay: 1 });
      gsap.fromTo(root.current!.querySelector("[data-about-hero] img"), { scale: 1.3 }, { scale: 1, duration: 2, ease: "expo.out", delay: 1 });
      gsap.to(root.current!.querySelector("[data-about-hero] img"), { yPercent: 12, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } });
      gsap.from("[data-about-in]", { y: 30, opacity: 0, stagger: 0.08, duration: 1, ease: "expo.out", delay: 0.85 });
      gsap.utils.toArray<HTMLElement>("[data-value]").forEach((el, i) => {
        gsap.from(el, { y: 100, rotate: i % 2 ? 2 : -2, opacity: 0, duration: 1.3, ease: "expo.out", delay: i * 0.08, scrollTrigger: { trigger: values.current, start: "top 70%", once: true } });
      });
      gsap.fromTo("[data-space-img] img", { scale: 1.25 }, { scale: 1, ease: "none", scrollTrigger: { trigger: space.current, start: "top bottom", end: "bottom top", scrub: true } });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="flex flex-col gap-[72px] pt-[96px] md:gap-[120px] md:pt-[124px]">
      <section className="mx-auto flex w-full max-w-[1600px] flex-col gap-6 px-4 md:gap-14">
        <div className="grid items-end gap-5 md:px-2 lg:grid-cols-[1.4fr_1fr] lg:gap-12">
          <div className="flex flex-col gap-3 md:gap-5">
            <Eyebrow>
              <span data-about-in className="inline-block">{t.about.eyebrow}</span>
            </Eyebrow>
            <SplitReveal as="h1" immediate delay={0.8} className="m-0 font-display text-[42px] leading-[1.04] md:text-[72px] lg:text-[88px] lg:leading-none">
              {t.about.title}
            </SplitReveal>
          </div>
          <div className="flex flex-col gap-[18px] lg:pb-2.5">
            <TextReveal immediate delay={1} className="m-0 text-[15px] leading-[1.6] text-muted-2 md:text-lg md:leading-[1.65]">
              {t.about.text}
            </TextReveal>
            <span data-about-in>
              <ArrowLink href="/exposition">{t.home.cta}</ArrowLink>
            </span>
          </div>
        </div>
        <div data-about-hero className="relative h-[360px] overflow-hidden rounded-[28px] md:h-[560px] md:rounded-[36px] lg:h-[640px]">
          <Image src="/images/gallery-white.jpg" alt={t.about.spaceTitle} fill priority sizes="100vw" className="object-cover" />
          <span className="notch notch-bl" style={{ ["--p" as string]: "14px" }}>
            <span className="flex flex-col gap-0.5 pb-1 pl-[18px] pr-2 md:gap-1 md:pl-7 md:pr-3">
              <span className="font-display text-xl md:text-[30px]">{t.about.since}</span>
              <span className="text-xs text-muted md:text-sm">12 rue des Ateliers, 75003</span>
            </span>
          </span>
          <span className="notch notch-br hidden md:flex">
            <span className="pl-3 pr-1 text-sm font-semibold">{t.about.tour}</span>
            <button type="button" aria-label={t.about.tour} className="icon-btn h-[46px] w-[46px] bg-royal text-white transition-transform hover:scale-110">
              <Play size={16} weight="fill" />
            </button>
          </span>
        </div>
        <Reveal className="grid grid-cols-2 gap-2.5 md:gap-4 lg:grid-cols-4" stagger={0.08}>
          {t.about.stats.map((s, i) => {
            const v = fmt(s.v, { n: TOTAL_WORKS });
            const num = /^\d+$/.test(v) ? Number(v) : null;
            const blue = i === 3;
            return (
              <div key={i} data-reveal className={`flex flex-col gap-1 rounded-[22px] p-[18px] md:gap-2 md:rounded-[28px] md:p-7 ${blue ? "bg-royal text-white" : "bg-white"}`}>
                <span className="font-display text-[34px] leading-none md:text-[56px]">{num !== null && num < 1000 ? <Counter value={num} /> : v}</span>
                <span className={`text-[13px] md:text-[15px] ${blue ? "text-[#DCE2FF]" : "text-muted-2"}`}>{s.l}</span>
              </div>
            );
          })}
        </Reveal>
      </section>

      <section ref={values} className="mx-auto flex w-full max-w-[1600px] flex-col gap-6 px-4 md:gap-10 md:px-6">
        <SectionHead
          eyebrow={t.about.valEyebrow}
          title={t.about.valTitle}
          right={<TextReveal className="m-0 max-w-[420px] text-sm leading-[1.6] text-muted-2 md:text-base">{t.about.valIntro}</TextReveal>}
        />
        <div className="grid gap-2.5 md:grid-cols-2 md:gap-4 lg:grid-cols-4">
          {t.about.values.map((v, i) => {
            const Icon = ICONS[i];
            const dark = i === 3;
            return (
              <div
                key={i}
                data-value
                className={`group relative flex min-h-[150px] flex-col justify-end gap-2 rounded-[24px] p-[22px] pr-[70px] transition-transform duration-700 ease-[var(--ease-expo)] hover:-translate-y-1.5 md:min-h-[320px] md:gap-3 md:rounded-[28px] md:p-7 ${dark ? "bg-ink text-white" : "bg-white"}`}
              >
                <span className="notch notch-tr notch-sm md:[--r:26px] md:[--p:10px]">
                  <span className={`icon-btn h-[42px] w-[42px] text-white transition-transform duration-700 group-hover:rotate-[360deg] md:h-[54px] md:w-[54px] ${dark ? "bg-royal" : "bg-ink"}`}>
                    <Icon size={20} weight="light" />
                  </span>
                </span>
                <span className="text-xs opacity-60 md:text-[13px]">0{i + 1}</span>
                <h3 className="m-0 text-lg font-semibold md:text-[22px]">{v.t}</h3>
                <p className="m-0 text-sm leading-[1.55] opacity-70 md:text-[15px]">{v.d}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section ref={space} className="mx-auto w-full max-w-[1600px] px-4" style={{ ["--bg" as string]: "#0E0E0E" }}>
        <div className="grid gap-4 rounded-[28px] bg-ink p-2.5 pb-6 text-white md:rounded-[36px] md:p-4 lg:grid-cols-2">
          <div className="order-2 flex flex-col justify-between gap-8 px-3 md:gap-10 md:px-10 md:pb-8 md:pt-12 lg:order-1">
            <div className="flex flex-col gap-3 md:gap-5">
              <Eyebrow dark>{t.about.spaceEyebrow}</Eyebrow>
              <SplitReveal as="h2" className="m-0 font-display text-[32px] leading-[1.05] md:text-[52px] lg:text-[60px] lg:leading-[1.02]">
                {t.about.spaceTitle}
              </SplitReveal>
              <TextReveal className="m-0 max-w-[460px] text-sm leading-[1.6] text-mute-dark-2 md:text-[17px] md:leading-[1.65]">{t.about.spaceText}</TextReveal>
            </div>
            <div className="grid grid-cols-2 border-t border-ink-3">
              <div className="flex flex-col gap-1 py-[18px]">
                <span className="text-xs text-mute-dark md:text-[13px]">{t.about.address}</span>
                <span className="text-sm md:text-base">12 rue des Ateliers, Paris 3e</span>
              </div>
              <div className="flex flex-col gap-1 py-[18px]">
                <span className="text-xs text-mute-dark md:text-[13px]">{t.about.hours}</span>
                <span className="text-sm md:text-base">{t.about.hoursV}</span>
              </div>
            </div>
            <div className="w-full md:w-auto">
              <span className="md:hidden">
                <PillLink href="/contact#visite" tone="royal" full>{t.nav.bookVisit}</PillLink>
              </span>
              <span className="hidden md:inline-flex">
                <PillLink href="/contact#visite" tone="royal">{t.nav.bookVisit}</PillLink>
              </span>
            </div>
          </div>
          <div data-space-img className="relative order-1 h-[300px] overflow-hidden rounded-[20px] md:h-[640px] md:rounded-[26px] lg:order-2">
            <Image src="/images/gallery-salon.jpg" alt={t.about.spaceTitle} fill sizes="(min-width:1200px) 50vw, 100vw" className="object-cover" />
            <span className="notch notch-tr notch-sm md:[--r:26px] md:[--p:10px]">
              <span className="inline-flex h-[34px] items-center gap-2 rounded-full bg-ink-2 px-3.5 text-xs font-semibold md:h-11 md:px-[18px] md:text-[13px]">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#3DD68C]" />
                {t.about.open}
              </span>
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
