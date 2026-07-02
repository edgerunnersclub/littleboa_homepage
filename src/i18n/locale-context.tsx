"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  buildContent,
  DEFAULT_LOCALE,
  dictionaries,
  type Locale,
  type SiteContent,
} from "@/content/i18n";

const STORAGE_KEY = "littleboa.locale";

function isLocale(value: string | null): value is Locale {
  return value != null && value in dictionaries;
}

/** Best-effort match of the browser language to a supported locale. */
function detectLocale(): Locale {
  if (typeof navigator === "undefined") return DEFAULT_LOCALE;
  for (const lang of navigator.languages ?? [navigator.language]) {
    const lower = lang.toLowerCase();
    if (lower.startsWith("ko")) return "ko";
    if (lower.startsWith("ja")) return "ja";
    if (lower.startsWith("th")) return "th";
    if (lower.startsWith("vi")) return "vi";
    if (lower.startsWith("zh")) {
      return lower.includes("tw") ||
        lower.includes("hk") ||
        lower.includes("mo") ||
        lower.includes("hant")
        ? "zh-Hant"
        : "zh-Hans";
    }
    if (lower.startsWith("en")) return "en";
  }
  return DEFAULT_LOCALE;
}

interface LocaleContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  content: SiteContent;
  /** false until stored / detected locale has been applied (avoids PageFlip race). */
  isReady: boolean;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(DEFAULT_LOCALE);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    setLocaleState(isLocale(stored) ? stored : detectLocale());
    setIsReady(true);
  }, []);

  const content = useMemo(() => buildContent(locale), [locale]);

  useEffect(() => {
    document.documentElement.lang = dictionaries[locale].htmlLang;
    document.title = content.meta.title;
  }, [locale, content.meta.title]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    window.localStorage.setItem(STORAGE_KEY, next);
  }, []);

  const value = useMemo(
    () => ({ locale, setLocale, content, isReady }),
    [locale, setLocale, content, isReady],
  );

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used within a LocaleProvider");
  return ctx;
}

/** Convenience hook returning the resolved content for the active locale. */
export function useContent() {
  return useLocale().content;
}
