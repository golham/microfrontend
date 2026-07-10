import {
  createContext,
  useCallback,
  useContext,
  useLayoutEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { Resource } from 'i18next';
import { I18nextProvider, useTranslation as useReactI18nextTranslation } from 'react-i18next';
import type { Locale } from '@mfe/contract';
import { getStoredLocale, i18n, initI18n, setLocale as setI18nLocale } from './index';

const LocaleContext = createContext<{
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
} | null>(null);

export function I18nProvider({
  children,
  resources,
}: {
  children: ReactNode;
  resources?: Resource;
}) {
  const [locale, setLocaleState] = useState<Locale>(getStoredLocale);
  const [ready, setReady] = useState(() => i18n.isInitialized);

  useLayoutEffect(() => {
    const instance = initI18n(resources);

    if (instance.isInitialized) {
      setReady(true);
      return;
    }

    const onInitialized = () => setReady(true);
    instance.on('initialized', onInitialized);
    return () => {
      instance.off('initialized', onInitialized);
    };
  }, [resources]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    setI18nLocale(next);
  }, []);

  const toggleLocale = useCallback(() => {
    setLocale(locale === 'fa' ? 'en' : 'fa');
  }, [locale, setLocale]);

  const value = useMemo(
    () => ({ locale, setLocale, toggleLocale }),
    [locale, setLocale, toggleLocale],
  );

  if (!ready) {
    return null;
  }

  return (
    <I18nextProvider i18n={i18n}>
      <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
    </I18nextProvider>
  );
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    throw new Error('useLocale must be used within I18nProvider');
  }
  return ctx;
}

export function useTranslation(
  ns?: string | string[],
  options?: Record<string, unknown>,
) {
  return useReactI18nextTranslation(ns, { ...options, i18n });
}

export {
  i18n,
  initI18n,
  setLocale,
  getStoredLocale,
  registerI18nResources,
  createNamespaceResources,
  commonResources,
} from './index';
