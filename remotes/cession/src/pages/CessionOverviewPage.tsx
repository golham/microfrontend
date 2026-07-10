import { useTranslation } from 'react-i18next';
import { Card } from 'primereact/card';
import { CESSION_I18N_NAMESPACE } from '../i18n/resources';

export function CessionOverviewPage() {
  const { t } = useTranslation(CESSION_I18N_NAMESPACE);

  return (
    <Card title={t('overviewTitle')}>
      <p className="text-muted">{t('overviewDescription')}</p>
    </Card>
  );
}
