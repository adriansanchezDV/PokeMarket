import { ManagementLayout } from './ManagementLayout';
import { ownStoreLink, sellerNavigation } from '@/app/router/navigation';

export function SellerLayout() {
  return (
    <ManagementLayout
      title="Panel de vendedor"
      sections={[...sellerNavigation.slice(0, -1), ownStoreLink, ...sellerNavigation.slice(-1)]}
    />
  );
}
