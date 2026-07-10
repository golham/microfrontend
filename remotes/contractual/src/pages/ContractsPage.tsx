import { useTranslation } from 'react-i18next';
import { Card } from 'primereact/card';
import { CONTRACTUAL_I18N_NAMESPACE } from '../i18n/resources';

export function ContractsPage() {
  const { t } = useTranslation(CONTRACTUAL_I18N_NAMESPACE);

  return (
    <Card title={t('contractsTitle')}>
      <p className="text-muted">{t('contractsDescription')}</p>
    </Card>
  );
}
