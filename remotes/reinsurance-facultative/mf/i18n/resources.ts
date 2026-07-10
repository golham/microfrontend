import type { Locale } from '@mfe/contract';

export const FACULTATIVE_I18N_NAMESPACE = 'facultative';

export const facultativeTranslations: Record<
  Locale,
  Record<string, string>
> = {
  en: {
    policiesTitle: 'Facultative Policies',
    policiesDescription: 'Reinsurance facultative — Angular 21 remote POC',
    accessDenied: 'Access denied',
    localeLabel: 'Locale',
    themeLabel: 'Theme',
  },
  fa: {
    policiesTitle: 'بیمه‌نامه‌های فاکولتیو',
    policiesDescription: 'فاکولتیو بیمه اتکایی — نمونه اولیه ریموت Angular 21',
    accessDenied: 'دسترسی مجاز نیست',
    localeLabel: 'زبان',
    themeLabel: 'تم',
  },
};

export function tFacultative(locale: Locale, key: keyof typeof facultativeTranslations.en): string {
  return facultativeTranslations[locale][key] ?? facultativeTranslations.en[key];
}
