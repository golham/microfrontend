import { useTranslation } from 'react-i18next';
import { Card } from 'primereact/card';
import { INSURANCE_COMPANY_I18N_NAMESPACE } from '../i18n/resources';

export function BasicInfoPage() {
  const { t } = useTranslation(INSURANCE_COMPANY_I18N_NAMESPACE);

  return (
    <Card title={t('basicInfoTitle')}>
      <p className="text-muted">{t('basicInfoDescription')}</p>
    </Card>
  );
}
