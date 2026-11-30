import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "fr" | "en";
/** A translatable value: either one string for both languages or a { fr, en } pair. */
export type L = string | { fr: string; en: string };

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "fr", setLang: () => {} });
const KEY = "solumed-lang";

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("fr");
  useEffect(() => {
    const saved = window.localStorage.getItem(KEY);
    if (saved === "en" || saved === "fr") setLangState(saved);
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    window.localStorage.setItem(KEY, l);
  }, []);
  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);

export function pick(value: L, lang: Lang): string {
  return typeof value === "string" ? value : value[lang];
}

/** t("Bonjour", "Hello") or t({ fr, en }) */
export function useT() {
  const { lang } = useLang();
  return useCallback(
    (fr: L, en?: string) => (en !== undefined && typeof fr === "string" ? (lang === "en" ? en : fr) : pick(fr, lang)),
    [lang],
  );
}
