import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { federation } from '@module-federation/vite';
import { remoteFederationDts } from '../configs/federation-dts';
import { federationRemoteDts } from '../configs/federationDts';

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    federation({
      name: 'customer',
      filename: 'remoteEntry.js',
      dts: federationRemoteDts,
      exposes: {
        './App': './src/App.tsx',
        './menuConfig': './src/menuConfig.ts',
      },
      shared: {
        react: { singleton: true, requiredVersion: '^19.0.0' },
        'react-dom': { singleton: true, requiredVersion: '^19.0.0' },
        'react-router-dom': { singleton: true },
        '@mfe/auth-client': { singleton: true, requiredVersion: '1.0.0' },
        '@mfe/i18n': { singleton: true, requiredVersion: '1.0.0' },
        '@mfe/theme': { singleton: true, requiredVersion: '1.0.0' },
        '@mfe/contract': { singleton: true, requiredVersion: '1.0.0' },
      },
      dts: remoteFederationDts,
    }),
  ],
  server: {
    port: 5001,
    origin: 'http://localhost:5001',
    cors: true,
  },
  preview: {
    port: 5001,
  },
  build: {
    target: 'chrome89',
    modulePreload: false,
  },
});
