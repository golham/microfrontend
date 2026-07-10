import { createNamespaceResources } from '@mfe/i18n';

export const FINANCIAL_I18N_NAMESPACE = 'financial';

export const financialI18nResources = createNamespaceResources(FINANCIAL_I18N_NAMESPACE, {
  en: {
    reportsTitle: 'Financial Reports',
    reportsDescription: 'Financial reporting module.',
  },
  fa: {
    reportsTitle: 'گزارش‌های مالی',
    reportsDescription: 'ماژول گزارش‌گیری مالی.',
  },
});
