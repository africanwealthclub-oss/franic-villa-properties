// Admin layout: the flat admin shell (sidebar + content) wraps every
// /admin/* page. The root layout renders no header or footer, so admin
// pages never show the public site chrome.
import AdminShell from '../../components/admin/AdminShell';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <AdminShell>{children}</AdminShell>;
}
