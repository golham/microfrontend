import { useTranslation } from 'react-i18next';
import { Card } from 'primereact/card';
import { CUSTOMER_I18N_NAMESPACE } from '../i18n/resources';

export function CustomerProfile() {
  const { t } = useTranslation(CUSTOMER_I18N_NAMESPACE);

  return (
    <Card title={t('profileTitle')}>
      <p className="text-muted">{t('profileDescription')}</p>
    </Card>
  );
}
