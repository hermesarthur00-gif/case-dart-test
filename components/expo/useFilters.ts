"use client";
import { useMemo, useState } from "react";
import { ARTWORKS, type Artwork, type CategoryKey, type ColorKey, type Locale, type SizeKey, type TechniqueKey } from "@/lib/data";

export type Sort = "new" | "priceAsc" | "priceDesc" | "title";
export const PRICE_MIN = 0;
export const PRICE_MAX = 10000;

export type Filters = {
  cats: CategoryKey[];
  price: [number, number];
  sizes: SizeKey[];
  colors: ColorKey[];
  techs: TechniqueKey[];
  available: boolean;
  framable: boolean;
  sort: Sort;
  q: string;
};

export const emptyFilters = (): Filters => ({
  cats: [],
  price: [PRICE_MIN, PRICE_MAX],
  sizes: [],
  colors: [],
  techs: [],
  available: false,
  framable: false,
  sort: "new",
  q: "",
});

const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

export function applyFilters(f: Filters, locale: Locale): Artwork[] {
  const q = norm(f.q.trim());
  const list = ARTWORKS.filter(
    (w) =>
      (!f.cats.length || f.cats.includes(w.category)) &&
      w.price >= f.price[0] &&
      w.price <= f.price[1] &&
      (!f.sizes.length || f.sizes.includes(w.size)) &&
      (!f.colors.length || f.colors.includes(w.color)) &&
      (!f.techs.length || f.techs.includes(w.technique)) &&
      (!f.available || w.available) &&
      (!f.framable || w.framable) &&
      (!q || norm(`${w.title.fr} ${w.title.en} ${w.medium[locale]} ${w.category}`).includes(q)),
  );
  const sorted = [...list];
  if (f.sort === "new") sorted.sort((a, b) => Number(b.isNew) - Number(a.isNew) || b.year - a.year);
  if (f.sort === "priceAsc") sorted.sort((a, b) => a.price - b.price);
  if (f.sort === "priceDesc") sorted.sort((a, b) => b.price - a.price);
  if (f.sort === "title") sorted.sort((a, b) => a.title[locale].localeCompare(b.title[locale], locale));
  return sorted;
}

export function useFilters(initial: Partial<Filters>) {
  const [f, setF] = useState<Filters>({ ...emptyFilters(), ...initial });
  const toggle = <K extends "cats" | "sizes" | "colors" | "techs">(k: K, v: Filters[K][number]) =>
    setF((s) => {
      const arr = s[k] as string[];
      return { ...s, [k]: arr.includes(v as string) ? arr.filter((x) => x !== v) : [...arr, v] };
    });
  const activeCount = useMemo(
    () =>
      f.cats.length + f.sizes.length + f.colors.length + f.techs.length + (f.available ? 1 : 0) + (f.framable ? 1 : 0) +
      (f.price[0] !== PRICE_MIN || f.price[1] !== PRICE_MAX ? 1 : 0),
    [f],
  );
  return { f, setF, toggle, activeCount, reset: () => setF((s) => ({ ...emptyFilters(), sort: s.sort, q: "" })) };
}
