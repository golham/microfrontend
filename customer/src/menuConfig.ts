import type { RemoteMenuConfig } from '@mfe/contract';

export const menuConfig: RemoteMenuConfig = {
  group: 'customer',
  appId: 'customer',
  label: { en: 'Customer', fa: 'مشتری' },
  icon: 'User',
  basePath: '/customer',
  routes: [
    {
      path: 'list',
      label: { en: 'Customer List', fa: 'لیست مشتریان' },
      icon: 'List',
      permission: 'customer.read',
    },
    {
      path: 'profile',
      label: { en: 'Profile', fa: 'پروفایل' },
      icon: 'IdCard',
      permission: 'customer.profile.read',
    },
  ],
};
