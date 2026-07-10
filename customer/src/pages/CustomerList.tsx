import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { customerApi } from '../api/setupApi';
import { CUSTOMER_I18N_NAMESPACE } from '../i18n/resources';

interface Customer {
  id: string;
  name: string;
  nationalId: string;
}

export function CustomerList() {
  const { t } = useTranslation(CUSTOMER_I18N_NAMESPACE);
  const { t: tCommon } = useTranslation('common');
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    customerApi<Customer[]>('/customers')
      .then(setCustomers)
      .catch(() =>
        setCustomers([
          { id: '1', name: 'علی رضایی', nationalId: '0012345678' },
          { id: '2', name: 'Sara Johnson', nationalId: '0098765432' },
        ]),
      )
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <h1 className="text-xl font-semibold mb-4">{t('listTitle')}</h1>
      <DataTable value={customers} loading={loading} paginator rows={10}>
        <Column field="name" header={tCommon('name')} />
        <Column field="nationalId" header={tCommon('nationalId')} />
      </DataTable>
    </div>
  );
}
