"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { Check } from "@phosphor-icons/react";
import { gsap, reduced, useGSAP } from "@/lib/gsap";
import { useLocale } from "@/lib/locale";
import { useIslandZone } from "@/lib/useIslandZone";
import { FRAMES } from "@/lib/data";
import { Eyebrow } from "@/components/ui/Section";
import { SplitReveal, TextReveal } from "@/components/Reveal";
import FramedArt from "@/components/FramedArt";

export default function Framing() {
  const { t, locale, price } = useLocale();
  const root = useRef<HTMLElement>(null);
  const [f, setF] = useState(2);
  useIslandZone(root, t.island.framing, { label: t.island.ctaExpo, href: "/exposition" });
  useGSAP(
    () => {
      if (reduced()) return;
      gsap.from("[data-frame-opt]", { y: 24, opacity: 0, stagger: 0.07, duration: 1, ease: "expo.out", scrollTrigger: { trigger: root.current, start: "top 65%", once: true } });
      gsap.fromTo("[data-frame-bg]", { scale: 1.2 }, { scale: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
    },
    { scope: root },
  );
  return (
    <section ref={root} id="encadrement" className="mx-auto w-full grid max-w-[1600px] gap-4 px-4 lg:grid-cols-2">
      <div className="flex flex-col justify-between gap-8 rounded-[28px] bg-surface p-5 pt-6 md:rounded-[32px] md:p-14">
        <div className="flex flex-col gap-3 md:gap-[18px]">
          <Eyebrow>{t.home.frameEyebrow}</Eyebrow>
          <SplitReveal as="h2" className="m-0 font-display text-[30px] leading-[1.08] md:text-[44px] lg:text-[52px] lg:leading-[1.05]">
            {t.home.frameTitle}
          </SplitReveal>
          <TextReveal className="m-0 max-w-[440px] text-sm leading-[1.6] text-muted-2 md:text-base">{t.home.frameText}</TextReveal>
        </div>
        <div className="grid grid-cols-2 gap-2 md:gap-2.5" role="radiogroup" aria-label={t.work.framing}>
          {FRAMES.map((fr, i) => (
            <button
              key={fr.key}
              type="button"
              role="radio"
              aria-checked={f === i}
              data-frame-opt
              onClick={() => setF(i)}
              className={`relative flex items-center gap-2.5 rounded-2xl p-2.5 text-left transition-[border-color,background-color] duration-500 ease-[var(--ease-expo)] md:gap-3.5 md:rounded-[20px] md:p-3 md:pr-4 ${
                f === i ? "border-[1.5px] border-ink bg-white" : "border border-line bg-paper hover:border-line-2"
              }`}
            >
              <span
                className="h-8 w-8 flex-none rounded-lg bg-paper md:h-11 md:w-11 md:rounded-[10px]"
                style={{ border: `${i === 0 ? 1 : 6}px solid ${i === 0 ? "#DCDCD8" : fr.color}` }}
              />
              <span className="flex flex-col">
                <span className="text-[13px] font-semibold md:text-[15px]">{fr.label[locale]}</span>
                <span className="text-xs text-muted md:text-[13px]">{fr.add ? "+ " + price(fr.add) : t.home.included}</span>
              </span>
              {f === i && (
                <span className="absolute right-2.5 top-2.5 grid h-5 w-5 place-items-center rounded-full bg-royal text-white">
                  <Check size={11} weight="bold" />
                </span>
              )}
            </button>
          ))}
        </div>
      </div>
      <div className="relative grid min-h-[340px] place-items-center overflow-hidden rounded-[28px] bg-[#DCDCD8] md:min-h-[640px] md:rounded-[32px]">
        <div data-frame-bg className="absolute inset-0">
          <Image src="/images/gallery-white.jpg" alt="" fill sizes="50vw" className="object-cover opacity-35 grayscale" />
        </div>
        <FramedArt src="/images/trait-d-encre.jpg" alt="Trait d'encre" frame={f} className="w-[150px] md:w-[300px]" />
        <span className="notch notch-br hidden md:flex">
          <span className="pl-3 pr-1 text-sm font-semibold">
            {FRAMES[f].label[locale]} · 70 × 90 cm
          </span>
        </span>
      </div>
    </section>
  );
}
