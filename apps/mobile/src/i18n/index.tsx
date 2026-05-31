// ============================================================
// i18n — hand-rolled, zero-dependency (native port of mini-app/src/i18n).
//
// Two dictionaries (EN, RU), keyed by string. React context exposes the
// current language + a `t(key, vars?)` function. Switching language triggers
// a single re-render via the context provider.
//
// Native differences from the web original:
//   - Persistence uses expo-secure-store (async) instead of localStorage, so
//     the stored language is hydrated after first paint. EN renders
//     synchronously on first frame; a stored RU preference swaps in once the
//     async read resolves (one extra render, no flash of wrong language for
//     EN-default users).
//   - No `document.documentElement.lang` (no DOM in React Native).
//
// EN is the primary language; RU is the first-priority alternative. Missing
// keys fall back to English at runtime.
// ============================================================

import {
  createContext, useCallback, useContext, useEffect, useMemo, useRef, useState,
  type ReactNode,
} from "react";

import { secureStore } from "../platform/secureStore";
import { en } from "./en";
import { ru } from "./ru";

export type Lang = "en" | "ru";
type Dict = typeof en;
export type TKey = keyof Dict;

const DICTS: Record<Lang, Dict> = { en, ru };
const STORE_KEY = "phantom-lang";
const DEFAULT_LANG: Lang = "en";

function isLang(v: unknown): v is Lang {
  return v === "en" || v === "ru";
}

interface I18nValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: TKey, vars?: Record<string, string | number>) => string;
}

const I18nCtx = createContext<I18nValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(DEFAULT_LANG);
  // Guard against a slow secure-store read overwriting a user toggle that
  // happened first (race between hydration and an early manual setLang).
  const userPicked = useRef(false);

  // Hydrate the stored language once on mount.
  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const stored = await secureStore.getItem(STORE_KEY);
        if (active && !userPicked.current && isLang(stored)) {
          setLangState(stored);
        }
      } catch {
        // keep DEFAULT_LANG
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const setLang = useCallback((l: Lang) => {
    userPicked.current = true;
    setLangState(l);
    // Fire-and-forget persist; failure just means it won't survive restart.
    secureStore.setItem(STORE_KEY, l).catch(() => {});
  }, []);

  const t = useCallback(
    (key: TKey, vars?: Record<string, string | number>) => {
      const dict = DICTS[lang];
      const raw = dict[key] ?? DICTS.en[key] ?? String(key);
      if (!vars) return raw;
      return raw.replace(/\{(\w+)\}/g, (_m, name) =>
        name in vars ? String(vars[name]) : `{${name}}`);
    },
    [lang],
  );

  const value = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t]);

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
