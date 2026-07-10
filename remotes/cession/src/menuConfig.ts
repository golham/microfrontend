import type { RemoteMenuConfig } from '@mfe/contract';

export const menuConfig: RemoteMenuConfig = {
  group: 'reinsurance',
  appId: 'cession',
  label: { en: 'Cession', fa: 'واگذاری' },
  icon: 'Shield',
  basePath: '/reinsurance/cession',
  routes: [
    {
      path: 'overview',
      label: { en: 'Overview', fa: 'نمای کلی' },
      icon: 'List',
      permission: 'reinsurance.cession.read',
    },
  ],
};
