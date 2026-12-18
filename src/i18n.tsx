import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Option } from './content';
import * as en from './content';
import * as zh from './content.zh';

export type Lang = 'en' | 'zh';

/** Widen literal types from `as const` so translated strings are assignable. */
type Widen<T> =
  T extends string ? string :
  T extends number ? number :
  T extends boolean ? boolean :
  T extends (...args: never[]) => unknown ? T :
  T extends readonly (infer U)[] ? readonly Widen<U>[] :
  T extends object ? { [K in keyof T]: Widen<T[K]> } :
  T;

/** Unified content record: every key exists in both languages with the same shape. */
export interface SiteContent {
  brand: Widen<typeof en.brand>;
  contact: Widen<typeof en.contact>;
  credit: Widen<typeof en.credit>;
  nav: Widen<typeof en.nav>;
  images: Widen<typeof en.images>;
  footer: Widen<typeof en.footer>;
  heroSection: Widen<typeof en.heroSection>;
  coverageSection: Widen<typeof en.coverageSection>;
  processSection: Widen<typeof en.processSection>;
  agentsSection: Widen<typeof en.agentsSection>;
  storiesSection: Widen<typeof en.storiesSection>;
  claimsPreview: Widen<typeof en.claimsPreview>;
  quotePage: Widen<typeof en.quotePage>;
  claimsPage: Widen<typeof en.claimsPage>;
  pageTitles: Widen<typeof en.pageTitles>;
}

const EN: SiteContent = {
  brand: en.brand, contact: en.contact, credit: en.credit, nav: en.nav, images: en.images,
  footer: en.footer, heroSection: en.heroSection, coverageSection: en.coverageSection,
  processSection: en.processSection, agentsSection: en.agentsSection, storiesSection: en.storiesSection,
  claimsPreview: en.claimsPreview, quotePage: en.quotePage, claimsPage: en.claimsPage,
  pageTitles: en.pageTitles,
};

const ZH: SiteContent = {
  brand: zh.brandZh, contact: zh.contactZh, credit: zh.creditZh, nav: zh.nav, images: zh.imagesZh,
  footer: zh.footer, heroSection: zh.heroSection, coverageSection: zh.coverageSection,
  processSection: zh.processSection, agentsSection: zh.agentsSection, storiesSection: zh.storiesSection,
  claimsPreview: zh.claimsPreview, quotePage: zh.quotePage, claimsPage: zh.claimsPage,
  pageTitles: zh.pageTitlesZh,
};

const DICT: Record<Lang, SiteContent> = { en: EN, zh: ZH };
const STORAGE_KEY = 'mv-lang';

function detectLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'zh') return saved;
  } catch { /* localStorage may be unavailable */ }
  return 'en';
}

function currentPage(): keyof typeof en.pageTitles {
  const file = (typeof window !== 'undefined' && window.location.pathname.split('/').pop()) || 'index.html';
  if (file.startsWith('quote')) return 'quote';
  if (file.startsWith('claims')) return 'claims';
  return 'home';
}

interface I18nValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  c: SiteContent;
  /** Resolve an option's stable value to its label in the active language. */
  labelOf: (options: readonly Option[], value: string) => string;
}

const I18nContext = createContext<I18nValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(detectLang);

  const setLang = (next: Lang) => {
    setLangState(next);
    try { localStorage.setItem(STORAGE_KEY, next); } catch { /* ignore */ }
  };

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.title = DICT[lang].pageTitles[currentPage()];
  }, [lang]);

  const value = useMemo<I18nValue>(() => ({
    lang,
    setLang,
    toggleLang: () => setLang(lang === 'en' ? 'zh' : 'en'),
    c: DICT[lang],
    labelOf: (options, v) => options.find((o) => o.value === v)?.label ?? v,
  }), [lang]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within I18nProvider');
  return ctx;
}
