import type { RemoteMenuConfig } from '@mfe/contract';

export const menuConfig: RemoteMenuConfig = {
  group: 'accounting',
  appId: 'financial',
  label: { en: 'Financial', fa: 'مالی' },
  icon: 'LineChart',
  basePath: '/accounting/financial',
  routes: [
    {
      path: 'reports',
      label: { en: 'Reports', fa: 'گزارش‌ها' },
      icon: 'BarChart3',
      permission: 'accounting.financial.read',
    },
  ],
};
