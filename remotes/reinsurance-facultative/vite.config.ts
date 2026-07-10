import { defineConfig } from 'vite';
import { federation } from '@module-federation/vite';
import { remoteFederationDts } from '../../configs/federation-dts';

export default defineConfig({
  plugins: [
    federation({
      name: 'facultative',
      filename: 'remoteEntry.js',
      exposes: {
        './App': './mf/mount.ts',
        './menuConfig': './mf/menuConfig.ts',
      },
      shared: {
        '@mfe/contract': { singleton: true, requiredVersion: '1.0.0' },
      },
      dts: remoteFederationDts,
    }),
  ],
  server: {
    port: 5005,
    origin: 'http://localhost:5005',
    cors: true,
  },
  build: {
    target: 'chrome89',
    modulePreload: false,
    outDir: 'dist-mf',
  },
});
