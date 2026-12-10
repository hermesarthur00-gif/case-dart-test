"use client";
import Link from "next/link";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, CaretDown, Check, X } from "@phosphor-icons/react";
import { gsap, reduced, useGSAP } from "@/lib/gsap";
import { useLocale } from "@/lib/locale";
import { useStore } from "@/lib/store";
import { FRAMES, catLabel, getArtwork } from "@/lib/data";
import { SplitReveal } from "@/components/Reveal";
import Roll from "@/components/Roll";
import AddButton from "@/components/AddButton";
import { PillLink } from "@/components/ui/Buttons";

const COUNTRIES = ["France", "Belgique", "Suisse", "Luxembourg", "Allemagne", "Italie", "Espagne", "Royaume-Uni", "Pays-Bas", "États-Unis", "Canada", "Côte d'Ivoire", "Sénégal", "Bénin", "Maroc", "Autre"];

export default function SelectionView() {
  const { t, locale, price } = useLocale();
  const router = useRouter();
  const params = useSearchParams();
  const [tab, setTab] = useState<"sel" | "fav">(params.get("tab") === "favoris" ? "fav" : "sel");
  const selection = useStore((s) => s.selection);
  const favorites = useStore((s) => s.favorites);
  const remove = useStore((s) => s.remove);
  const setFrame = useStore((s) => s.setFrame);
  const submit = useStore((s) => s.submit);
  const root = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const pill = useRef<HTMLSpanElement>(null);
  const [contactBy, setContactBy] = useState(0);
  const [error, setError] = useState("");

  const items = selection.map((s) => ({ ...s, w: getArtwork(s.slug)! })).filter((x) => x.w);
  const favs = favorites.map((s) => getArtwork(s)!).filter(Boolean);
  const lineTotal = (slug: string, frame: string) => {
    const w = getArtwork(slug)!;
    return w.price + (w.framable ? (FRAMES.find((f) => f.key === frame)?.add ?? 0) : 0);
  };
  const total = items.reduce((a, x) => a + lineTotal(x.slug, x.frame), 0);

  useEffect(() => {
    setTab(params.get("tab") === "favoris" ? "fav" : "sel");
  }, [params]);

  // Pastille d'onglet qui glisse
  useEffect(() => {
    const box = tabsRef.current;
    const p = pill.current;
    if (!box || !p) return;
    const btn = box.querySelector<HTMLElement>(`[data-tab='${tab}']`);
    if (!btn) return;
    const go = { x: btn.offsetLeft - 5, width: btn.offsetWidth };
    reduced() ? gsap.set(p, go) : gsap.to(p, { ...go, duration: 0.6, ease: "expo.out" });
  }, [tab, locale, items.length, favs.length]);

  useGSAP(
    () => {
      if (reduced()) return;
      gsap.from("[data-sel-in]", { y: 40, opacity: 0, stagger: 0.08, duration: 1.1, ease: "expo.out", delay: 0.85 });
    },
    { scope: root },
  );

  const removeItem = (slug: string, el: HTMLElement | null) => {
    if (!el || reduced()) return remove(slug);
    gsap.timeline({ onComplete: () => remove(slug) })
      .to(el, { x: 60, opacity: 0, duration: 0.4, ease: "power2.in" })
      .to(el, { height: 0, marginTop: 0, paddingTop: 0, paddingBottom: 0, duration: 0.45, ease: "expo.inOut" });
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!items.length) {
      setError(t.sel.needItems);
      return;
    }
    const fd = new FormData(e.currentTarget);
    const first = String(fd.get("first") ?? "").trim();
    const ref = "DA-" + new Date().toISOString().slice(2, 10).replace(/-/g, "").slice(0, 4) + "-" + String(Math.floor(1000 + Math.random() * 9000));
    submit({ name: first, email: String(fd.get("email") ?? ""), items: selection, ref });
    router.push("/selection/confirmation");
  };

  const tabBtn = (k: "sel" | "fav", label: string, n: number) => (
    <button
      type="button"
      role="tab"
      data-tab={k}
      aria-selected={tab === k}
      onClick={() => {
        setTab(k);
        router.replace(k === "fav" ? "/selection?tab=favoris" : "/selection", { scroll: false });
      }}
      className={`relative z-[1] inline-flex h-[42px] items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors duration-500 md:h-[46px] md:px-[22px] ${tab === k ? "text-white" : "text-muted-2"}`}
    >
      {label}
      <span className={`grid h-[22px] min-w-[22px] place-items-center rounded-full px-1.5 text-xs transition-colors duration-500 ${tab === k ? (k === "sel" ? "bg-royal" : "bg-white text-ink") : "bg-[#F0F0EC] text-ink"}`}>
        <Roll value={n} />
      </span>
    </button>
  );

  const label = "flex flex-col gap-2 text-[13px] font-semibold text-[#33332F]";

  return (
    <div ref={root} className="mx-auto w-full flex max-w-[1600px] flex-col gap-6 px-4 pt-[96px] md:gap-12 md:pt-[124px]">
      <header className="flex flex-wrap items-end justify-between gap-5 md:px-2">
        <div className="flex flex-col gap-2.5 md:gap-4">
          <p data-sel-in className="m-0 text-xs text-muted md:text-[13px]">
            <Link href="/" className="ulink">{t.nav.home}</Link> / <span className="text-ink">{t.sel.title}</span>
          </p>
          <SplitReveal as="h1" immediate delay={0.8} className="m-0 font-display text-[46px] leading-none md:text-[72px] lg:text-[88px] lg:leading-[0.95]">
            {t.sel.title}
          </SplitReveal>
        </div>
        <div ref={tabsRef} role="tablist" data-sel-in className="relative grid w-full grid-cols-2 rounded-full border border-line bg-white p-[5px] md:inline-flex md:w-auto">
          <span ref={pill} aria-hidden className="absolute left-[5px] top-[5px] h-[42px] rounded-full bg-ink md:h-[46px]" />
          {tabBtn("sel", t.sel.tabSel, items.length)}
          {tabBtn("fav", t.sel.tabFav, favs.length)}
        </div>
      </header>

      {tab === "sel" ? (
        <div className="grid items-start gap-4 lg:grid-cols-[1fr_minmax(420px,0.8fr)]">
          <div className="flex min-w-0 flex-col gap-3">
            {items.length === 0 ? (
              <div data-sel-in className="flex flex-col items-start gap-5 rounded-[28px] bg-white p-7 md:p-10">
                <p className="m-0 font-display text-2xl md:text-3xl">{t.sel.emptySel}</p>
                <PillLink href="/exposition">{t.sel.browse}</PillLink>
              </div>
            ) : (
              items.map((it) => (
                <SelItem key={it.slug} it={it} onRemove={removeItem} onFrame={(f) => setFrame(it.slug, f)} lineTotal={lineTotal(it.slug, it.frame)} />
              ))
            )}
            {items.length > 0 && (
              <div data-sel-in className="flex flex-col justify-between gap-4 rounded-[24px] bg-ink p-5 text-white md:flex-row md:items-center md:rounded-[28px] md:p-8">
                <div className="flex flex-col gap-1.5">
                  <span className="text-xs text-mute-dark md:text-[13px]">
                    {t.sel.estimate} · {items.length} {items.length > 1 ? t.common.works : t.common.work}
                  </span>
                  <span className="font-display text-[34px] md:text-[44px]">
                    <Roll value={price(total)} />
                  </span>
                </div>
                <p className="m-0 max-w-[300px] text-xs leading-[1.55] text-mute-dark-2 md:text-[13px]">{t.sel.estimateNote}</p>
              </div>
            )}
          </div>

          <form id="demande" onSubmit={onSubmit} data-sel-in className="flex min-w-0 flex-col gap-4 rounded-[28px] bg-white p-5 pt-6 md:gap-[22px] md:rounded-[32px] md:p-10 lg:sticky lg:top-[100px]">
            <div className="flex flex-col gap-2 md:gap-2.5">
              <span className="text-[11px] uppercase tracking-[0.14em] text-muted md:text-[13px]">{t.sel.formEyebrow}</span>
              <h2 className="m-0 font-display text-[28px] font-normal leading-[1.08] md:text-[40px]">{t.sel.formTitle}</h2>
              <p className="m-0 text-[13px] leading-[1.55] text-muted-2 md:text-[15px]">{t.sel.formText}</p>
            </div>
            <div className="grid grid-cols-2 gap-2.5 md:gap-3.5">
              <label className={label}>{t.sel.first}<input name="first" required autoComplete="given-name" className="input" /></label>
              <label className={label}>{t.sel.last}<input name="last" required autoComplete="family-name" className="input" /></label>
            </div>
            <label className={label}>{t.sel.email}<input name="email" type="email" required autoComplete="email" className="input" /></label>
            <div className="grid gap-2.5 md:grid-cols-2 md:gap-3.5">
              <label className={label}>{t.sel.phone}<input name="phone" type="tel" autoComplete="tel" placeholder="+33 6 00 00 00 00" className="input placeholder:text-muted" /></label>
              <label className={label}>
                {t.sel.country}
                <span className="relative">
                  <select name="country" defaultValue="France" className="input appearance-none pr-10">
                    {COUNTRIES.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                  <CaretDown size={14} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2" />
                </span>
              </label>
            </div>
            <div className={label}>
              {t.sel.contactBy}
              <div className="grid grid-cols-3 gap-1.5 md:gap-2" role="radiogroup">
                {[t.sel.byEmail, t.sel.byPhone, t.sel.byVideo].map((x, i) => (
                  <button
                    key={x}
                    type="button"
                    role="radio"
                    aria-checked={contactBy === i}
                    onClick={() => setContactBy(i)}
                    className={`h-[42px] rounded-[12px] text-[13px] font-semibold transition-[color,background-color,border-color,opacity,scale,rotate,translate,box-shadow] duration-300 md:h-[46px] md:rounded-[14px] md:text-sm ${contactBy === i ? "border-[1.5px] border-ink bg-paper" : "border border-line hover:border-line-2"}`}
                  >
                    {x}
                  </button>
                ))}
              </div>
            </div>
            <label className={label}>{t.sel.message}<textarea name="message" rows={4} placeholder={t.sel.messagePh} className="input min-h-[110px] placeholder:text-muted" /></label>
            <label className="flex items-start gap-3 text-[13px] leading-[1.5] text-muted-2">
              <input type="checkbox" required className="peer sr-only" />
              <span className="mt-px grid h-5 w-5 flex-none place-items-center rounded-md border-[1.5px] border-[#BDBDB8] text-transparent transition-[color,background-color,border-color,opacity,scale,rotate,translate,box-shadow] peer-checked:border-ink peer-checked:bg-ink peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-royal">
                <Check size={12} weight="bold" />
              </span>
              {t.sel.consent}
            </label>
            {error && <p className="m-0 text-sm font-semibold text-[#B3362C]">{error}</p>}
            <button type="submit" className="group/s flex h-14 items-center justify-between rounded-full bg-royal pl-[22px] pr-[7px] text-[15px] font-semibold text-white transition-colors hover:bg-[#1a33c0] md:h-[60px] md:pl-[26px] md:pr-2 md:text-base">
              {t.sel.send}
              <span className="icon-btn h-[42px] w-[42px] bg-white text-royal transition-transform duration-500 group-hover/s:translate-x-1 md:h-11 md:w-11">
                <ArrowRight size={17} weight="bold" />
              </span>
            </button>
          </form>
        </div>
      ) : (
        <div className="flex flex-col gap-5">
          {favs.length === 0 ? (
            <div className="flex flex-col items-start gap-5 rounded-[28px] bg-white p-7 md:p-10">
              <p className="m-0 font-display text-2xl md:text-3xl">{t.sel.emptyFav}</p>
              <PillLink href="/exposition">{t.sel.browse}</PillLink>
            </div>
          ) : (
            <>
              <p className="m-0 text-sm text-muted">
                {favs.length} {t.sel.favNote}
              </p>
              <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
                {favs.map((w) => (
                  <article key={w.slug} className="group relative h-[240px] overflow-hidden rounded-[22px] bg-stone md:h-[340px] md:rounded-[26px]">
                    <Link href={`/oeuvres/${w.slug}`} className="absolute inset-0" aria-label={w.title[locale]}>
                      <Image src={w.image} alt={w.title[locale]} fill sizes="(min-width:1200px) 25vw, 50vw" className="zoom-img object-cover" />
                    </Link>
                    <span className="notch notch-bl notch-sm">
                      <span className="flex flex-col py-0.5 pl-3 pr-1.5 md:pl-4">
                        <span className="text-[13px] font-semibold md:text-[15px]">{w.title[locale]}</span>
                        <span className="text-xs text-muted md:text-[13px]">{price(w.price)}</span>
                      </span>
                    </span>
                    <span className="absolute bottom-3 right-3 z-[2]">
                      <AddButton slug={w.slug} image={w.image} size={42} disabled={!w.available} />
                    </span>
                  </article>
                ))}
              </div>
            </>
          )}
        </div>
      )}
      {tab === "sel" && favs.length > 0 && items.length > 0 && (
        <section className="flex flex-col gap-4 pt-6 md:gap-5 md:pt-10">
          <div className="flex items-end justify-between">
            <h2 className="m-0 font-display text-[28px] font-normal md:text-[36px]">{t.sel.favTitle}</h2>
            <span className="text-[13px] text-muted md:text-sm">
              {favs.length} {t.sel.favNote}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {favs.slice(0, 4).map((w) => (
              <Link key={w.slug} href={`/oeuvres/${w.slug}`} className="group relative h-[200px] overflow-hidden rounded-[22px] md:h-[300px] md:rounded-[24px]">
                <Image src={w.image} alt={w.title[locale]} fill sizes="25vw" className="zoom-img object-cover" />
                <span className="notch notch-bl notch-sm">
                  <span className="flex flex-col py-0.5 pl-3 pr-1.5">
                    <span className="text-[13px] font-semibold">{w.title[locale]}</span>
                    <span className="text-xs text-muted">{price(w.price)}</span>
                  </span>
                </span>
                <span className="absolute bottom-3 right-3 grid h-10 w-10 place-items-center rounded-full bg-royal text-white transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight size={16} />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function SelItem({
  it,
  onRemove,
  onFrame,
  lineTotal,
}: {
  it: { slug: string; frame: string; w: NonNullable<ReturnType<typeof getArtwork>> };
  onRemove: (slug: string, el: HTMLElement | null) => void;
  onFrame: (f: string) => void;
  lineTotal: number;
}) {
  const { t, locale, price } = useLocale();
  const ref = useRef<HTMLElement>(null);
  const w = it.w;
  const fr = FRAMES.find((f) => f.key === it.frame) ?? FRAMES[0];
  return (
    <article ref={ref} data-sel-in className="flex gap-3.5 overflow-hidden rounded-[24px] bg-white p-2 md:gap-6 md:rounded-[28px] md:p-3" style={{ ["--bg" as string]: "#FFFFFF" }}>
      <div className="relative h-[136px] w-[112px] flex-none overflow-hidden rounded-[18px] md:h-[260px] md:w-[220px] md:rounded-[20px]">
        <Image src={w.image} alt={w.title[locale]} fill sizes="220px" className="object-cover" />
        <span className="notch notch-br notch-sm">
          <Link href={`/oeuvres/${w.slug}`} aria-label={t.common.seeWork} className="icon-btn h-8 w-8 bg-ink text-white transition-transform duration-500 hover:rotate-45 md:h-11 md:w-11">
            <ArrowUpRight size={14} />
          </Link>
        </span>
      </div>
      <div className="flex min-w-0 flex-1 flex-col justify-between gap-3 py-1.5 pr-1.5 md:gap-[18px] md:py-3.5 md:pr-3.5">
        <div className="flex justify-between gap-3">
          <div className="flex min-w-0 flex-col gap-1 md:gap-1.5">
            <span className="text-[11px] uppercase tracking-[0.12em] text-muted md:text-xs">{catLabel(w.category, locale)}</span>
            <h2 className="m-0 truncate font-display text-[21px] font-normal leading-[1.05] md:text-[34px]">{w.title[locale]}</h2>
            <span className="hidden text-sm text-muted md:block">
              {w.medium[locale]} · {w.dimensions}
            </span>
          </div>
          <button type="button" onClick={() => onRemove(w.slug, ref.current)} aria-label={t.sel.remove} className="icon-btn h-8 w-8 border border-line text-muted transition-colors hover:border-ink hover:bg-ink hover:text-white md:h-10 md:w-10">
            <X size={13} weight="bold" />
          </button>
        </div>
        <div className="hidden flex-wrap gap-2 md:flex">
          {w.framable ? (
            <span className="relative">
              <select
                value={it.frame}
                onChange={(e) => onFrame(e.target.value)}
                aria-label={t.sel.editFrame}
                className="h-9 appearance-none rounded-full bg-paper pl-9 pr-9 text-[13px] outline-none transition-colors hover:bg-surface"
              >
                {FRAMES.map((f) => (
                  <option key={f.key} value={f.key}>
                    {f.label[locale]}
                  </option>
                ))}
              </select>
              <span className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 rounded-[3px]" style={{ border: `3px solid ${fr.key === "none" ? "#BDBDB8" : fr.color}` }} />
              <CaretDown size={12} className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
            </span>
          ) : (
            <span className="inline-flex h-9 items-center rounded-full bg-paper px-3.5 text-[13px]">{t.sel.pieceUnique}</span>
          )}
          <span className="inline-flex h-9 items-center rounded-full bg-paper px-3.5 text-[13px] font-semibold text-[#2B7A4B]">● {t.common.available}</span>
        </div>
        <div className="flex items-end justify-between md:border-t md:border-[#ECECE8] md:pt-4">
          <span className="text-xs text-muted md:hidden">{w.framable ? fr.label[locale] : t.sel.pieceUnique}</span>
          <Link href={`/oeuvres/${w.slug}`} className="ulink hidden text-[13px] font-semibold md:inline">
            {t.sel.editFrame}
          </Link>
          <span className="flex flex-col items-end">
            <span className="hidden text-xs text-muted md:block">
              {w.framable && fr.add ? `${price(w.price)} ${t.sel.plusFrame} ${price(fr.add)}` : t.sel.pieceUnique}
            </span>
            <span className="text-[17px] font-semibold md:text-[22px]">
              <Roll value={price(lineTotal)} />
            </span>
          </span>
        </div>
      </div>
    </article>
  );
}
