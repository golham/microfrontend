import { createNamespaceResources } from '@mfe/i18n';

export const TREASURY_I18N_NAMESPACE = 'treasury';

export const treasuryI18nResources = createNamespaceResources(TREASURY_I18N_NAMESPACE, {
  en: {
    paymentsTitle: 'Treasury Payments',
    paymentsDescription: 'Treasury payments module.',
  },
  fa: {
    paymentsTitle: 'پرداخت‌های خزانه',
    paymentsDescription: 'ماژول پرداخت‌های خزانه.',
  },
});
