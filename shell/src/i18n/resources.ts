import { createNamespaceResources } from '@mfe/i18n';

export const SHELL_I18N_NAMESPACE = 'shell';

export const shellI18nResources = createNamespaceResources(SHELL_I18N_NAMESPACE, {
  en: {
    customer: 'Customer',
    reinsurance: 'Reinsurance',
    accounting: 'Accounting',
    theme: 'Theme',
    language: 'Language',
    logout: 'Logout',
    loading: 'Loading...',
    accessDenied: 'Access Denied',
    collapseMenu: 'Collapse menu',
    expandMenu: 'Expand menu',
    welcome: 'Welcome',
    home: 'Home',
    selectApp: 'Select an application from the menu',
    devLoginTitle: 'Development Login',
    devLoginDescription:
      'No SSO server is running on port 4000. Use dev login to access the shell locally.',
    devLoginButton: 'Continue with Dev Login',
    authProcessing: 'Processing login...',
    remoteLoadFailed: 'Failed to load {{name}}',
  },
  fa: {
    customer: 'مشتریان',
    reinsurance: 'بیمه اتکایی',
    accounting: 'حسابداری',
    theme: 'تم',
    language: 'زبان',
    logout: 'خروج',
    loading: 'در حال بارگذاری...',
    accessDenied: 'دسترسی مجاز نیست',
    collapseMenu: 'بستن منو',
    expandMenu: 'باز کردن منو',
    welcome: 'به سامانه خوش آمدید',
    home: 'خانه',
    selectApp: 'یک برنامه از منو انتخاب کنید',
    devLoginTitle: 'ورود توسعه',
    devLoginDescription:
      'سرور SSO روی پورت 4000 در حال اجرا نیست. برای دسترسی محلی از ورود توسعه استفاده کنید.',
    devLoginButton: 'ادامه با ورود توسعه',
    authProcessing: 'در حال پردازش ورود...',
    remoteLoadFailed: 'بارگذاری {{name}} ناموفق بود',
  },
});
