"use client";
import { useRef } from "react";
import { gsap, reduced, useGSAP } from "@/lib/gsap";
import { useLocale } from "@/lib/locale";
import { Eyebrow } from "@/components/ui/Section";
import { SplitReveal } from "@/components/Reveal";
import { NewsletterForm } from "@/components/Footer";

export default function Newsletter() {
  const { t } = useLocale();
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (reduced()) return;
      gsap.fromTo(root.current, { y: 60, scale: 0.96 }, { y: 0, scale: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "top 60%", scrub: true } });
    },
    { scope: root },
  );
  return (
    <div className="mx-auto w-full max-w-[1600px] px-4">
      <section
        ref={root}
        className="relative flex flex-wrap items-center justify-between gap-6 overflow-hidden rounded-[28px] bg-royal p-5 pt-7 text-white md:gap-10 md:rounded-[36px] md:p-16"
        style={{ ["--bg" as string]: "#F5F5F3" }}
      >
        <div className="flex max-w-[780px] flex-col gap-3.5">
          <Eyebrow className="!text-royal-soft">{t.home.nlEyebrow}</Eyebrow>
          <SplitReveal as="h2" className="m-0 font-display text-[28px] leading-[1.1] md:text-[44px] lg:text-[48px] lg:leading-[1.08]">
            {t.home.nlTitle}
          </SplitReveal>
        </div>
        <div className="w-full md:w-[460px]">
          <NewsletterForm id="nl-home" tone="light" />
        </div>
        <span aria-hidden className="notch notch-tl hidden md:flex">
          <span className="h-[18px] w-[18px]" />
        </span>
      </section>
    </div>
  );
}
