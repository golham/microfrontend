import { createNamespaceResources } from '@mfe/i18n';

export const INSURANCE_COMPANY_I18N_NAMESPACE = 'insuranceCompany';

export const insuranceCompanyI18nResources = createNamespaceResources(
  INSURANCE_COMPANY_I18N_NAMESPACE,
  {
    en: {
      basicInfoTitle: 'Insurance Company Basic Info',
      basicInfoDescription: 'Insurance company basic information module.',
    },
    fa: {
      basicInfoTitle: 'اطلاعات پایه شرکت بیمه',
      basicInfoDescription: 'ماژول اطلاعات پایه شرکت بیمه.',
    },
  },
);
