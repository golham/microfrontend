import type { AppGroup, RemoteMenuConfig } from '@mfe/contract';
import type { ComponentType } from 'react';
import type { ShellBridge } from '@mfe/contract';

export interface RemoteDefinition {
  name: string;
  group: AppGroup;
  appId: string;
  basePath: string;
  type: 'react' | 'angular';
  loadApp: () => Promise<{ default: ComponentType<{ shellBridge: ShellBridge }> } | { default: unknown }>;
  loadMenuConfig: () => Promise<{ menuConfig: RemoteMenuConfig }>;
  fallbackMenuConfig: RemoteMenuConfig;
}

export const REMOTE_REGISTRY: RemoteDefinition[] = [
  {
    name: 'customer',
    group: 'customer',
    appId: 'customer',
    basePath: '/customer',
    type: 'react',
    loadApp: () => import('customer/App'),
    loadMenuConfig: () => import('customer/menuConfig'),
    fallbackMenuConfig: {
      group: 'customer',
      appId: 'customer',
      label: { en: 'Customer', fa: 'مشتری' },
      icon: 'User',
      basePath: '/customer',
      routes: [
        { path: 'list', label: { en: 'Customer List', fa: 'لیست مشتریان' }, icon: 'List', permission: 'customer.read' },
        { path: 'profile', label: { en: 'Profile', fa: 'پروفایل' }, icon: 'IdCard', permission: 'customer.profile.read' },
      ],
    },
  },
  {
    name: 'insuranceCompanyBasicInfo',
    group: 'customer',
    appId: 'insuranceCompanyBasicInfo',
    basePath: '/customer/insurance-company',
    type: 'react',
    loadApp: () => import('insuranceCompanyBasicInfo/App'),
    loadMenuConfig: () => import('insuranceCompanyBasicInfo/menuConfig'),
    fallbackMenuConfig: {
      group: 'customer',
      appId: 'insuranceCompanyBasicInfo',
      label: { en: 'Insurance Company', fa: 'شرکت بیمه' },
      icon: 'Building',
      basePath: '/customer/insurance-company',
      routes: [
        { path: 'info', label: { en: 'Basic Info', fa: 'اطلاعات پایه' }, icon: 'Info' },
      ],
    },
  },
  {
    name: 'facultative',
    group: 'reinsurance',
    appId: 'facultative',
    basePath: '/reinsurance/facultative',
    type: 'angular',
    loadApp: () => import('facultative/App'),
    loadMenuConfig: () => import('facultative/menuConfig'),
    fallbackMenuConfig: {
      group: 'reinsurance',
      appId: 'facultative',
      label: { en: 'Facultative', fa: 'فاکولتیو' },
      icon: 'File',
      basePath: '/reinsurance/facultative',
      routes: [
        { path: 'policies', label: { en: 'Policies', fa: 'بیمه‌نامه‌ها' }, icon: 'File', permission: 'reinsurance.facultative.read' },
      ],
    },
  },
  {
    name: 'cession',
    group: 'reinsurance',
    appId: 'cession',
    basePath: '/reinsurance/cession',
    type: 'react',
    loadApp: () => import('cession/App'),
    loadMenuConfig: () => import('cession/menuConfig'),
    fallbackMenuConfig: {
      group: 'reinsurance',
      appId: 'cession',
      label: { en: 'Cession', fa: 'واگذاری' },
      icon: 'Shield',
      basePath: '/reinsurance/cession',
      routes: [
        { path: 'overview', label: { en: 'Overview', fa: 'نمای کلی' }, icon: 'List', permission: 'reinsurance.cession.read' },
      ],
    },
  },
  {
    name: 'contractual',
    group: 'reinsurance',
    appId: 'contractual',
    basePath: '/reinsurance/contractual',
    type: 'react',
    loadApp: () => import('contractual/App'),
    loadMenuConfig: () => import('contractual/menuConfig'),
    fallbackMenuConfig: {
      group: 'reinsurance',
      appId: 'contractual',
      label: { en: 'Contractual', fa: 'قراردادی' },
      icon: 'File',
      basePath: '/reinsurance/contractual',
      routes: [
        { path: 'contracts', label: { en: 'Contracts', fa: 'قراردادها' }, icon: 'List', permission: 'reinsurance.contractual.read' },
      ],
    },
  },
  {
    name: 'financial',
    group: 'accounting',
    appId: 'financial',
    basePath: '/accounting/financial',
    type: 'react',
    loadApp: () => import('financial/App'),
    loadMenuConfig: () => import('financial/menuConfig'),
    fallbackMenuConfig: {
      group: 'accounting',
      appId: 'financial',
      label: { en: 'Financial', fa: 'مالی' },
      icon: 'LineChart',
      basePath: '/accounting/financial',
      routes: [{ path: 'reports', label: { en: 'Reports', fa: 'گزارش‌ها' } }],
    },
  },
  {
    name: 'treasury',
    group: 'accounting',
    appId: 'treasury',
    basePath: '/accounting/treasury',
    type: 'react',
    loadApp: () => import('treasury/App'),
    loadMenuConfig: () => import('treasury/menuConfig'),
    fallbackMenuConfig: {
      group: 'accounting',
      appId: 'treasury',
      label: { en: 'Treasury', fa: 'خزانه' },
      icon: 'Banknote',
      basePath: '/accounting/treasury',
      routes: [{ path: 'payments', label: { en: 'Payments', fa: 'پرداخت‌ها' } }],
    },
  },
];
