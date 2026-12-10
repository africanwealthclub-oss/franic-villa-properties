'use client';

import { TestimonialsTab } from '../../../components/admin/Managers';
import { useStore } from '../../../lib/store';

export default function AdminTestimonialsPage() {
  const [data, setData] = useStore();
  return <TestimonialsTab data={data} setData={setData} />;
}
