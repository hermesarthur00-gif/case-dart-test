"use client";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, CaretDown, Check, Clock, Envelope, MapPin, Phone } from "@phosphor-icons/react";
import { gsap, reduced, useGSAP } from "@/lib/gsap";
import { useLocale } from "@/lib/locale";
import { useIslandZone } from "@/lib/useIslandZone";
import { ARTWORKS, getArtwork } from "@/lib/data";
import { fmt } from "@/lib/i18n";
import { SplitReveal, TextReveal } from "@/components/Reveal";
import { Eyebrow } from "@/components/ui/Section";
import Roll from "@/components/Roll";

const SLOTS = ["11h00", "13h30", "15h00", "17h30"];
const DATES = [15, 16, 17, 18, 19];

export default function ContactView() {
  const { t, locale } = useLocale();
  const params = useSearchParams();
  const pre = getArtwork(params.get("oeuvre") ?? "");
  const [topic, setTopic] = useState(0);
  const [work, setWork] = useState(pre?.slug ?? "");
  const [sent, setSent] = useState(false);
  const [day, setDay] = useState(2);
  const [slot, setSlot] = useState(2);
  const [booked, setBooked] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const visit = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  useIslandZone(visit, t.contact.visitEyebrow, {
    label: t.island.ctaVisit,
    action: () => document.getElementById("book-btn")?.click(),
  });

  useGSAP(
    () => {
      if (reduced()) return;
      gsap.from("[data-ct-in]", { y: 40, opacity: 0, stagger: 0.08, duration: 1.1, ease: "expo.out", delay: 0.9 });
      gsap.from("[data-road]", { scaleX: 0, transformOrigin: "0% 50%", stagger: 0.12, duration: 1.4, ease: "expo.inOut", delay: 1.1 });
      gsap.from("[data-pin]", { y: -40, opacity: 0, duration: 1, ease: "bounce.out", delay: 1.8 });
      gsap.to("[data-pin-pulse]", { scale: 2.4, opacity: 0, repeat: -1, duration: 1.8, ease: "power2.out" });
      gsap.from("[data-visit-in]", { y: 30, opacity: 0, stagger: 0.05, duration: 1, ease: "expo.out", scrollTrigger: { trigger: visit.current, start: "top 70%", once: true } });
    },
    { scope: root },
  );

  const onSend = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    if (!reduced()) gsap.fromTo(formRef.current, { scale: 0.98 }, { scale: 1, duration: 0.9, ease: "elastic.out(1, 0.45)" });
  };

  const label = "flex flex-col gap-2 text-[13px] font-semibold text-[#33332F]";
  const input = "input !bg-[#F9F9F7] focus:!bg-white";
  const bookLabel = fmt(t.contact.book, { day: `${t.contact.dayNames[day]} ${DATES[day]}`, slot: SLOTS[slot] });

  return (
    <div ref={root} className="flex flex-col gap-[64px] pt-[96px] md:gap-[110px] md:pt-[124px]">
      <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-5 px-4 md:gap-12">
        <header className="flex flex-wrap items-end justify-between gap-5 md:gap-8 md:px-2">
          <div className="flex flex-col gap-2.5 md:gap-4">
            <p data-ct-in className="m-0 text-xs text-muted md:text-[13px]">
              {t.nav.home} / <span className="text-ink">{t.nav.contact}</span>
            </p>
            <SplitReveal as="h1" immediate delay={0.8} className="m-0 font-display text-[50px] leading-none md:text-[80px] lg:text-[96px] lg:leading-[0.95]">
              {t.contact.title}
            </SplitReveal>
          </div>
          <TextReveal immediate delay={1} className="m-0 max-w-[440px] text-sm leading-[1.6] text-muted-2 md:text-[17px]">
            {t.contact.text}
          </TextReveal>
        </header>

        <div className="grid items-start gap-4 lg:grid-cols-[1.15fr_1fr]">
          <form ref={formRef} onSubmit={onSend} data-ct-in className="flex flex-col gap-3.5 rounded-[26px] bg-white p-[18px] pt-5 md:gap-[22px] md:rounded-[32px] md:p-11">
            <div className={label}>
              {t.contact.about}
              <div className="grid grid-cols-2 gap-1.5 md:grid-cols-4 md:gap-2" role="radiogroup">
                {t.contact.topics.map((x, i) => (
                  <button
                    key={x}
                    type="button"
                    role="radio"
                    aria-checked={topic === i}
                    onClick={() => setTopic(i)}
                    className={`h-[42px] rounded-[12px] text-[13px] font-semibold transition-[color,background-color,border-color,opacity,scale,rotate,translate,box-shadow] duration-300 md:h-12 md:rounded-[14px] md:text-sm ${topic === i ? "bg-ink text-white" : "border border-line bg-white hover:border-line-2"}`}
                  >
                    {x}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid gap-3.5 md:grid-cols-2">
              <label className={label}>{t.contact.name}<input name="name" required autoComplete="name" placeholder="Claire Dumas" className={`${input} placeholder:text-muted`} /></label>
              <label className={label}>{t.contact.email}<input name="email" type="email" required autoComplete="email" placeholder="vous@exemple.com" className={`${input} placeholder:text-muted`} /></label>
            </div>
            <div className="hidden gap-3.5 md:grid md:grid-cols-2">
              <label className={label}>{t.contact.phoneOpt}<input name="phone" type="tel" autoComplete="tel" placeholder="+33 6 00 00 00 00" className={`${input} placeholder:text-muted`} /></label>
              <label className={label}>
                {t.contact.concerned}
                <span className="relative">
                  {work && (
                    <span className="pointer-events-none absolute left-3 top-1/2 h-[30px] w-[30px] -translate-y-1/2 overflow-hidden rounded-lg">
                      <Image src={getArtwork(work)!.image} alt="" fill sizes="30px" className="object-cover" />
                    </span>
                  )}
                  <select value={work} onChange={(e) => setWork(e.target.value)} className={`${input} appearance-none pr-10 ${work ? "pl-[52px]" : ""}`}>
                    <option value="">{t.contact.none}</option>
                    {ARTWORKS.map((w) => (
                      <option key={w.slug} value={w.slug}>
                        {w.title[locale]}
                      </option>
                    ))}
                  </select>
                  <CaretDown size={14} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2" />
                </span>
              </label>
            </div>
            <label className={label}>{t.contact.message}<textarea name="message" required placeholder={t.contact.messagePh} className={`${input} min-h-[110px] placeholder:text-muted md:min-h-[160px]`} /></label>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <span className="hidden text-[13px] text-muted md:inline">{sent ? t.contact.sent : t.contact.replyNote}</span>
              <button
                type="submit"
                className={`group/s flex h-[54px] w-full items-center justify-between gap-4 rounded-full pl-5 pr-[7px] text-[15px] font-semibold text-white transition-colors duration-500 md:h-[58px] md:w-auto md:pl-[26px] md:pr-2 ${sent ? "bg-[#2B7A4B]" : "bg-royal hover:bg-[#1a33c0]"}`}
              >
                <Roll value={sent ? "✓" : t.contact.send} />
                <span className="icon-btn h-10 w-10 bg-white text-royal transition-transform duration-500 group-hover/s:translate-x-1 md:h-[42px] md:w-[42px]">
                  {sent ? <Check size={16} weight="bold" className="text-[#2B7A4B]" /> : <ArrowRight size={16} weight="bold" />}
                </span>
              </button>
              {sent && <span className="text-[13px] text-muted md:hidden">{t.contact.sent}</span>}
            </div>
          </form>

          <div className="flex flex-col gap-2.5 md:gap-4">
            <div data-ct-in className="relative h-[220px] overflow-hidden rounded-[26px] bg-[#E2E2DE] md:h-[330px] md:rounded-[32px]" role="img" aria-label={t.contact.mapLabel}>
              <span data-road className="absolute -left-5 -right-5 top-[36%] h-2.5 rotate-[-8deg] bg-white md:h-3.5" />
              <span data-road className="absolute -left-5 -right-5 top-[72%] h-1.5 rotate-[4deg] bg-white md:h-2" />
              <span className="absolute -bottom-5 -top-5 left-[28%] w-2.5 rotate-[14deg] bg-white md:w-3" />
              <span className="absolute -bottom-5 -top-5 left-[66%] w-1.5 rotate-[-6deg] bg-white md:w-2" />
              <span className="absolute left-[6%] top-[48%] h-[60px] w-[120px] rounded-[14px] bg-[#D3D3CE]" />
              <span className="absolute right-[4%] top-[9%] h-20 w-[150px] rounded-[14px] bg-[#D3D3CE]" />
              <span data-pin className="absolute left-[42%] top-[30%] flex flex-col items-center gap-1.5">
                <span className="inline-flex h-[30px] items-center rounded-full bg-ink px-3 text-xs font-semibold text-white md:h-9 md:px-3.5 md:text-[13px]">Case d&apos;art</span>
                <span className="relative grid place-items-center">
                  <span data-pin-pulse className="absolute h-[18px] w-[18px] rounded-full bg-royal/40" />
                  <span className="relative h-3.5 w-3.5 rounded-full bg-royal shadow-[0_0_0_6px_rgba(35,64,216,0.2)] md:h-[18px] md:w-[18px]" />
                </span>
              </span>
              <span className="notch notch-br notch-sm md:[--r:26px] md:[--p:10px]">
                <span className="pl-2.5 pr-0.5 text-[13px] font-semibold md:pl-3 md:text-sm">{t.contact.route}</span>
                <a
                  href="https://www.openstreetmap.org/search?query=rue%20des%20Ateliers%20Paris"
                  target="_blank"
                  rel="noreferrer"
                  aria-label={t.contact.route}
                  className="icon-btn h-10 w-10 bg-ink text-white transition-transform duration-500 hover:rotate-45 md:h-[46px] md:w-[46px]"
                >
                  <ArrowUpRight size={16} />
                </a>
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2.5 md:gap-4">
              {[
                { I: MapPin, k: t.contact.address, v: <>12 rue des Ateliers<br />75003 Paris</> },
                { I: Clock, k: t.contact.hours, v: <>{t.nav.hours.split(" · ")[0]}<br />{t.nav.hours.split(" · ")[1]}</> },
                { I: Envelope, k: t.contact.email, v: <a href="mailto:bonjour@casedart.com" className="ulink break-all">bonjour@casedart.com</a> },
                { I: Phone, k: t.contact.phone, v: <a href="tel:+33142000000" className="ulink">+33 1 42 00 00 00</a> },
              ].map(({ I, k, v }) => (
                <div key={k} data-ct-in className="flex flex-col gap-1 rounded-[22px] bg-white p-4 text-sm leading-[1.45] md:gap-2.5 md:rounded-[28px] md:p-[26px] md:text-base">
                  <I size={22} weight="light" className="hidden md:block" />
                  <span className="text-xs text-muted md:text-[13px]">{k}</span>
                  <span>{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <section ref={visit} id="visite" className="mx-auto w-full max-w-[1600px] scroll-mt-28 px-4" style={{ ["--bg" as string]: "#F5F5F3" }}>
        <div className="relative grid items-center gap-6 rounded-[28px] bg-ink p-[18px] pt-[26px] text-white md:gap-14 md:rounded-[36px] md:p-14 lg:grid-cols-[1fr_1.1fr]">
          <span className="notch notch-tr hidden md:flex">
            <span className="inline-flex h-[46px] items-center rounded-full bg-royal px-[18px] text-[13px] font-semibold">{t.contact.visitTag}</span>
          </span>
          <div className="flex flex-col gap-3.5 md:gap-[18px]">
            <span className="w-max rounded-full bg-royal px-3 py-1.5 text-xs font-semibold md:hidden">{t.contact.visitEyebrow}</span>
            <Eyebrow dark className="hidden md:block">{t.contact.visitEyebrow}</Eyebrow>
            <SplitReveal as="h2" className="m-0 font-display text-[28px] leading-[1.1] md:text-[48px] lg:text-[56px] lg:leading-[1.04]">
              {t.contact.visitTitle}
            </SplitReveal>
            <TextReveal className="m-0 hidden text-base leading-[1.65] text-mute-dark-2 md:block">{t.contact.visitText}</TextReveal>
          </div>
          <div className="flex flex-col gap-3.5">
            <div className="grid grid-cols-5 gap-1.5 md:gap-2" role="radiogroup" aria-label="Date">
              {t.contact.days.map((d, i) => (
                <button
                  key={d}
                  type="button"
                  data-visit-in
                  role="radio"
                  aria-checked={day === i}
                  onClick={() => { setDay(i); setBooked(false); }}
                  className={`flex h-[66px] flex-col items-center justify-center gap-0.5 rounded-[14px] border transition-[translate,background-color,border-color,color] duration-500 ease-[var(--ease-expo)] md:h-[82px] md:gap-1 md:rounded-[18px] ${
                    day === i ? "-translate-y-1 border-white bg-white text-ink" : "border-[#2E2E2E] hover:border-[#555]"
                  }`}
                >
                  <span className="text-[11px] opacity-70 md:text-xs">{d}</span>
                  <span className="font-display text-[19px] md:text-2xl">{DATES[i]}</span>
                </button>
              ))}
            </div>
            <div className="grid grid-cols-4 gap-1.5 md:gap-2" role="radiogroup" aria-label="Heure">
              {SLOTS.map((s, i) => (
                <button
                  key={s}
                  type="button"
                  data-visit-in
                  role="radio"
                  aria-checked={slot === i}
                  onClick={() => { setSlot(i); setBooked(false); }}
                  className={`h-[42px] rounded-[12px] border text-[13px] font-semibold transition-colors duration-300 md:h-12 md:rounded-[14px] md:text-sm ${
                    slot === i ? "border-royal bg-royal" : "border-[#2E2E2E] hover:border-[#555]"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
            <button
              id="book-btn"
              type="button"
              data-visit-in
              onClick={() => setBooked(true)}
              className={`group/b mt-1 flex h-[54px] items-center justify-between rounded-full pl-5 pr-[7px] text-sm font-semibold transition-colors duration-500 md:h-[58px] md:pl-[26px] md:pr-2 md:text-[15px] ${booked ? "bg-[#2B7A4B] text-white" : "bg-white text-ink"}`}
            >
              <Roll value={booked ? `✓ ${bookLabel.replace(/^\S+\s/, "")}` : bookLabel} />
              <span className="icon-btn h-10 w-10 bg-royal text-white transition-transform duration-500 group-hover/b:rotate-45 md:h-[42px] md:w-[42px]">
                {booked ? <Check size={16} weight="bold" /> : <ArrowUpRight size={16} />}
              </span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
