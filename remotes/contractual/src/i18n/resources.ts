import { createNamespaceResources } from '@mfe/i18n';

export const CONTRACTUAL_I18N_NAMESPACE = 'contractual';

export const contractualI18nResources = createNamespaceResources(CONTRACTUAL_I18N_NAMESPACE, {
  en: {
    contractsTitle: 'Contractual Reinsurance',
    contractsDescription: 'Contractual reinsurance management module.',
  },
  fa: {
    contractsTitle: 'بیمه اتکایی قراردادی',
    contractsDescription: 'ماژول مدیریت بیمه اتکایی قراردادی.',
  },
});
