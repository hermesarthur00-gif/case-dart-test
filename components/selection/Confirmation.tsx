"use client";
import Image from "next/image";
import { useRef } from "react";
import { Check } from "@phosphor-icons/react";
import { gsap, reduced, useGSAP } from "@/lib/gsap";
import { useLocale } from "@/lib/locale";
import { useStore } from "@/lib/store";
import { FRAMES, getArtwork } from "@/lib/data";
import { fmt } from "@/lib/i18n";
import { PillLink, GhostLink } from "@/components/ui/Buttons";

export default function Confirmation() {
  const { t, locale, price } = useLocale();
  const req = useStore((s) => s.lastRequest);
  const root = useRef<HTMLDivElement>(null);
  const items = (req?.items ?? []).map((x) => ({ ...x, w: getArtwork(x.slug)! })).filter((x) => x.w);
  const line = (slug: string, frame: string) => {
    const w = getArtwork(slug)!;
    return w.price + (w.framable ? (FRAMES.find((f) => f.key === frame)?.add ?? 0) : 0);
  };
  const total = items.reduce((a, x) => a + line(x.slug, x.frame), 0);

  useGSAP(
    () => {
      if (reduced()) return;
      const tl = gsap.timeline({ delay: 0.8 });
      tl.from("[data-check]", { scale: 0, rotate: -90, duration: 0.9, ease: "back.out(2)" })
        .from("[data-check] svg", { scale: 0, duration: 0.5, ease: "back.out(3)" }, 0.35)
        .fromTo("[data-check-ring]", { scale: 1, opacity: 0.9 }, { scale: 1.9, opacity: 0, duration: 1.3, ease: "expo.out" }, 0.45)
        .from("[data-conf-in]", { y: 40, opacity: 0, stagger: 0.08, duration: 1.1, ease: "expo.out" }, 0.3);
    },
    { scope: root },
  );

  return (
    <div ref={root} className="mx-auto w-full grid max-w-[1132px] gap-4 px-4 pb-6 pt-[96px] md:pt-[124px] lg:grid-cols-[1.2fr_1fr]">
      <div className="relative flex flex-col gap-6 rounded-[28px] bg-white p-6 md:rounded-[36px] md:p-14">
        <span className="notch notch-tr notch-sm md:[--r:26px] md:[--p:10px]">
          <span className="inline-flex h-9 items-center rounded-full bg-ink px-4 text-xs font-semibold text-white md:h-11 md:px-[18px] md:text-[13px]">
            {t.confirm.ref} {req?.ref ?? "DA-0000"}
          </span>
        </span>
        <span className="relative grid h-[68px] w-[68px] place-items-center md:h-[76px] md:w-[76px]">
          <span data-check-ring className="absolute inset-0 rounded-full border-2 border-royal opacity-0" />
          <span data-check className="grid h-full w-full place-items-center rounded-full bg-royal text-white">
            <Check size={32} weight="bold" />
          </span>
        </span>
        <h1 data-conf-in className="m-0 font-display text-[34px] font-normal leading-[1.05] md:text-[48px]">
          {fmt(t.confirm.title, { name: req?.name ? `, ${req.name}` : "" })}
        </h1>
        <p data-conf-in className="m-0 max-w-[520px] text-[15px] leading-[1.65] text-muted-2 md:text-[17px]">
          {t.confirm.text}
        </p>
        <div data-conf-in className="flex flex-wrap gap-2.5 pt-2">
          <PillLink href="/exposition">{t.confirm.continue}</PillLink>
          <GhostLink href="/">{t.confirm.home}</GhostLink>
        </div>
      </div>
      <div className="flex flex-col gap-4">
        {items.length > 0 && (
          <div data-conf-in className="flex flex-col gap-4 rounded-[28px] bg-ink p-6 text-white md:rounded-[32px] md:p-7">
            <span className="text-[13px] text-mute-dark">
              {t.confirm.recap} · {items.length} {items.length > 1 ? t.common.works : t.common.work}
            </span>
            {items.map((x) => (
              <div key={x.slug} className="flex items-center gap-3.5">
                <span className="relative h-[76px] w-16 flex-none overflow-hidden rounded-[14px]">
                  <Image src={x.w.image} alt="" fill sizes="64px" className="object-cover" />
                </span>
                <span className="flex flex-1 flex-col gap-0.5">
                  <span className="font-semibold">{x.w.title[locale]}</span>
                  <span className="text-[13px] text-mute-dark">{x.w.framable ? FRAMES.find((f) => f.key === x.frame)?.label[locale] : t.sel.pieceUnique}</span>
                </span>
                <span className="font-semibold">{price(line(x.slug, x.frame))}</span>
              </div>
            ))}
            <div className="flex items-center justify-between border-t border-ink-3 pt-4">
              <span className="text-mute-dark-2">{t.sel.estimate.split(" ")[0]}</span>
              <span className="font-display text-[26px]">{price(total)}</span>
            </div>
          </div>
        )}
        <div data-conf-in className="flex flex-col gap-[18px] rounded-[28px] bg-white p-6 md:rounded-[32px] md:p-7">
          <span className="text-[13px] uppercase tracking-[0.14em] text-muted">{t.confirm.next}</span>
          {t.confirm.steps.map((s, i) => (
            <div key={i} className="flex gap-3.5">
              <span className="w-[34px] font-display text-[22px] text-royal">0{i + 1}</span>
              <span className="text-[15px] leading-[1.5]">{s}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
