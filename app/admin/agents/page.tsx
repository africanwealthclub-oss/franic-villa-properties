'use client';

import { AgentsTab } from '../../../components/admin/Managers';
import { useStore } from '../../../lib/store';

export default function AdminAgentsPage() {
  const [data, setData] = useStore();
  return <AgentsTab data={data} setData={setData} />;
}
