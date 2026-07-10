import { createTheme } from '@mantine/core';

export const shellMantineTheme = createTheme({
  primaryColor: 'indigo',
  defaultRadius: 'md',
  fontFamily:
    'Inter, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Vazirmatn", "Tahoma", sans-serif',
  headings: {
    fontFamily:
      'Inter, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Vazirmatn", "Tahoma", sans-serif',
    fontWeight: '600',
  },
  components: {
    AppShell: {
      styles: {
        navbar: {
          borderInlineEnd: '1px solid var(--mantine-color-default-border)',
        },
        header: {
          borderBottom: '1px solid var(--mantine-color-default-border)',
        },
      },
    },
    NavLink: {
      styles: {
        root: {
          borderRadius: 'var(--mantine-radius-md)',
          '&[data-active]': {
            fontWeight: 600,
          },
        },
      },
    },
  },
});
