'use client';

import EnquiriesTab from '../../../components/admin/EnquiriesTab';
import { useStore } from '../../../lib/store';

export default function AdminEnquiriesPage() {
  const [data, setData] = useStore();
  return <EnquiriesTab data={data} setData={setData} />;
}
