"use client";
import Link from "next/link";
import { useRef } from "react";
import { ArrowUpRight } from "@phosphor-icons/react";
import { gsap, reduced, useGSAP } from "@/lib/gsap";
import { useLocale } from "@/lib/locale";
import { useIslandZone } from "@/lib/useIslandZone";
import { ARTWORKS } from "@/lib/data";
import { SectionHead } from "@/components/ui/Section";
import ArtworkCard from "@/components/ArtworkCard";
import { Reveal } from "@/components/Reveal";

export default function NewArrivals() {
  const { t } = useLocale();
  const root = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const works = ARTWORKS.filter((w) => w.isNew);
  useIslandZone(root, t.island.newArrivals, { label: t.island.ctaExpo, href: "/exposition" });

  useGSAP(
    () => {
      if (reduced()) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        const tr = track.current!;
        const distance = () => tr.scrollWidth - window.innerWidth + 48;
        const tween = gsap.to(tr, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: pin.current,
            start: "top top",
            end: () => "+=" + distance(),
            pin: true,
            scrub: 0.9,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            onUpdate: (self) => gsap.set(bar.current, { scaleX: self.progress }),
          },
        });
        tr.querySelectorAll<HTMLElement>("[data-card] img").forEach((img) => {
          gsap.fromTo(img, { xPercent: -6, scale: 1.14 }, { xPercent: 6, scale: 1.14, ease: "none", scrollTrigger: { trigger: img, containerAnimation: tween, start: "left right", end: "right left", scrub: true } });
        });
        gsap.from(tr.querySelectorAll("[data-card]"), { y: 90, opacity: 0, duration: 1.2, ease: "expo.out", stagger: 0.07, scrollTrigger: { trigger: pin.current, start: "top 70%", once: true } });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="new-title">
      {/* Desktop & tablette : défilement horizontal épinglé */}
      <div ref={pin} className="hidden h-screen flex-col justify-center gap-10 overflow-hidden md:flex">
        <SectionHead
          eyebrow={t.home.newEyebrow}
          title={t.home.newTitle}
          className="mx-auto w-full max-w-[1600px] px-6"
          right={
            <div className="flex items-center gap-5">
              <span className="relative block h-[2px] w-[160px] overflow-hidden rounded bg-line">
                <span ref={bar} className="absolute inset-0 origin-left scale-x-0 bg-ink" />
              </span>
              <Link href="/exposition" className="inline-flex h-12 items-center rounded-full border border-line-2 px-[22px] text-sm font-semibold transition-colors duration-300 hover:bg-ink hover:text-white">
                {t.home.newAll}
              </Link>
            </div>
          }
        />
        <div ref={track} className="flex w-max gap-4 pl-6 pr-6 will-change-transform">
          {works.map((w) => (
            <div key={w.slug} className="w-[min(300px,calc((100vh-300px)*0.8))] lg:w-[min(24vw,380px,calc((100vh-300px)*0.8))]">
              <ArtworkCard work={w} sizes="380px" />
            </div>
          ))}
          <Link
            href="/exposition"
            className="group relative flex w-[min(300px,calc((100vh-300px)*0.8))] flex-col justify-between overflow-hidden rounded-[28px] bg-ink p-8 text-white lg:w-[min(24vw,380px,calc((100vh-300px)*0.8))]"
            style={{ aspectRatio: "4 / 5", ["--bg" as string]: "#F5F5F3" }}
          >
            <span className="font-display text-[40px] leading-[1.05]">{t.home.newAll}</span>
            <span className="notch notch-br">
              <span className="icon-btn h-14 w-14 bg-royal text-white transition-transform duration-500 group-hover:rotate-45">
                <ArrowUpRight size={22} />
              </span>
            </span>
          </Link>
        </div>
      </div>

      {/* Mobile : grille */}
      <div className="flex flex-col gap-6 px-4 md:hidden">
        <SectionHead
          eyebrow={t.home.newEyebrow}
          title={t.home.newTitle}
          right={<Link href="/exposition" className="ulink pb-1.5 text-sm font-semibold">{t.common.seeAll}</Link>}
        />
        <Reveal className="grid grid-cols-2 gap-x-3 gap-y-6" stagger={0.06}>
          {works.slice(0, 4).map((w) => (
            <div key={w.slug} data-reveal>
              <ArtworkCard work={w} size="sm" showMeta={false} sizes="50vw" />
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
