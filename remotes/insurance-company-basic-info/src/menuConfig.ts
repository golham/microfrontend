import type { RemoteMenuConfig } from '@mfe/contract';

export const menuConfig: RemoteMenuConfig = {
  group: 'customer',
  appId: 'insuranceCompanyBasicInfo',
  label: { en: 'Insurance Company', fa: 'شرکت بیمه' },
  icon: 'Building',
  basePath: '/customer/insurance-company',
  routes: [
    {
      path: 'info',
      label: { en: 'Basic Info', fa: 'اطلاعات پایه' },
      icon: 'Info',
      permission: 'customer.insurance-company.read',
    },
  ],
};
