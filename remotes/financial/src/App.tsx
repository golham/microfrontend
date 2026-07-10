import { registerI18nResources } from '@mfe/i18n';
import { Navigate, Route, Routes } from 'react-router-dom';
import type { ShellBridge } from '@mfe/contract';
import { setupFinancialApi } from './api/setupApi';
import { ReportsPage } from './pages/ReportsPage';
import { PermissionGuard } from './guards/PermissionGuard';
import { AccessDenied } from './pages/AccessDenied';
import { financialI18nResources } from './i18n/resources';

registerI18nResources(financialI18nResources);

export default function App({ shellBridge }: { shellBridge: ShellBridge }) {
  setupFinancialApi(shellBridge);

  return (
    <Routes>
      <Route
        path="reports"
        element={
          <PermissionGuard shellBridge={shellBridge} permission="accounting.financial.read">
            <ReportsPage />
          </PermissionGuard>
        }
      />
      <Route path="access-denied" element={<AccessDenied />} />
      <Route path="*" element={<Navigate to="reports" replace />} />
    </Routes>
  );
}
