import { registerI18nResources } from '@mfe/i18n';
import { Navigate, Route, Routes } from 'react-router-dom';
import type { ShellBridge } from '@mfe/contract';
import { setupTreasuryApi } from './api/setupApi';
import { PaymentsPage } from './pages/PaymentsPage';
import { PermissionGuard } from './guards/PermissionGuard';
import { AccessDenied } from './pages/AccessDenied';
import { treasuryI18nResources } from './i18n/resources';

registerI18nResources(treasuryI18nResources);

export default function App({ shellBridge }: { shellBridge: ShellBridge }) {
  setupTreasuryApi(shellBridge);

  return (
    <Routes>
      <Route
        path="payments"
        element={
          <PermissionGuard shellBridge={shellBridge} permission="accounting.treasury.read">
            <PaymentsPage />
          </PermissionGuard>
        }
      />
      <Route path="access-denied" element={<AccessDenied />} />
      <Route path="*" element={<Navigate to="payments" replace />} />
    </Routes>
  );
}
