import { useEffect, useState } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { customerApi } from '../api/setupApi';

interface Customer {
  id: string;
  name: string;
  nationalId: string;
}

export function CustomerList() {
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
      <h1 className="text-xl font-semibold mb-4">Customer List</h1>
      <DataTable value={customers} loading={loading} paginator rows={10}>
        <Column field="name" header="Name" />
        <Column field="nationalId" header="National ID" />
      </DataTable>
    </div>
  );
}
