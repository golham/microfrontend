import type { RemoteMenuConfig } from '@mfe/contract';

export const menuConfig: RemoteMenuConfig = {
  group: 'reinsurance',
  appId: 'contractual',
  label: { en: 'Contractual', fa: 'قراردادی' },
  icon: 'File',
  basePath: '/reinsurance/contractual',
  routes: [
    {
      path: 'contracts',
      label: { en: 'Contracts', fa: 'قراردادها' },
      icon: 'List',
      permission: 'reinsurance.contractual.read',
    },
  ],
};
