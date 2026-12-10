'use client';

import { ContactForm } from '../../../components/admin/SiteEditors';
import { useStore } from '../../../lib/store';

export default function AdminContactPage() {
  const [data, setData] = useStore();
  return <ContactForm data={data} setData={setData} />;
}
