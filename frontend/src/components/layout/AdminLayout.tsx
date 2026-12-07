import { ManagementLayout } from './ManagementLayout';
import { adminNavigation } from '@/app/router/navigation';

export function AdminLayout() {
  return <ManagementLayout title="Administración" sections={adminNavigation} />;
}
