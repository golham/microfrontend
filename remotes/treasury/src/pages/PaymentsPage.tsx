import { useTranslation } from 'react-i18next';
import { Card } from 'primereact/card';
import { TREASURY_I18N_NAMESPACE } from '../i18n/resources';

export function PaymentsPage() {
  const { t } = useTranslation(TREASURY_I18N_NAMESPACE);

  return (
    <Card title={t('paymentsTitle')}>
      <p className="text-muted">{t('paymentsDescription')}</p>
    </Card>
  );
}
