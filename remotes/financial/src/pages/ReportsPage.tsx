import { useTranslation } from 'react-i18next';
import { Card } from 'primereact/card';
import { FINANCIAL_I18N_NAMESPACE } from '../i18n/resources';

export function ReportsPage() {
  const { t } = useTranslation(FINANCIAL_I18N_NAMESPACE);

  return (
    <Card title={t('reportsTitle')}>
      <p className="text-muted">{t('reportsDescription')}</p>
    </Card>
  );
}
