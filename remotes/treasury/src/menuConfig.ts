import type { RemoteMenuConfig } from '@mfe/contract';

export const menuConfig: RemoteMenuConfig = {
  group: 'accounting',
  appId: 'treasury',
  label: { en: 'Treasury', fa: 'خزانه' },
  icon: 'Banknote',
  basePath: '/accounting/treasury',
  routes: [
    {
      path: 'payments',
      label: { en: 'Payments', fa: 'پرداخت‌ها' },
      icon: 'CreditCard',
      permission: 'accounting.treasury.read',
    },
  ],
};
