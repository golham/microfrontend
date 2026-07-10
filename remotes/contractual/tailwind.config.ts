import type { Config } from 'tailwindcss';
import themePreset from '@mfe/theme/tailwind';

export default {
  presets: [themePreset],
  content: ['./index.html', './src/**/*.{ts,tsx}'],
} satisfies Config;
