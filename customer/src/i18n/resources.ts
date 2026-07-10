import { createNamespaceResources } from '@mfe/i18n';

export const CUSTOMER_I18N_NAMESPACE = 'customer';

export const customerI18nResources = createNamespaceResources(CUSTOMER_I18N_NAMESPACE, {
  en: {
    listTitle: 'Customer List',
    profileTitle: 'Customer Profile',
    profileDescription: 'Customer profile management module.',
  },
  fa: {
    listTitle: 'لیست مشتریان',
    profileTitle: 'پروفایل مشتری',
    profileDescription: 'ماژول مدیریت پروفایل مشتری.',
  },
});
