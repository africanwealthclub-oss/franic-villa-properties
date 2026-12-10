'use client';

import { BlogTab } from '../../../components/admin/Managers';
import { useStore } from '../../../lib/store';

export default function AdminBlogPage() {
  const [data, setData] = useStore();
  return <BlogTab data={data} setData={setData} />;
}
