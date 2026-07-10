import { DirectionProvider, MantineProvider } from '@mantine/core';
import { useEffect } from 'react';
import { useLocale } from '@mfe/i18n/react';
import { useTheme } from '@mfe/theme';
import type { ReactNode } from 'react';
import { shellMantineTheme } from './mantineTheme';

export function ShellMantineProvider({ children }: { children: ReactNode }) {
  const { theme } = useTheme();
  const { locale } = useLocale();
  const direction = locale === 'fa' ? 'rtl' : 'ltr';

  useEffect(() => {
    document.documentElement.setAttribute('dir', direction);
  }, [direction]);

  return (
    <DirectionProvider key={locale} initialDirection={direction} detectDirection={false}>
      <MantineProvider
        theme={shellMantineTheme}
        forceColorScheme={theme}
        defaultColorScheme={theme}
      >
        {children}
      </MantineProvider>
    </DirectionProvider>
  );
}
