"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowsOut, Check, Clock, House, Plus, ShieldCheck, Truck, X } from "@phosphor-icons/react";
import { gsap, reduced, useGSAP } from "@/lib/gsap";
import { useLocale } from "@/lib/locale";
import { useIsland, useStore } from "@/lib/store";
import { ARTWORKS, FRAMES, catLabel, getArtwork } from "@/lib/data";
import { SplitReveal, TextReveal, Reveal } from "@/components/Reveal";
import { Eyebrow } from "@/components/ui/Section";
import { ArrowLink } from "@/components/ui/Buttons";
import FramedArt from "@/components/FramedArt";
import FavButton from "@/components/FavButton";
import ArtworkCard from "@/components/ArtworkCard";
import Roll from "@/components/Roll";
import Magnetic from "@/components/Magnetic";
import { flyTo } from "@/components/fly";

export default function WorkView({ slug }: { slug: string }) {
  const w = getArtwork(slug)!;
  const { t, locale, price } = useLocale();
  const sel = useStore((s) => s.selection.find((x) => x.slug === slug));
  const add = useStore((s) => s.add);
  const setFrameStore = useStore((s) => s.setFrame);
  const setZone = useIsland((s) => s.set);
  const [frame, setFrame] = useState(() => (w.framable ? 2 : 0));
  const [view, setView] = useState<"front" | "detail" | "room">("front");
  const [zoom, setZoom] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const art = useRef<HTMLDivElement>(null);
  const cta = useRef<HTMLButtonElement>(null);

  // Garde le cadre choisi pour une œuvre déjà dans la sélection
  useEffect(() => {
    if (sel) {
      const i = FRAMES.findIndex((f) => f.key === sel.frame);
      if (i >= 0 && w.framable) setFrame(i);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sel?.slug]);

  const total = w.price + (w.framable ? FRAMES[frame].add : 0);

  const doAdd = () => {
    if (!w.available) return;
    if (sel) {
      setFrameStore(slug, FRAMES[frame].key);
      return;
    }
    add(slug, FRAMES[frame].key);
    flyTo("bag", w.image, art.current?.getBoundingClientRect() ?? null);
    if (!reduced() && cta.current) {
      gsap.timeline()
        .to(cta.current, { scale: 0.96, duration: 0.12 })
        .to(cta.current, { scale: 1, duration: 0.8, ease: "elastic.out(1, 0.4)" });
    }
  };

  // La Dynamic Island suit l'œuvre : contexte, prix et action d'ajout
  useEffect(() => {
    setZone({
      context: `${w.title[locale]} · ${price(total)}`,
      cta: sel
        ? { label: t.island.ctaAdded, href: "/selection", done: true }
        : w.available
          ? { label: t.island.ctaAdd, action: doAdd }
          : { label: t.island.ctaVisit, href: "/contact" },
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [frame, !!sel, locale, total]);

  useGSAP(
    () => {
      if (reduced()) return;
      const tl = gsap.timeline({ delay: 0.75 });
      tl.from(stage.current, { clipPath: "inset(10% 10% 10% 10% round 48px)", duration: 1.5, ease: "expo.inOut" })
        .from(art.current, { y: 60, scale: 0.9, opacity: 0, duration: 1.4, ease: "expo.out" }, 0.5)
        .from("[data-work-in]", { y: 30, opacity: 0, stagger: 0.06, duration: 1, ease: "expo.out" }, 0.4)
        .from(stage.current!.querySelectorAll(".notch"), { opacity: 0, scale: 0.5, duration: 0.7, ease: "back.out(1.7)", stagger: 0.06 }, 1.1);
    },
    { scope: root },
  );

  // Transition entre les vues
  const pickView = (v: typeof view) => {
    if (v === view) return;
    if (reduced() || !art.current) return setView(v);
    gsap.to(art.current, {
      opacity: 0,
      y: 20,
      duration: 0.3,
      ease: "power2.in",
      onComplete: () => {
        setView(v);
        gsap.fromTo(art.current, { opacity: 0, y: -16, scale: 1.04 }, { opacity: 1, y: 0, scale: 1, duration: 0.9, ease: "expo.out" });
      },
    });
  };

  const similar = [
    ...ARTWORKS.filter((x) => x.slug !== slug && x.category === w.category),
    ...ARTWORKS.filter((x) => x.slug !== slug && x.category !== w.category),
  ].slice(0, 4);

  const details = [
    { k: t.work.technique, v: w.medium[locale] },
    { k: t.work.dimensions, v: w.dimensions },
    { k: t.work.signature, v: t.work.signed },
    { k: t.work.weight, v: w.weight },
  ];
  const story = [
    { k: t.work.support, v: w.medium[locale] },
    { k: t.work.year, v: String(w.year) },
    { k: t.work.hanging, v: w.framable ? t.work.hangingV : catLabel(w.category, locale) },
    { k: t.work.care, v: t.work.careV },
    { k: t.work.ship, v: t.work.shipV },
    { k: t.work.delay, v: t.work.delayV },
  ];

  const frameName = w.framable ? FRAMES[frame].label[locale] : t.work.workOnly;
  const showFramed = w.framable && view !== "detail";

  return (
    <div ref={root} className="flex flex-col gap-[72px] pt-[86px] md:gap-[110px] md:pt-[112px]">
      <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-4 px-4 md:gap-8">
        <p data-work-in className="m-0 truncate px-0.5 text-xs text-muted md:px-2 md:text-[13px]">
          <Link href="/" className="ulink">{t.work.breadcrumbHome}</Link>
          <span className="mx-2">/</span>
          <Link href="/exposition" className="ulink">{t.nav.exhibition}</Link>
          <span className="mx-2">/</span>
          <Link href={`/exposition?categorie=${w.category}`} className="ulink">{catLabel(w.category, locale)}</Link>
          <span className="mx-2">/</span>
          <span className="text-ink">{w.title[locale]}</span>
        </p>

        <div className="grid items-start gap-4 lg:grid-cols-[1.25fr_1fr]">
          <div className="flex min-w-0 flex-col gap-2 md:gap-3 lg:sticky lg:top-[100px]">
            <div ref={stage} className="relative grid h-[470px] place-items-center overflow-hidden rounded-[28px] bg-[#E4E4E0] md:h-[640px] md:rounded-[32px] lg:h-[min(780px,calc(100vh-260px))]">
              {view === "room" ? (
                <Image src="/images/gallery-white.jpg" alt="" fill sizes="60vw" className="object-cover" />
              ) : (
                <span aria-hidden className="absolute inset-x-0 bottom-0 h-[90px] bg-[#D9D9D4] md:h-[150px]" />
              )}
              <div ref={art} className="relative flex items-center justify-center">
                {showFramed ? (
                  <FramedArt
                    src={w.image}
                    alt={w.title[locale]}
                    frame={frame}
                    ratio="3 / 4"
                    className={view === "room" ? "w-[110px] md:w-[180px]" : "w-[190px] md:w-[300px] lg:w-[340px]"}
                  />
                ) : view === "detail" ? (
                  <div className="relative h-[470px] w-[100vw] max-w-[900px] md:h-[640px] lg:h-[780px]">
                    <Image data-work-image src={w.image} alt={w.title[locale]} fill sizes="60vw" className="scale-[2] object-cover" />
                  </div>
                ) : (
                  <div className={`relative overflow-hidden rounded-[18px] shadow-[0_40px_70px_rgba(14,14,14,0.28)] ${view === "room" ? "h-[200px] w-[150px] md:h-[300px] md:w-[220px]" : "h-[330px] w-[240px] md:h-[480px] md:w-[350px] lg:h-[560px] lg:w-[400px]"}`}>
                    <Image data-work-image src={w.image} alt={w.title[locale]} fill sizes="400px" className="object-cover" priority />
                  </div>
                )}
              </div>
              <span className="notch notch-tl notch-sm md:[--r:26px] md:[--p:10px]">
                <span className={`inline-flex h-[34px] items-center gap-2 rounded-full px-3.5 text-xs font-semibold md:h-[42px] md:px-[18px] md:text-[13px] ${w.available ? "bg-ink text-white" : "bg-white text-muted"}`}>
                  <span className={`h-1.5 w-1.5 rounded-full ${w.available ? "bg-royal-2" : "bg-muted"}`} />
                  {t.common.unique} · {w.available ? t.common.available : t.common.reserved}
                </span>
              </span>
              <span className="notch notch-tr notch-sm md:[--r:26px] md:[--p:10px]">
                <button type="button" onClick={() => setZoom(true)} aria-label={t.work.enlarge} className="icon-btn h-[42px] w-[42px] border border-[#DCDCD8] bg-white transition-transform hover:scale-105 md:h-[46px] md:w-[46px]">
                  <ArrowsOut size={18} />
                </button>
              </span>
              <span className="notch notch-br notch-sm md:[--r:26px] md:[--p:10px]">
                <span className="pl-2.5 pr-0.5 text-xs font-semibold md:pl-3 md:text-sm">
                  {t.work.preview} : {view === "room" ? t.work.views.situ : frameName}
                </span>
                <button
                  type="button"
                  onClick={() => pickView(view === "room" ? "front" : "room")}
                  aria-label={t.work.room}
                  aria-pressed={view === "room"}
                  className={`icon-btn h-[42px] w-[42px] text-white md:h-[46px] md:w-[46px] ${view === "room" ? "bg-royal" : "bg-ink"}`}
                >
                  <House size={18} />
                </button>
              </span>
              {view !== "room" && (
                <span className="absolute bottom-[26px] left-7 hidden text-[13px] text-muted-2 md:block">
                  {t.work.scale} · {w.dimensions}
                </span>
              )}
            </div>
            <div className="grid grid-cols-3 gap-2 md:gap-3">
              {(["front", "detail", "room"] as const).map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => pickView(v)}
                  aria-pressed={view === v}
                  aria-label={v === "front" ? t.work.views.front : v === "detail" ? t.work.views.detail : t.work.views.situ}
                  className={`relative h-[70px] overflow-hidden rounded-2xl bg-[#E4E4E0] transition-[color,background-color,border-color,opacity,scale,rotate,translate,box-shadow] duration-500 md:h-[120px] md:rounded-[22px] ${view === v ? "outline-2 -outline-offset-2 outline-ink" : "opacity-80 hover:opacity-100"}`}
                >
                  <Image
                    src={v === "room" ? "/images/gallery-white.jpg" : w.image}
                    alt=""
                    fill
                    sizes="200px"
                    className={`object-cover ${v === "detail" ? "scale-[2.2]" : ""}`}
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="flex min-w-0 flex-col gap-5 rounded-[28px] bg-white p-5 pt-6 md:gap-7 md:rounded-[32px] md:p-10">
            <div className="flex flex-col gap-2.5 md:gap-3.5">
              <div data-work-in className="flex items-center justify-between text-[11px] uppercase tracking-[0.14em] text-muted md:text-[13px]">
                <span>
                  {catLabel(w.category, locale)} · {w.year}
                </span>
                <span className="normal-case tracking-normal">{t.confirm.ref} {w.ref}</span>
              </div>
              <SplitReveal as="h1" immediate delay={0.9} className="m-0 font-display text-[42px] leading-none md:text-[60px] lg:text-[68px]">
                {w.title[locale]}
              </SplitReveal>
              <TextReveal immediate delay={1.1} className="m-0 text-sm leading-[1.6] text-muted-2 md:text-base md:leading-[1.65]">
                {w.short[locale]}
              </TextReveal>
            </div>
            <div data-work-in className="flex flex-wrap items-baseline gap-x-3.5 gap-y-1 border-y border-line py-3.5 md:py-[18px]">
              <span className="font-display text-[32px] md:text-[44px]">
                <Roll value={price(total)} />
              </span>
              <span className="text-xs text-muted md:text-sm">
                {w.framable && FRAMES[frame].add
                  ? `${price(w.price)} + ${FRAMES[frame].label[locale].toLowerCase()} ${price(FRAMES[frame].add)}`
                  : t.work.workOnly}
              </span>
            </div>
            <div data-work-in className="grid grid-cols-2 gap-x-6">
              {details.map((d) => (
                <div key={d.k} className="flex flex-col gap-1 border-b border-line py-3 md:py-4">
                  <span className="text-xs text-muted md:text-[13px]">{d.k}</span>
                  <span className="text-sm md:text-[15px]">{d.v}</span>
                </div>
              ))}
            </div>
            <div data-work-in className="flex flex-col gap-3 md:gap-3.5">
              <div className="flex items-center justify-between">
                <span className="text-[15px] font-semibold md:text-base">{t.work.framing}</span>
                <span className="text-xs text-muted md:text-[13px]">{t.work.framingNote}</span>
              </div>
              {w.framable ? (
                <div className="grid grid-cols-2 gap-2 md:gap-2.5" role="radiogroup" aria-label={t.work.framing}>
                  {FRAMES.map((fr, i) => (
                    <button
                      key={fr.key}
                      type="button"
                      role="radio"
                      aria-checked={frame === i}
                      onClick={() => setFrame(i)}
                      className={`relative flex items-center gap-2.5 rounded-2xl p-2.5 text-left transition-[color,background-color,border-color,opacity,scale,rotate,translate,box-shadow] duration-500 ease-[var(--ease-expo)] md:gap-3 md:rounded-[20px] md:p-3 ${
                        frame === i ? "border-[1.5px] border-ink bg-paper" : "border border-line bg-white hover:border-line-2"
                      }`}
                    >
                      <span className="h-8 w-8 flex-none rounded-lg bg-[#E4E4E0] md:h-[46px] md:w-[46px] md:rounded-[10px]" style={{ border: `${i === 0 ? 0 : 6}px solid ${fr.color}` }} />
                      <span className="flex flex-col">
                        <span className="text-[13px] font-semibold md:text-sm">{fr.label[locale]}</span>
                        <span className="text-xs text-muted md:text-[13px]">{fr.add ? "+ " + price(fr.add) : t.home.included}</span>
                      </span>
                      <span className={`absolute right-2.5 top-2.5 grid h-5 w-5 place-items-center rounded-full text-white transition-[color,background-color,border-color,opacity,scale,rotate,translate,box-shadow] duration-500 ${frame === i ? "scale-100 bg-royal" : "scale-0 bg-royal"}`}>
                        <Check size={11} weight="bold" />
                      </span>
                    </button>
                  ))}
                </div>
              ) : (
                <p className="m-0 rounded-2xl bg-paper p-4 text-sm text-muted-2">{t.work.framingNA}</p>
              )}
            </div>
            <div data-work-in className="flex gap-2.5">
              <button
                ref={cta}
                type="button"
                onClick={doAdd}
                disabled={!w.available}
                className={`group/cta flex h-14 flex-1 items-center justify-between rounded-full pl-[22px] pr-[7px] text-[15px] font-semibold text-white transition-colors duration-500 disabled:cursor-not-allowed disabled:bg-[#BDBDB8] md:h-[60px] md:pl-[26px] md:pr-2 md:text-base ${sel ? "bg-ink" : "bg-royal hover:bg-[#1a33c0]"}`}
              >
                <Roll value={sel ? t.common.inSelection : t.common.addToSelection} />
                <span className={`icon-btn h-[42px] w-[42px] md:h-11 md:w-11 ${sel ? "bg-royal text-white" : "bg-white text-royal"} transition-transform duration-500 group-hover/cta:rotate-90`}>
                  {sel ? <Check size={17} weight="bold" /> : <Plus size={17} weight="bold" />}
                </span>
              </button>
              <FavButton slug={slug} size={60} className="!bg-[#F0F0EC] hidden md:grid" />
              <FavButton slug={slug} size={56} className="!bg-[#F0F0EC] md:hidden" />
            </div>
            {sel && (
              <Link href="/selection" className="ulink -mt-2 self-center text-sm font-semibold">
                {t.nav.selection} →
              </Link>
            )}
            {!w.available && <p className="m-0 text-sm text-muted-2">{t.work.reservedNote}</p>}
            <Link href={`/contact?oeuvre=${w.slug}`} className="ulink self-center text-sm font-semibold">
              {t.work.question}
            </Link>
            <div data-work-in className="grid grid-cols-3 gap-2">
              {[
                { I: ShieldCheck, l: t.work.guarantee },
                { I: Truck, l: t.work.shipping },
                { I: Clock, l: t.work.reply },
              ].map(({ I, l }) => (
                <div key={l} className="flex flex-col gap-2 rounded-[18px] bg-paper p-3 text-xs leading-[1.4] md:p-3.5 md:text-[13px]">
                  <I size={20} weight="light" />
                  {l}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <section className="mx-auto w-full max-w-[1600px] px-4">
        <div className="grid gap-10 rounded-[28px] bg-ink p-[22px] pt-7 text-white md:rounded-[36px] md:p-16 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col gap-4 md:gap-5">
            <Eyebrow dark>{t.work.storyEyebrow}</Eyebrow>
            <SplitReveal as="h2" className="m-0 font-display text-[30px] leading-[1.1] md:text-[44px] lg:text-[48px] lg:leading-[1.08]">
              {w.title[locale]}
            </SplitReveal>
            <TextReveal className="m-0 text-sm leading-[1.7] text-mute-dark-2 md:text-base">{w.story[locale]}</TextReveal>
          </div>
          <Reveal className="grid grid-cols-2 content-start gap-x-8 border-t border-ink-3" stagger={0.05} y={20}>
            {story.map((s) => (
              <div key={s.k} data-reveal className="flex flex-col gap-1.5 border-b border-ink-3 py-4 md:py-5">
                <span className="text-xs text-mute-dark md:text-[13px]">{s.k}</span>
                <span className="text-sm md:text-base">{s.v}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="mx-auto flex w-full max-w-[1600px] flex-col gap-6 px-4 md:gap-9 md:px-6">
        <div className="flex items-end justify-between gap-4">
          <SplitReveal as="h2" className="m-0 font-display text-[30px] md:text-[48px]">
            {t.work.similar}
          </SplitReveal>
          <span className="hidden md:block"><ArrowLink href={`/exposition?categorie=${w.category}`}>{t.work.allCat}</ArrowLink></span>
        </div>
        <Reveal className="grid grid-cols-2 gap-x-3 gap-y-6 md:gap-4 lg:grid-cols-4" stagger={0.07}>
          {similar.map((x) => (
            <div key={x.slug} data-reveal>
              <ArtworkCard work={x} sizes="(min-width:1200px) 25vw, 50vw" />
            </div>
          ))}
        </Reveal>
      </section>

      {zoom && <Lightbox src={w.image} alt={w.title[locale]} onClose={() => setZoom(false)} label={t.expo.close} />}
    </div>
  );
}

function Lightbox({ src, alt, onClose, label }: { src: string; alt: string; onClose: () => void; label: string }) {
  const box = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    window.__lenis?.stop();
    if (!reduced()) {
      gsap.fromTo(box.current, { opacity: 0 }, { opacity: 1, duration: 0.4 });
      gsap.fromTo(box.current!.querySelector("[data-lb-img]"), { scale: 0.85, y: 40 }, { scale: 1, y: 0, duration: 0.9, ease: "expo.out" });
    }
    const key = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("keydown", key);
      window.__lenis?.start();
    };
  });
  return (
    <div ref={box} className="fixed inset-0 z-[80] grid place-items-center bg-ink/95 p-4 md:p-10" role="dialog" aria-modal="true" aria-label={alt} onClick={onClose}>
      <div data-lb-img className="relative h-full w-full">
        <Image src={src} alt={alt} fill sizes="100vw" className="object-contain" />
      </div>
      <Magnetic className="absolute right-4 top-4 md:right-8 md:top-8">
        <button type="button" onClick={onClose} aria-label={label} className="icon-btn h-12 w-12 bg-white text-ink">
          <X size={18} weight="bold" />
        </button>
      </Magnetic>
    </div>
  );
}
