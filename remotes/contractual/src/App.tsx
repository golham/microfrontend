import { registerI18nResources } from '@mfe/i18n';
import { Navigate, Route, Routes } from 'react-router-dom';
import type { ShellBridge } from '@mfe/contract';
import { setupContractualApi } from './api/setupApi';
import { ContractsPage } from './pages/ContractsPage';
import { PermissionGuard } from './guards/PermissionGuard';
import { AccessDenied } from './pages/AccessDenied';
import { contractualI18nResources } from './i18n/resources';

registerI18nResources(contractualI18nResources);

export default function App({ shellBridge }: { shellBridge: ShellBridge }) {
  setupContractualApi(shellBridge);

  return (
    <Routes>
      <Route
        path="contracts"
        element={
          <PermissionGuard shellBridge={shellBridge} permission="reinsurance.contractual.read">
            <ContractsPage />
          </PermissionGuard>
        }
      />
      <Route path="access-denied" element={<AccessDenied />} />
      <Route path="*" element={<Navigate to="contracts" replace />} />
    </Routes>
  );
}
