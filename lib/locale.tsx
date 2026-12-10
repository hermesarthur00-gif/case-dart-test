"use client";
import { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { Locale } from "./data";
import { DICTS, formatPrice, type Dict } from "./i18n";

type Ctx = { locale: Locale; t: Dict; setLocale: (l: Locale) => void; price: (eur: number) => string };
const LocaleCtx = createContext<Ctx | null>(null);

export function LocaleProvider({ initial, children }: { initial: Locale; children: React.ReactNode }) {
  const [locale, setL] = useState<Locale>(initial);
  const setLocale = useCallback((l: Locale) => {
    setL(l);
    document.cookie = `locale=${l};path=/;max-age=31536000;samesite=lax`;
    document.documentElement.lang = l;
  }, []);
  const value = useMemo(
    () => ({ locale, t: DICTS[locale], setLocale, price: (eur: number) => formatPrice(eur, locale) }),
    [locale, setLocale],
  );
  return <LocaleCtx.Provider value={value}>{children}</LocaleCtx.Provider>;
}

export function useLocale() {
  const c = useContext(LocaleCtx);
  if (!c) throw new Error("useLocale outside provider");
  return c;
}
