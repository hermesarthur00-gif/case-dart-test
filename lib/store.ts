"use client";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export type SelItem = { slug: string; frame: string };
export type LastRequest = { name: string; items: SelItem[]; ref: string; email: string };

type State = {
  selection: SelItem[];
  favorites: string[];
  lastRequest: LastRequest | null;
  add: (slug: string, frame?: string) => void;
  remove: (slug: string) => void;
  setFrame: (slug: string, frame: string) => void;
  toggleFav: (slug: string) => void;
  submit: (r: LastRequest) => void;
};

export const useStore = create<State>()(
  persist(
    (set) => ({
      selection: [],
      favorites: [],
      lastRequest: null,
      add: (slug, frame = "none") =>
        set((s) => (s.selection.some((x) => x.slug === slug) ? s : { selection: [...s.selection, { slug, frame }] })),
      remove: (slug) => set((s) => ({ selection: s.selection.filter((x) => x.slug !== slug) })),
      setFrame: (slug, frame) =>
        set((s) => ({ selection: s.selection.map((x) => (x.slug === slug ? { ...x, frame } : x)) })),
      toggleFav: (slug) =>
        set((s) => ({ favorites: s.favorites.includes(slug) ? s.favorites.filter((x) => x !== slug) : [...s.favorites, slug] })),
      submit: (r) => set({ lastRequest: r, selection: [] }),
    }),
    { name: "case-dart", storage: createJSONStorage(() => localStorage), skipHydration: true },
  ),
);

export type IslandCta = { label: string; href?: string; action?: () => void; done?: boolean };

type IslandState = {
  context: string | null;
  cta: IslandCta | null;
  bump: number;
  favBump: number;
  menuOpen: boolean;
  set: (p: Partial<Pick<IslandState, "context" | "cta">>) => void;
  doBump: () => void;
  doFavBump: () => void;
  setMenu: (v: boolean) => void;
};

export const useIsland = create<IslandState>()((set) => ({
  context: null,
  cta: null,
  bump: 0,
  favBump: 0,
  menuOpen: false,
  set: (p) => set(p),
  doBump: () => set((s) => ({ bump: s.bump + 1 })),
  doFavBump: () => set((s) => ({ favBump: s.favBump + 1 })),
  setMenu: (v) => set({ menuOpen: v }),
}));
