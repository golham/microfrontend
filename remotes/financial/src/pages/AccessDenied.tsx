import { useTranslation } from 'react-i18next';
import { Message } from 'primereact/message';

export function AccessDenied() {
  const { t } = useTranslation('common');

  return (
    <div className="py-8">
      <Message severity="error" text={t('accessDeniedMessage')} />
    </div>
  );
}
