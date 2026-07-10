import { createNamespaceResources } from '@mfe/i18n';

export const CESSION_I18N_NAMESPACE = 'cession';

export const cessionI18nResources = createNamespaceResources(CESSION_I18N_NAMESPACE, {
  en: {
    overviewTitle: 'Cession Overview',
    overviewDescription: 'Reinsurance cession management module.',
  },
  fa: {
    overviewTitle: 'نمای کلی واگذاری',
    overviewDescription: 'ماژول مدیریت واگذاری بیمه اتکایی.',
  },
});
