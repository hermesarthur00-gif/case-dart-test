"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowRight, Check } from "@phosphor-icons/react";
import { gsap, reduced, useGSAP } from "@/lib/gsap";
import { useLocale } from "@/lib/locale";

export function NewsletterForm({ tone = "dark", id }: { tone?: "dark" | "light"; id: string }) {
  const { t } = useLocale();
  const [done, setDone] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const dark = tone === "dark";
  return (
    <form
      ref={form}
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
        if (!reduced()) gsap.fromTo(form.current, { scale: 0.97 }, { scale: 1, duration: 0.8, ease: "elastic.out(1, 0.4)" });
      }}
      className={`flex items-center gap-1.5 rounded-full p-1.5 pl-5 ${dark ? "bg-ink-2" : "bg-white"}`}
    >
      <label htmlFor={id} className="sr-only">
        {t.common.email}
      </label>
      {done ? (
        <span className={`flex-1 text-sm ${dark ? "text-white" : "text-ink"}`}>{t.common.subscribed}</span>
      ) : (
        <input
          id={id}
          type="email"
          required
          placeholder={t.common.emailPh}
          className={`min-w-0 flex-1 bg-transparent text-sm outline-none ${dark ? "text-white placeholder:text-mute-dark" : "text-ink placeholder:text-muted"}`}
        />
      )}
      <button
        type="submit"
        aria-label={t.common.subscribe}
        className={`icon-btn h-11 w-11 text-white ${done ? "bg-[#2B7A4B]" : "bg-royal hover:scale-105"}`}
      >
        {done ? <Check size={16} weight="bold" /> : <ArrowRight size={16} weight="bold" />}
      </button>
    </form>
  );
}

export default function Footer() {
  const { t, locale, setLocale } = useLocale();
  const root = useRef<HTMLElement>(null);
  const word = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      if (reduced() || !word.current) return;
      const chars = word.current.querySelectorAll("[data-char]");
      gsap.fromTo(
        chars,
        { yPercent: 110 },
        { yPercent: 0, ease: "none", stagger: 0.06, scrollTrigger: { trigger: root.current, start: "top 85%", end: "bottom bottom", scrub: 0.8 } },
      );
      gsap.from(root.current!.querySelectorAll("[data-reveal]"), {
        y: 30,
        opacity: 0,
        stagger: 0.06,
        duration: 1,
        ease: "expo.out",
        scrollTrigger: { trigger: root.current, start: "top 80%", once: true },
      });
    },
    { scope: root },
  );

  const col = "flex flex-col gap-3 text-[15px]";
  const head = "mb-1 text-[13px] uppercase tracking-[0.12em] text-mute-dark";
  const link = "text-mute-dark-2 transition-colors hover:text-white";
  return (
    <footer className="px-4 pb-4 pt-[72px] md:pt-[110px]">
      <section
        ref={root}
        className="mx-auto w-full flex max-w-[1568px] flex-col gap-10 overflow-hidden rounded-[28px] bg-ink px-[22px] pb-[26px] pt-9 text-white md:rounded-[32px] md:px-14 md:pb-8 md:pt-14"
      >
        <div className="flex flex-wrap justify-between gap-x-14 gap-y-10">
          <div className="flex max-w-[380px] flex-[1_1_280px] flex-col gap-4" data-reveal>
            <p className={head}>{t.footer.newsletter}</p>
            <p className="text-[22px] font-medium leading-[1.3]">{t.footer.nlText}</p>
            <NewsletterForm id="nl-footer" />
          </div>
          <div className="grid grid-cols-2 gap-x-16 gap-y-8 md:flex md:flex-wrap" data-reveal>
            <div className={col}>
              <p className={head}>{t.footer.gallery}</p>
              <Link className={link} href="/exposition">{t.nav.exhibition}</Link>
              <Link className={link} href="/exposition?tri=new">{t.footer.newArrivals}</Link>
              <Link className={link} href="/selection">{t.nav.selection}</Link>
              <Link className={link} href="/selection?tab=favoris">{t.nav.favorites}</Link>
            </div>
            <div className={col}>
              <p className={head}>{t.footer.house}</p>
              <Link className={link} href="/a-propos">{t.nav.house}</Link>
              <Link className={link} href="/#encadrement">{t.footer.framing}</Link>
              <Link className={link} href="/contact#visite">{t.footer.privateVisit}</Link>
              <Link className={link} href="/contact">{t.nav.contact}</Link>
            </div>
            <div className={`${col} col-span-2 text-mute-dark-2 md:col-span-1`}>
              <p className={head}>{t.footer.find}</p>
              <span>12 rue des Ateliers</span>
              <span>75003 Paris</span>
              <a className={link} href="mailto:bonjour@casedart.com">bonjour@casedart.com</a>
              <span>{t.nav.hours}</span>
            </div>
          </div>
        </div>
        <p
          ref={word}
          aria-hidden
          className="m-0 flex overflow-hidden whitespace-nowrap font-display text-[min(calc((100vw-76px)/5.35),274px)] leading-[0.9] text-white md:text-[min(calc((100vw-144px)/5.35),274px)]"
        >
          {"CASE D'ART".split("").map((c, i) => (
            <span key={i} data-char className="inline-block" style={{ whiteSpace: "pre" }}>
              {c}
            </span>
          ))}
        </p>
        <div className="flex flex-wrap items-center justify-between gap-x-7 gap-y-3 border-t border-ink-3 pt-6 text-[13px] text-mute-dark">
          <span>{t.footer.rights}</span>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link className="transition-colors hover:text-white" href="/contact">{t.footer.legal}</Link>
            <Link className="transition-colors hover:text-white" href="/contact">{t.footer.privacy}</Link>
            <span className="inline-flex rounded-full bg-ink-2 p-1">
              {(["fr", "en"] as const).map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setLocale(l)}
                  aria-pressed={locale === l}
                  className={`rounded-full px-3 py-1.5 font-semibold transition-colors duration-300 ${locale === l ? "bg-white text-ink" : "text-mute-dark-2 hover:text-white"}`}
                >
                  {l === "fr" ? "FR · €" : "EN · $"}
                </button>
              ))}
            </span>
          </div>
        </div>
      </section>
    </footer>
  );
}
