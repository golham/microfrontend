import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { federation } from '@module-federation/vite';
import remotesManifest from './config/remotes.manifest.dev.json';
import { buildModuleFederationRemotes } from './config/buildRemotes';
import { hostFederationDts } from '../configs/federation-dts';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const remotes = buildModuleFederationRemotes(remotesManifest);

  return {
    optimizeDeps: {
      exclude: ['@mfe/i18n', '@mfe/i18n/react'],
    },
    resolve: {
      dedupe: ['i18next', 'react-i18next', 'react', 'react-dom'],
    },
    plugins: [
      react(),
      federation({
        name: 'shell',
        remotes,
        dts: hostFederationDts,
        shared: {
          react: { singleton: true, requiredVersion: '^19.0.0' },
          'react-dom': { singleton: true, requiredVersion: '^19.0.0' },
          'react-router-dom': { singleton: true },
          '@mfe/auth-client': { singleton: true, requiredVersion: '1.0.0' },
          '@mfe/i18n': { singleton: true, requiredVersion: '1.0.0' },
          '@mfe/theme': { singleton: true, requiredVersion: '1.0.0' },
          '@mfe/contract': { singleton: true, requiredVersion: '1.0.0' },
          '@mfe/icons': { singleton: true, requiredVersion: '1.0.0' },
        },
      }),
    ],
    server: {
      port: 5000,
      origin: 'http://localhost:5000',
    },
    preview: {
      port: 5000,
    },
    build: {
      target: 'chrome89',
      modulePreload: false,
    },
    define: {
      'import.meta.env.VITE_SSO_URL': JSON.stringify(env.VITE_SSO_URL ?? 'http://localhost:4000'),
      'import.meta.env.VITE_API_URL': JSON.stringify(env.VITE_API_URL ?? 'http://localhost:8080'),
    },
  };
});
