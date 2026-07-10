import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { PrimeReactProvider } from 'primereact/api';
import { getAuthClient } from '@mfe/auth-client';
import { I18nProvider } from '@mfe/i18n/react';
import type { ShellBridge } from '@mfe/contract';
import App from './App';
import { customerI18nResources } from './i18n/resources';
import '@mfe/theme/styles.css';
import './index.css';

const shellBridge: ShellBridge = {
  getAuth: () => getAuthClient(),
  getPermissions: () => ['customer.read', 'customer.profile.read', 'customer.profile.write'],
  getTheme: () => 'light',
  getLocale: () => 'fa',
  navigate: (path: string) => { window.location.pathname = path; },
  loadPermissions: async () => ['customer.read', 'customer.profile.read'],
  on: () => () => {},
};

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <I18nProvider resources={customerI18nResources}>
      <PrimeReactProvider>
        <App shellBridge={shellBridge} />
      </PrimeReactProvider>
    </I18nProvider>
  </StrictMode>,
);
