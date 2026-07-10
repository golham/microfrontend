import type { RemoteMenuConfig } from '@mfe/contract';

export const menuConfig: RemoteMenuConfig = {
  group: 'reinsurance',
  appId: 'facultative',
  label: { en: 'Facultative', fa: 'فاکولتیو' },
  icon: 'File',
  basePath: '/reinsurance/facultative',
  routes: [
    {
      path: 'policies',
      label: { en: 'Policies', fa: 'بیمه‌نامه‌ها' },
      icon: 'File',
      permission: 'reinsurance.facultative.read',
    },
  ],
};
