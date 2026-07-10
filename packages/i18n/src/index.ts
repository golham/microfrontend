import i18n, { type Resource } from 'i18next';
import { initReactI18next } from 'react-i18next';
import { LOCALE_STORAGE_KEY, type Locale } from '@mfe/contract';

const RTL_LOCALES: Locale[] = ['fa'];

export type AppTranslations = Record<string, string>;

export interface NamespaceTranslations {
  en: AppTranslations;
  fa: AppTranslations;
}

export const commonResources: Resource = {
  en: {
    common: {
      accessDeniedMessage: 'You do not have permission to access this page.',
      name: 'Name',
      nationalId: 'National ID',
      retry: 'Retry',
    },
  },
  fa: {
    common: {
      accessDeniedMessage: 'شما مجوز دسترسی به این صفحه را ندارید.',
      name: 'نام',
      nationalId: 'کد ملی',
      retry: 'تلاش مجدد',
    },
  },
};

export function createNamespaceResources(
  namespace: string,
  translations: NamespaceTranslations,
): Resource {
  return {
    en: { [namespace]: translations.en },
    fa: { [namespace]: translations.fa },
  };
}

export function isRtlLocale(locale: Locale): boolean {
  return RTL_LOCALES.includes(locale);
}

export function applyDocumentLocale(locale: Locale): void {
  document.documentElement.lang = locale;
  document.documentElement.dir = isRtlLocale(locale) ? 'rtl' : 'ltr';
}

export function getStoredLocale(): Locale {
  const stored = localStorage.getItem(LOCALE_STORAGE_KEY) as Locale | null;
  return stored ?? 'fa';
}

function mergeResources(base: Resource, extra: Resource): Resource {
  const merged: Resource = { ...base };
  for (const [lang, namespaces] of Object.entries(extra)) {
    merged[lang] = { ...merged[lang], ...namespaces };
  }
  return merged;
}

export function registerI18nResources(resources: Resource) {
  if (!i18n.isInitialized) {
    void initI18n(resources);
    return;
  }

  for (const [lang, namespaces] of Object.entries(resources)) {
    for (const [namespace, translation] of Object.entries(namespaces ?? {})) {
      i18n.addResourceBundle(lang, namespace, translation, true, true);
    }
  }
}

export function initI18n(additionalResources: Resource = {}) {
  const locale = getStoredLocale();
  const resources = mergeResources(commonResources, additionalResources) as Resource;

  if (!i18n.isInitialized) {
    void i18n.use(initReactI18next).init({
      lng: locale,
      fallbackLng: 'en',
      resources,
      interpolation: { escapeValue: false },
    });
    applyDocumentLocale(locale);
    return i18n;
  }

  for (const [lang, namespaces] of Object.entries(resources)) {
    for (const [namespace, translation] of Object.entries(namespaces ?? {})) {
      i18n.addResourceBundle(lang, namespace, translation, true, true);
    }
  }

  return i18n;
}

export function setLocale(locale: Locale) {
  localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  applyDocumentLocale(locale);
  void i18n.changeLanguage(locale);
  window.dispatchEvent(new CustomEvent('app-locale-changed', { detail: locale }));
}

export { i18n };
export type { Locale };
