"use client";
import { useState } from "react";
import { CaretDown, Check } from "@phosphor-icons/react";
import { useLocale } from "@/lib/locale";
import { CATEGORIES, COLORS, SIZES, TECHNIQUES, catCount } from "@/lib/data";
import { fmt } from "@/lib/i18n";
import { PRICE_MAX, PRICE_MIN, type Filters } from "./useFilters";

type P = {
  f: Filters;
  setF: React.Dispatch<React.SetStateAction<Filters>>;
  toggle: <K extends "cats" | "sizes" | "colors" | "techs">(k: K, v: Filters[K][number]) => void;
  compact?: boolean;
};

function Group({ title, right, children, collapsible = false, defaultOpen = true }: { title: string; right?: React.ReactNode; children: React.ReactNode; collapsible?: boolean; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="flex flex-col gap-3.5 border-t border-[#ECECE8] py-4 md:py-[22px]">
      <div className="flex items-center justify-between text-[15px] font-semibold">
        {collapsible ? (
          <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="flex w-full items-center justify-between">
            {title}
            <CaretDown size={14} className={`transition-transform duration-500 ease-[var(--ease-expo)] ${open ? "rotate-180" : ""}`} />
          </button>
        ) : (
          <>
            {title}
            {right}
          </>
        )}
      </div>
      <div className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[var(--ease-expo)] ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
        <div className="min-h-0 overflow-hidden">{children}</div>
      </div>
    </div>
  );
}

export function Toggle({ on, onClick, label }: { on: boolean; onClick: () => void; label: string }) {
  return (
    <button type="button" role="switch" aria-checked={on} onClick={onClick} className="flex w-full items-center justify-between gap-3 text-sm text-[#33332F]">
      {label}
      <span className={`relative h-[26px] w-11 flex-none rounded-full transition-colors duration-500 ${on ? "bg-royal" : "bg-[#DCDCD8]"}`}>
        <span className={`absolute top-[3px] h-5 w-5 rounded-full bg-white shadow transition-[left] duration-500 ease-[var(--ease-expo)] ${on ? "left-[21px]" : "left-[3px]"}`} />
      </span>
    </button>
  );
}

export default function FilterControls({ f, setF, toggle, compact = false }: P) {
  const { t, locale, price } = useLocale();
  const pct = (v: number) => ((v - PRICE_MIN) / (PRICE_MAX - PRICE_MIN)) * 100;
  const chip = (on: boolean) =>
    `flex items-center justify-center gap-1.5 rounded-[14px] border text-[13px] font-semibold transition-[color,background-color,border-color,opacity,scale,rotate,translate,box-shadow] duration-300 ${
      on ? "border-ink bg-ink text-white" : "border-line bg-white text-ink hover:border-line-2"
    }`;
  return (
    <div className="flex flex-col">
      <Group title={t.expo.category} right={compact && f.cats.length ? <span className="text-xs font-medium text-muted">{fmt(t.expo.selected, { n: f.cats.length })}</span> : undefined}>
        {compact ? (
          <div className="grid grid-cols-3 gap-2 pt-0.5">
            {CATEGORIES.map((c) => (
              <button key={c.key} type="button" aria-pressed={f.cats.includes(c.key)} onClick={() => toggle("cats", c.key)} className={`${chip(f.cats.includes(c.key))} h-[42px] px-1`}>
                {c.label[locale]}
              </button>
            ))}
          </div>
        ) : (
          <div className="flex flex-col gap-3.5">
            {CATEGORIES.map((c) => {
              const on = f.cats.includes(c.key);
              return (
                <button key={c.key} type="button" role="checkbox" aria-checked={on} onClick={() => toggle("cats", c.key)} className="group flex items-center gap-3 text-sm text-[#33332F]">
                  <span className={`grid h-5 w-5 flex-none place-items-center rounded-md border-[1.5px] transition-[color,background-color,border-color,opacity,scale,rotate,translate,box-shadow] duration-300 ${on ? "border-ink bg-ink text-white" : "border-[#BDBDB8] text-transparent group-hover:border-ink"}`}>
                    <Check size={12} weight="bold" />
                  </span>
                  {c.label[locale]}
                  <span className="ml-auto text-[13px] text-mute-dark">{catCount(c.key)}</span>
                </button>
              );
            })}
          </div>
        )}
      </Group>

      <Group title={t.expo.price} right={<span className="text-[13px] font-semibold text-royal">{price(f.price[0])} – {price(f.price[1])}</span>}>
        <div className="flex flex-col gap-3.5 pt-1">
          <div className="dual-range mx-2">
            <span className="absolute inset-x-0 top-[11px] h-[2px] rounded bg-line" />
            <span className="absolute top-[11px] h-[2px] bg-royal" style={{ left: `${pct(f.price[0])}%`, right: `${100 - pct(f.price[1])}%` }} />
            <input
              type="range"
              min={PRICE_MIN}
              max={PRICE_MAX}
              step={50}
              value={f.price[0]}
              aria-label={t.expo.min}
              onChange={(e) => setF((s) => ({ ...s, price: [Math.min(Number(e.target.value), s.price[1] - 250), s.price[1]] }))}
            />
            <input
              type="range"
              min={PRICE_MIN}
              max={PRICE_MAX}
              step={50}
              value={f.price[1]}
              aria-label={t.expo.max}
              onChange={(e) => setF((s) => ({ ...s, price: [s.price[0], Math.max(Number(e.target.value), s.price[0] + 250)] }))}
            />
          </div>
          {!compact && (
            <div className="grid grid-cols-2 gap-2">
              {[0, 1].map((i) => (
                <div key={i} className="flex flex-col gap-0.5 rounded-[14px] border border-line px-3 py-2 text-[11px] text-mute-dark">
                  {i === 0 ? t.expo.min : t.expo.max}
                  <span className="text-sm font-semibold text-ink">{price(f.price[i])}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </Group>

      <Group title={t.expo.format}>
        <div className={`grid gap-2 ${compact ? "grid-cols-4" : "grid-cols-2"}`}>
          {SIZES.map((z) => {
            const on = f.sizes.includes(z.key);
            return (
              <button key={z.key} type="button" aria-pressed={on} onClick={() => toggle("sizes", z.key)} className={`${chip(on)} ${compact ? "h-[42px] px-1 text-xs" : "!justify-start flex-col !items-start !gap-0.5 px-3 py-2.5 text-sm"}`}>
                {z.label[locale]}
                {!compact && <span className="text-[11px] font-medium opacity-70">{z.range}</span>}
              </button>
            );
          })}
        </div>
      </Group>

      <Group title={t.expo.color} right={f.colors.length ? <span className="text-xs font-medium text-muted">{f.colors.map((c) => COLORS.find((x) => x.key === c)!.label[locale]).join(", ")}</span> : undefined}>
        <div className="flex justify-between gap-2 py-1">
          {COLORS.map((c) => {
            const on = f.colors.includes(c.key);
            return (
              <button
                key={c.key}
                type="button"
                aria-pressed={on}
                aria-label={c.label[locale]}
                title={c.label[locale]}
                onClick={() => toggle("colors", c.key)}
                className="aspect-square w-full max-w-8 rounded-full transition-transform duration-300 hover:scale-110"
                style={{
                  background: c.hex,
                  border: c.key === "white" ? "1px solid #DCDCD8" : "0",
                  boxShadow: on ? "0 0 0 2px #fff, 0 0 0 4px #2340D8" : "none",
                }}
              />
            );
          })}
        </div>
      </Group>

      <Group title={t.expo.technique} collapsible defaultOpen={!compact}>
        <div className="flex flex-wrap gap-1.5 pt-0.5">
          {TECHNIQUES.map((tk) => {
            const on = f.techs.includes(tk.key);
            return (
              <button
                key={tk.key}
                type="button"
                aria-pressed={on}
                onClick={() => toggle("techs", tk.key)}
                className={`rounded-full border px-3 py-[7px] text-[13px] transition-[color,background-color,border-color,opacity,scale,rotate,translate,box-shadow] duration-300 ${on ? "border-ink bg-ink text-white" : "border-line hover:border-line-2"}`}
              >
                {tk.label[locale]}
              </button>
            );
          })}
        </div>
      </Group>

      <Group title={t.expo.availability}>
        <div className="flex flex-col gap-3.5">
          <Toggle on={f.available} onClick={() => setF((s) => ({ ...s, available: !s.available }))} label={t.expo.onlyAvailable} />
          <Toggle on={f.framable} onClick={() => setF((s) => ({ ...s, framable: !s.framable }))} label={t.expo.framable} />
        </div>
      </Group>
    </div>
  );
}
