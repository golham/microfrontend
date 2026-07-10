import { registerI18nResources } from '@mfe/i18n';
import { Navigate, Route, Routes } from 'react-router-dom';
import type { ShellBridge } from '@mfe/contract';
import { setupCustomerApi } from './api/setupApi';
import { CustomerList } from './pages/CustomerList';
import { CustomerProfile } from './pages/CustomerProfile';
import { PermissionGuard } from './guards/PermissionGuard';
import { AccessDenied } from './pages/AccessDenied';
import { customerI18nResources } from './i18n/resources';

registerI18nResources(customerI18nResources);

interface AppProps {
  shellBridge: ShellBridge;
}

export default function App({ shellBridge }: AppProps) {
  setupCustomerApi(shellBridge);

  return (
    <Routes>
      <Route
        path="list"
        element={
          <PermissionGuard shellBridge={shellBridge} permission="customer.read">
            <CustomerList />
          </PermissionGuard>
        }
      />
      <Route
        path="profile"
        element={
          <PermissionGuard shellBridge={shellBridge} permission="customer.profile.read">
            <CustomerProfile />
          </PermissionGuard>
        }
      />
      <Route path="access-denied" element={<AccessDenied />} />
      <Route path="*" element={<Navigate to="list" replace />} />
    </Routes>
  );
}
