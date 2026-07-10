import { registerI18nResources } from '@mfe/i18n';
import { Navigate, Route, Routes } from 'react-router-dom';
import type { ShellBridge } from '@mfe/contract';
import { setupInsuranceCompanyApi } from './api/setupApi';
import { BasicInfoPage } from './pages/BasicInfoPage';
import { PermissionGuard } from './guards/PermissionGuard';
import { AccessDenied } from './pages/AccessDenied';
import { insuranceCompanyI18nResources } from './i18n/resources';

registerI18nResources(insuranceCompanyI18nResources);

export default function App({ shellBridge }: { shellBridge: ShellBridge }) {
  setupInsuranceCompanyApi(shellBridge);

  return (
    <Routes>
      <Route
        path="info"
        element={
          <PermissionGuard
            shellBridge={shellBridge}
            permission="customer.insurance-company.read"
          >
            <BasicInfoPage />
          </PermissionGuard>
        }
      />
      <Route path="access-denied" element={<AccessDenied />} />
      <Route path="*" element={<Navigate to="info" replace />} />
    </Routes>
  );
}
