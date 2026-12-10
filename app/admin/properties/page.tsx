'use client';

import PropertiesTab from '../../../components/admin/PropertiesTab';
import { useStore } from '../../../lib/store';

export default function AdminPropertiesPage() {
  const [data, setData] = useStore();
  return <PropertiesTab data={data} setData={setData} />;
}
