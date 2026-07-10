import { registerI18nResources } from '@mfe/i18n';
import { Navigate, Route, Routes } from 'react-router-dom';
import type { ShellBridge } from '@mfe/contract';
import { setupCessionApi } from './api/setupApi';
import { CessionOverviewPage } from './pages/CessionOverviewPage';
import { PermissionGuard } from './guards/PermissionGuard';
import { AccessDenied } from './pages/AccessDenied';
import { cessionI18nResources } from './i18n/resources';

registerI18nResources(cessionI18nResources);

export default function App({ shellBridge }: { shellBridge: ShellBridge }) {
  setupCessionApi(shellBridge);

  return (
    <Routes>
      <Route
        path="overview"
        element={
          <PermissionGuard shellBridge={shellBridge} permission="reinsurance.cession.read">
            <CessionOverviewPage />
          </PermissionGuard>
        }
      />
      <Route path="access-denied" element={<AccessDenied />} />
      <Route path="*" element={<Navigate to="overview" replace />} />
    </Routes>
  );
}
