// ============================================================
// i18n — hand-rolled, zero-dependency.
//
// Two dictionaries (EN, RU), keyed by string. React context exposes the
// current language + a `t(key, vars?)` function. Switching language
// triggers a single re-render via the context provider.
//
// We deliberately avoid i18next + ICU — Phantom only ships two languages
// and we'd rather not pay 30KB+ for it.
// ============================================================

import {
  createContext, useCallback, useContext, useEffect, useMemo, useState,
  type ReactNode,
} from "react";
import { en } from "./en";
import { ru } from "./ru";

export type Lang = "en" | "ru";
type Dict = typeof en;
export type TKey = keyof Dict;

const DICTS: Record<Lang, Dict> = { en, ru };
const LS_KEY = "phantom-lang";
const DEFAULT_LANG: Lang = "en";

function readStoredLang(): Lang {
  try {
    const v = localStorage.getItem(LS_KEY);
    if (v === "en" || v === "ru") return v;
  } catch {}
  return DEFAULT_LANG;
}

function writeStoredLang(lang: Lang) {
  try { localStorage.setItem(LS_KEY, lang); } catch {}
}

interface I18nValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: TKey, vars?: Record<string, string | number>) => string;
}

const I18nCtx = createContext<I18nValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => readStoredLang());

  const setLang = useCallback((l: Lang) => {
    writeStoredLang(l);
    setLangState(l);
  }, []);

  const t = useCallback(
    (key: TKey, vars?: Record<string, string | number>) => {
      const dict = DICTS[lang];
      const raw = dict[key] ?? DICTS.en[key] ?? String(key);
      if (!vars) return raw;
      return raw.replace(/\{(\w+)\}/g, (_m, name) =>
        name in vars ? String(vars[name]) : `{${name}}`);
    },
    [lang]
  );

  const value = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t]);

  // Reflect on <html lang="..."> for assistive tech
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return <I18nCtx.Provider value={value}>{children}</I18nCtx.Provider>;
}

/** Get t() + lang + setLang. Components that only need text use useT(). */
export function useI18n(): I18nValue {
  const ctx = useContext(I18nCtx);
  if (!ctx) throw new Error("useI18n must be used inside <I18nProvider>");
  return ctx;
}

/** Convenience: just the translator. */
export function useT() {
  return useI18n().t;
}
