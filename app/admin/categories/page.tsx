'use client';

import { CategoriesTab } from '../../../components/admin/Managers';
import { useStore } from '../../../lib/store';

export default function AdminCategoriesPage() {
  const [data, setData] = useStore();
  return <CategoriesTab data={data} setData={setData} />;
}
