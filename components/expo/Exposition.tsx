"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { CaretDown, MagnifyingGlass, Rows, SlidersHorizontal, SquaresFour, X } from "@phosphor-icons/react";
import { Flip, gsap, reduced, useGSAP } from "@/lib/gsap";
import { useLocale } from "@/lib/locale";
import { useIslandZone } from "@/lib/useIslandZone";
import { useStore } from "@/lib/store";
import { CATEGORIES, COLORS, SIZES, TECHNIQUES, type CategoryKey } from "@/lib/data";
import { fmt } from "@/lib/i18n";
import ArtworkCard from "@/components/ArtworkCard";
import { SplitReveal, TextReveal } from "@/components/Reveal";
import FilterControls from "./FilterControls";
import { applyFilters, PRICE_MAX, PRICE_MIN, useFilters, type Filters, type Sort } from "./useFilters";

const PAGE = 12;

function Sheet({ open, onClose, children, footer, title, closeLabel }: { open: boolean; onClose: () => void; children: React.ReactNode; footer: React.ReactNode; title: string; closeLabel: string }) {
  const [mounted, setMounted] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const back = useRef<HTMLDivElement>(null);
  const drag = useRef<{ y0: number; t0: number; dy: number } | null>(null);

  useEffect(() => {
    if (open) setMounted(true);
  }, [open]);

  useLayoutEffect(() => {
    if (!mounted || !panel.current) return;
    if (open) {
      window.__lenis?.stop();
      if (reduced()) return;
      gsap.fromTo(panel.current, { yPercent: 100 }, { yPercent: 0, duration: 0.75, ease: "expo.out" });
      gsap.fromTo(back.current, { opacity: 0 }, { opacity: 1, duration: 0.4 });
      gsap.from(panel.current.querySelectorAll("[data-sheet-in]"), { y: 24, opacity: 0, stagger: 0.04, duration: 0.7, ease: "expo.out", delay: 0.15 });
    } else {
      window.__lenis?.start();
      if (reduced()) return setMounted(false);
      gsap.to(panel.current, { yPercent: 100, y: 0, duration: 0.5, ease: "expo.in", onComplete: () => setMounted(false) });
      gsap.to(back.current, { opacity: 0, duration: 0.4 });
    }
  }, [open, mounted]);

  if (!mounted) return null;
  const down = (e: React.PointerEvent) => {
    drag.current = { y0: e.clientY, t0: performance.now(), dy: 0 };
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };
  const move = (e: React.PointerEvent) => {
    if (!drag.current) return;
    const dy = Math.max(0, e.clientY - drag.current.y0);
    drag.current.dy = dy;
    gsap.set(panel.current, { y: dy });
  };
  const up = () => {
    if (!drag.current) return;
    const { dy, t0 } = drag.current;
    const v = dy / Math.max(1, performance.now() - t0);
    drag.current = null;
    if (dy > 120 || v > 0.6) onClose();
    else gsap.to(panel.current, { y: 0, duration: 0.6, ease: "elastic.out(1, 0.6)" });
  };

  return (
    <div className="fixed inset-0 z-[65] lg:hidden" role="dialog" aria-modal="true" aria-label={title}>
      <div ref={back} className="absolute inset-0 bg-ink/55" onClick={onClose} />
      <div ref={panel} className="absolute inset-x-0 bottom-0 mx-auto w-full flex max-h-[92svh] max-w-[640px] flex-col rounded-t-[30px] bg-white">
        <div className="cursor-grab touch-none px-5 pt-2.5 active:cursor-grabbing" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
          <span aria-hidden className="mx-auto block h-1 w-10 rounded bg-[#DCDCD8]" />
          <div className="flex items-center justify-between pb-2.5 pt-3">
            <h2 className="m-0 font-display text-[28px] font-normal">{title}</h2>
            <button type="button" onClick={onClose} onPointerDown={(e) => e.stopPropagation()} aria-label={closeLabel} className="icon-btn h-10 w-10 bg-[#F0F0EC]">
              <X size={16} weight="bold" />
            </button>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto overscroll-contain px-5" data-lenis-prevent>
          {children}
        </div>
        <div className="grid grid-cols-[1fr_1.8fr] gap-2 border-t border-[#ECECE8] px-5 pb-[max(26px,env(safe-area-inset-bottom))] pt-3.5">{footer}</div>
      </div>
    </div>
  );
}

export default function Exposition() {
  const { t, locale, price } = useLocale();
  const params = useSearchParams();
  const initialCat = params.get("categorie") as CategoryKey | null;
  const initialSort = (params.get("tri") as Sort | null) ?? "new";
  const { f, setF, toggle, activeCount } = useFilters({
    cats: initialCat && CATEGORIES.some((c) => c.key === initialCat) ? [initialCat] : [],
    sort: ["new", "priceAsc", "priceDesc", "title"].includes(initialSort) ? initialSort : "new",
  });
  const [sheet, setSheet] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);
  const [dense, setDense] = useState(false);
  const [limit, setLimit] = useState(PAGE);
  const list = useMemo(() => applyFilters(f, locale), [f, locale]);
  const shown = list.slice(0, limit);
  const count = useStore((s) => s.selection.length);
  const root = useRef<HTMLDivElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const flipState = useRef<Flip.FlipState | null>(null);
  useIslandZone(root, fmt(t.island.exhibition, { n: list.length }), { label: fmt(t.island.ctaSelection, { n: count }), href: "/selection" });

  // Capture la position des cartes avant chaque changement de filtre
  const update = (fn: (s: Filters) => Filters) => {
    if (grid.current && !reduced()) flipState.current = Flip.getState(grid.current.querySelectorAll("[data-card]"));
    setF(fn);
    setLimit(PAGE);
  };
  const toggleF: typeof toggle = (k, v) => {
    if (grid.current && !reduced()) flipState.current = Flip.getState(grid.current.querySelectorAll("[data-card]"));
    toggle(k, v);
    setLimit(PAGE);
  };
  const setFF: React.Dispatch<React.SetStateAction<Filters>> = (v) => update(typeof v === "function" ? v : () => v);
  const clearAll = () =>
    update((s) => ({ ...s, cats: [], price: [PRICE_MIN, PRICE_MAX], sizes: [], colors: [], techs: [], available: false, framable: false, q: "" }));

  // Les cartes glissent vers leur nouvelle place
  useLayoutEffect(() => {
    const st = flipState.current;
    if (!st || !grid.current) return;
    flipState.current = null;
    Flip.from(st, {
      targets: grid.current.querySelectorAll("[data-card]"),
      duration: 0.8,
      ease: "expo.inOut",
      stagger: 0.02,
      absolute: true,
      nested: true,
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.9, y: 30 }, { opacity: 1, scale: 1, y: 0, duration: 0.7, ease: "expo.out", delay: 0.2 }),
    });
  }, [list, dense]);

  useGSAP(
    () => {
      if (reduced()) return;
      gsap.from("[data-expo-in]", { y: 30, opacity: 0, stagger: 0.07, duration: 1.1, ease: "expo.out", delay: 0.85 });
      gsap.from("[data-card]", { y: 70, opacity: 0, stagger: 0.07, duration: 1.2, ease: "expo.out", delay: 1 });
    },
    { scope: root },
  );

  const chips: { label: string; clear: () => void }[] = [
    ...f.cats.map((c) => ({ label: CATEGORIES.find((x) => x.key === c)!.label[locale], clear: () => toggleF("cats", c) })),
    ...(f.price[0] !== PRICE_MIN || f.price[1] !== PRICE_MAX ? [{ label: `${price(f.price[0])} – ${price(f.price[1])}`, clear: () => setFF((s) => ({ ...s, price: [PRICE_MIN, PRICE_MAX] })) }] : []),
    ...f.sizes.map((z) => ({ label: SIZES.find((x) => x.key === z)!.label[locale], clear: () => toggleF("sizes", z) })),
    ...f.colors.map((c) => ({ label: COLORS.find((x) => x.key === c)!.label[locale], clear: () => toggleF("colors", c) })),
    ...f.techs.map((c) => ({ label: TECHNIQUES.find((x) => x.key === c)!.label[locale], clear: () => toggleF("techs", c) })),
    ...(f.available ? [{ label: t.expo.onlyAvailable, clear: () => setFF((s) => ({ ...s, available: false })) }] : []),
    ...(f.framable ? [{ label: t.expo.framable, clear: () => setFF((s) => ({ ...s, framable: false })) }] : []),
  ];
  const sortLabel = t.expo.sorts[f.sort];
  const resultLabel = fmt(list.length === 1 ? t.expo.result : t.expo.results, { n: list.length });

  return (
    <div ref={root} className="mx-auto w-full flex max-w-[1600px] flex-col gap-6 px-4 pt-[96px] md:gap-12 md:pt-[124px]">
      <header className="flex flex-wrap items-end justify-between gap-6 md:gap-8 md:px-2">
        <div className="flex flex-col gap-2.5 md:gap-4">
          <p data-expo-in className="m-0 text-xs text-muted md:text-[13px]">
            <Link href="/" className="ulink">{t.nav.home}</Link>
            <span className="mx-2">/</span>
            <span className="text-ink">{t.nav.exhibition}</span>
          </p>
          <SplitReveal as="h1" immediate delay={0.8} className="m-0 font-display text-[52px] leading-none md:text-[80px] lg:text-[96px] lg:leading-[0.95]">
            {t.expo.title}
          </SplitReveal>
          <TextReveal immediate delay={1} className="m-0 max-w-[520px] text-sm leading-[1.55] text-muted-2 md:text-[17px]">
            {t.expo.intro}
          </TextReveal>
        </div>
        <div data-expo-in className="flex w-full flex-col gap-2 md:w-auto md:flex-row md:items-center md:gap-2.5">
          <label className="flex h-[50px] items-center gap-2.5 rounded-full border border-line bg-white px-4 focus-within:border-ink md:h-[52px] md:w-[320px] md:px-[18px]">
            <MagnifyingGlass size={18} className="text-muted" />
            <span className="sr-only">{t.expo.search}</span>
            <input
              type="search"
              value={f.q}
              onChange={(e) => update((s) => ({ ...s, q: e.target.value }))}
              placeholder={t.expo.search}
              className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted"
            />
          </label>
          <div className="grid grid-cols-2 gap-2 md:flex md:gap-2.5">
            <button
              type="button"
              onClick={() => setSheet(true)}
              className="flex h-[50px] items-center justify-center gap-2.5 rounded-full bg-ink px-5 text-sm font-semibold text-white lg:hidden"
            >
              <SlidersHorizontal size={17} />
              {t.expo.filters}
              {activeCount > 0 && <span className="grid h-[22px] min-w-[22px] place-items-center rounded-full bg-royal px-1.5 text-xs">{activeCount}</span>}
            </button>
            <div className="relative">
              <button
                type="button"
                onClick={() => setSortOpen((o) => !o)}
                aria-expanded={sortOpen}
                className="flex h-[50px] w-full items-center justify-center gap-2.5 rounded-full border border-line bg-white px-5 text-sm font-semibold md:h-[52px]"
              >
                <span className="hidden font-normal text-muted md:inline">{t.expo.sort} :</span>
                {sortLabel}
                <CaretDown size={14} className={`transition-transform duration-500 ${sortOpen ? "rotate-180" : ""}`} />
              </button>
              {sortOpen && (
                <div className="absolute right-0 top-[calc(100%+8px)] z-20 flex min-w-[220px] flex-col rounded-[20px] border border-line bg-white p-1.5 shadow-[0_20px_50px_rgba(14,14,14,0.12)]">
                  {(Object.keys(t.expo.sorts) as Sort[]).map((k) => (
                    <button
                      key={k}
                      type="button"
                      onClick={() => {
                        update((s) => ({ ...s, sort: k }));
                        setSortOpen(false);
                      }}
                      className={`rounded-[14px] px-4 py-3 text-left text-sm transition-colors ${f.sort === k ? "bg-ink text-white" : "hover:bg-paper"}`}
                    >
                      {t.expo.sorts[k]}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="hidden rounded-full border border-line bg-white p-1 lg:inline-flex">
              <button type="button" aria-label={t.expo.gridLarge} aria-pressed={!dense} onClick={() => { flipState.current = grid.current ? Flip.getState(grid.current.querySelectorAll("[data-card]")) : null; setDense(false); }} className={`icon-btn h-[42px] w-[42px] ${!dense ? "bg-ink text-white" : "text-muted"}`}>
                <SquaresFour size={16} />
              </button>
              <button type="button" aria-label={t.expo.gridDense} aria-pressed={dense} onClick={() => { flipState.current = grid.current ? Flip.getState(grid.current.querySelectorAll("[data-card]")) : null; setDense(true); }} className={`icon-btn h-[42px] w-[42px] ${dense ? "bg-ink text-white" : "text-muted"}`}>
                <Rows size={16} />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex items-start gap-6">
        <aside data-expo-in aria-label={t.expo.filters} className="hidden w-[320px] flex-none rounded-[28px] bg-white px-[26px] pb-[22px] pt-[26px] lg:block">
          <div className="flex items-center justify-between pb-5">
            <span className="inline-flex items-center gap-2.5 text-lg font-semibold">
              <SlidersHorizontal size={20} />
              {t.expo.filters}
            </span>
            <button type="button" onClick={clearAll} className="ulink text-[13px] text-muted">
              {t.expo.clear}
            </button>
          </div>
          <FilterControls f={f} setF={setFF} toggle={toggleF} />
        </aside>

        <div className="flex min-w-0 flex-1 flex-col gap-5 md:gap-6">
          <div className="flex min-h-9 flex-wrap items-center gap-1.5 md:gap-2" aria-live="polite">
            <span className="mr-1 text-[13px] text-muted md:text-sm">{resultLabel}</span>
            {chips.map((c) => (
              <button
                key={c.label}
                type="button"
                onClick={c.clear}
                className="group inline-flex h-8 items-center gap-2 rounded-full border border-line bg-white pl-3 pr-1.5 text-xs font-medium transition-colors hover:border-ink md:h-9 md:pl-3.5 md:text-[13px]"
              >
                {c.label}
                <span className="grid h-[22px] w-[22px] place-items-center rounded-full bg-[#F0F0EC] transition-colors group-hover:bg-ink group-hover:text-white">
                  <X size={10} weight="bold" />
                </span>
              </button>
            ))}
          </div>
          {list.length === 0 ? (
            <div className="flex flex-col items-center gap-4 rounded-[28px] bg-white px-6 py-20 text-center">
              <p className="m-0 font-display text-2xl md:text-3xl">{t.expo.empty}</p>
              <button type="button" onClick={clearAll} className="h-12 rounded-full bg-ink px-6 text-sm font-semibold text-white">
                {t.expo.reset}
              </button>
            </div>
          ) : (
            <div ref={grid} className={`grid grid-cols-2 gap-x-3 gap-y-[26px] md:grid-cols-3 md:gap-x-4 md:gap-y-10 ${dense ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
              {shown.map((w, i) => (
                <div key={w.slug} data-card className="min-w-0">
                  <ArtworkCard work={w} size="lg" priority={i < 3} sizes="(min-width:1200px) 28vw, (min-width:768px) 33vw, 50vw" />
                </div>
              ))}
            </div>
          )}
          {list.length > 0 && (
            <div className="flex flex-col items-center gap-3.5 pt-2 md:pt-6">
              <span className="text-[13px] text-muted md:text-sm">{fmt(t.expo.shown, { a: shown.length, b: list.length })}</span>
              <span className="relative h-[2px] w-[220px] overflow-hidden rounded bg-line">
                <span className="absolute inset-y-0 left-0 bg-ink transition-[width] duration-700 ease-[var(--ease-expo)]" style={{ width: `${(shown.length / list.length) * 100}%` }} />
              </span>
              {shown.length < list.length && (
                <button
                  type="button"
                  onClick={() => setLimit((l) => l + PAGE)}
                  className="h-[50px] w-full rounded-full border border-ink text-sm font-semibold transition-colors duration-300 hover:bg-ink hover:text-white md:h-[54px] md:w-auto md:px-7 md:text-[15px]"
                >
                  {t.expo.more}
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      <Sheet
        open={sheet}
        onClose={() => setSheet(false)}
        title={t.expo.filters}
        closeLabel={t.expo.close}
        footer={
          <>
            <button type="button" onClick={clearAll} className="h-[54px] rounded-full border border-[#DCDCD8] text-sm font-semibold">
              {t.expo.erase}
            </button>
            <button type="button" onClick={() => setSheet(false)} className="h-[54px] rounded-full bg-ink text-[15px] font-semibold text-white">
              {fmt(t.expo.see, { n: list.length })}
            </button>
          </>
        }
      >
        <div data-sheet-in>
          <FilterControls f={f} setF={setFF} toggle={toggleF} compact />
        </div>
      </Sheet>
    </div>
  );
}
