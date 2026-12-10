"use client";
import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";
import { ArrowUpRight } from "@phosphor-icons/react";
import { gsap, reduced, useGSAP } from "@/lib/gsap";
import { useLocale } from "@/lib/locale";
import { CATEGORIES, catCount } from "@/lib/data";
import { SectionHead } from "@/components/ui/Section";
import { ArrowLink } from "@/components/ui/Buttons";

export default function Categories() {
  const { t, locale } = useLocale();
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (reduced()) return;
      const cards = gsap.utils.toArray<HTMLElement>("[data-cat]");
      gsap.from(cards, {
        y: 80,
        opacity: 0,
        duration: 1.2,
        ease: "expo.out",
        stagger: 0.08,
        scrollTrigger: { trigger: root.current, start: "top 75%", once: true },
      });
      gsap.from(cards.map((c) => c.querySelector("img")), {
        scale: 1.35,
        duration: 1.6,
        ease: "expo.out",
        stagger: 0.08,
        scrollTrigger: { trigger: root.current, start: "top 75%", once: true },
      });
    },
    { scope: root },
  );
  return (
    <section ref={root} className="mx-auto w-full flex max-w-[1600px] flex-col gap-6 px-4 md:gap-10 md:px-6">
      <SectionHead
        eyebrow={t.home.catEyebrow}
        title={t.home.catTitle}
        right={<span className="hidden md:block"><ArrowLink href="/exposition">{t.home.allExhibition}</ArrowLink></span>}
      />
      <div className="grid grid-cols-2 gap-x-3 gap-y-5 md:grid-cols-3 md:gap-4 lg:grid-cols-6">
        {CATEGORIES.map((c) => (
          <Link key={c.key} href={`/exposition?categorie=${c.key}`} data-cat className="group flex flex-col gap-2.5 md:gap-3.5">
            <span className="relative block aspect-square overflow-hidden rounded-[22px] bg-stone md:aspect-[3/4] md:rounded-[26px]">
              <Image src={c.image} alt="" fill sizes="(min-width:1200px) 16vw, (min-width:768px) 33vw, 50vw" className="zoom-img object-cover" />
              <span className="notch notch-br notch-sm">
                <span className="icon-btn h-9 w-9 bg-ink text-white transition-[color,background-color,border-color,opacity,scale,rotate,translate,box-shadow] duration-500 ease-[var(--ease-expo)] group-hover:rotate-45 group-hover:bg-royal md:h-[42px] md:w-[42px]">
                  <ArrowUpRight size={15} />
                </span>
              </span>
            </span>
            <span className="flex items-baseline justify-between px-0.5 md:px-1">
              <span className="text-[15px] font-semibold md:text-lg">{c.label[locale]}</span>
              <span className="text-xs text-muted md:text-[13px]">
                {catCount(c.key)} <span className="hidden md:inline">{t.common.works}</span>
              </span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
