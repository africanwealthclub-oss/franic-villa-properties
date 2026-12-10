'use client';

import { SettingsForm } from '../../../components/admin/Managers';
import { useStore } from '../../../lib/store';

export default function AdminSettingsPage() {
  const [data, setData] = useStore();
  return <SettingsForm data={data} setData={setData} />;
}
