"use client";
import { useRef } from "react";
import { ArrowUpRight, Handbag, PaperPlaneTilt, ChatsCircle, Package } from "@phosphor-icons/react";
import { gsap, reduced, useGSAP } from "@/lib/gsap";
import { useLocale } from "@/lib/locale";
import { useIslandZone } from "@/lib/useIslandZone";
import { useStore } from "@/lib/store";
import { fmt } from "@/lib/i18n";
import { Eyebrow } from "@/components/ui/Section";
import { SplitReveal, TextReveal } from "@/components/Reveal";

const ICONS = [Handbag, PaperPlaneTilt, ChatsCircle, Package];

export default function Steps() {
  const { t } = useLocale();
  const root = useRef<HTMLElement>(null);
  const count = useStore((s) => s.selection.length);
  useIslandZone(root, t.island.acquire, { label: fmt(t.island.ctaSelection, { n: count }), href: "/selection" });

  useGSAP(
    () => {
      if (reduced()) return;
      const cards = gsap.utils.toArray<HTMLElement>("[data-step]");
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        gsap.from(card.querySelectorAll("[data-step-in]"), { y: 30, opacity: 0, stagger: 0.08, duration: 1, ease: "expo.out", scrollTrigger: { trigger: card, start: "top 85%", once: true } });
        if (!next) return;
        gsap.to(card, {
          scale: 0.9 + i * 0.025,
          ease: "none",
          scrollTrigger: { trigger: next, start: "top 90%", end: "top 20%", scrub: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="acquerir" className="mx-auto w-full grid max-w-[1600px] gap-8 px-4 md:px-6 lg:grid-cols-[5fr_7fr] lg:gap-16">
      <div className="lg:sticky lg:top-[130px] lg:h-max">
        <div className="flex flex-col gap-3 md:gap-4">
          <Eyebrow>{t.home.stepsEyebrow}</Eyebrow>
          <SplitReveal as="h2" className="m-0 font-display text-[32px] leading-[1.08] md:text-[44px] lg:text-[52px] lg:leading-[1.05]">
            {t.home.stepsTitle}
          </SplitReveal>
          <TextReveal className="m-0 max-w-[440px] text-sm leading-[1.6] text-muted-2 md:text-base">{t.home.stepsIntro}</TextReveal>
        </div>
      </div>
      <div className="flex flex-col gap-4 pb-6">
        {t.home.steps.map((s, i) => {
          const Icon = ICONS[i];
          const dark = i === 3;
          return (
            <div
              key={i}
              data-step
              className={`sticky top-[calc(84px+var(--i)*18px)] origin-top md:top-[calc(120px+var(--i)*22px)] rounded-[24px] p-5 will-change-transform md:rounded-[30px] md:p-9 ${dark ? "bg-ink text-white" : "bg-white text-ink"}`}
              style={{ ["--i" as string]: i, ["--bg" as string]: "#F5F5F3" }}
            >
              <span className="notch notch-tr notch-sm md:[--r:26px] md:[--p:10px]">
                <span className={`icon-btn h-9 w-9 text-white md:h-[52px] md:w-[52px] ${dark ? "bg-royal" : "bg-ink"}`}>
                  <ArrowUpRight size={18} />
                </span>
              </span>
              <div className="flex min-h-[150px] flex-col justify-between gap-6 md:min-h-[230px] md:flex-row md:items-end">
                <div className="flex flex-col gap-5 md:gap-8">
                  <span data-step-in className={`icon-btn h-12 w-12 md:h-14 md:w-14 ${dark ? "bg-ink-2" : "bg-paper"}`}>
                    <Icon size={22} weight="light" />
                  </span>
                  <div data-step-in className="flex flex-col gap-2 md:gap-3">
                    <h3 className="m-0 text-lg font-semibold md:text-2xl">{s.t}</h3>
                    <p className={`m-0 max-w-[420px] text-sm leading-[1.55] md:text-base ${dark ? "text-mute-dark-2" : "text-muted-2"}`}>{s.d}</p>
                  </div>
                </div>
                <span data-step-in className={`font-display text-[56px] leading-none md:text-[120px] ${dark ? "text-royal-2" : "text-ink/90"}`}>
                  0{i + 1}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
