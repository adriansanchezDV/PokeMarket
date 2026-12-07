import { createBrowserRouter } from 'react-router';

import { AccountLayout } from '@/components/layout/AccountLayout';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { AuthLayout } from '@/components/layout/AuthLayout';
import { CheckoutLayout } from '@/components/layout/CheckoutLayout';
import { MainLayout } from '@/components/layout/MainLayaout';
import { SellerLayout } from '@/components/layout/SellerLayout';
import { NotFoundPage } from '@/components/NotFoundPage';

import { AdminDashboardPage } from '@/features/admin/pages/AdminDashboardPage';
import { AdminSectionPage } from '@/features/admin/pages/AdminSections';
import { AddressesPage } from '@/features/addresses/pages/AddressesPage';
import { ForbiddenPage } from '@/features/auth/pages/ForbiddenPage';
import { LoginPage } from '@/features/auth/pages/LoginPage';
import { RegisterPage } from '@/features/auth/pages/RegisterPage';
import { CartPage } from '@/features/cart/pages/CartPage';
import { CardDetailPage } from '@/features/catalog/cards/pages/CardDetailPage';
import { CatalogPage } from '@/features/catalog/cards/pages/CatalogPage';
import { SetDetailPage } from '@/features/catalog/sets/pages/SetDetailPage';
import { SetsPage } from '@/features/catalog/sets/pages/SetsPage';
import { CheckoutPage } from '@/features/checkout/pages/CheckoutPage';
import { CheckoutSuccessPage } from '@/features/checkout/pages/CheckoutSuccessPage';
import { FavoritesPage } from '@/features/favorites/pages/FavoritesPage';
import { HomePage } from '@/features/home/pages/HomePage';
import { NotificationsPage } from '@/features/notifications/pages/NotificationsPage';
import { OrderDetailPage } from '@/features/orders/pages/OrderDetailPage';
import { OrdersPage } from '@/features/orders/pages/OrdersPage';
import { ProductDetailPage } from '@/features/products/pages/ProductDetailPage';
import { ProductsPage } from '@/features/products/pages/ProductsPage';
import { CreateProductPage } from '@/features/seller/pages/CreateProductPage';
import { CreateSellerPage } from '@/features/seller/pages/CreateSellerPage';
import { EditProductPage } from '@/features/seller/pages/EditProductPage';
import { SellerDashboardPage } from '@/features/seller/pages/SellerDashboardPage';
import { SellerOrderDetailPage } from '@/features/seller/pages/SellerOrderDetailPage';
import { SellerOrdersPage } from '@/features/seller/pages/SellerOrdersPage';
import { SellerProductsPage } from '@/features/seller/pages/SellerProductsPage';
import { SellerProfilePage } from '@/features/seller/pages/SellerProfilePage';
import { SellPage } from '@/features/seller/pages/SellPage';
import { StoreDetailPage } from '@/features/store/pages/StoreDetailPage';
import { StoresPage } from '@/features/store/pages/StoresPage';
import { AccountDashboardPage } from '@/features/users/pages/AccountDashboardPage';
import { ProfilePage } from '@/features/users/pages/ProfilePage';
import { GuestRoute } from './GuestRoute';
import { LegacyOrdersRedirect } from './LegacyOrdersRedirect';
import { ProtectedRoute } from './ProtectedRoute';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: MainLayout,
    children: [
      { index: true, Component: HomePage },
      { path: 'cards', Component: CatalogPage },
      { path: 'cards/:cardId', Component: CardDetailPage },
      { path: 'products', Component: ProductsPage },
      { path: 'products/:productId', Component: ProductDetailPage },
      { path: 'sets', Component: SetsPage },
      { path: 'sets/:setId', Component: SetDetailPage },
      { path: 'stores', Component: StoresPage },
      { path: 'stores/:sellerId', Component: StoreDetailPage },
      { path: 'sell', Component: SellPage },
      { path: 'orders', Component: LegacyOrdersRedirect },
      {
        Component: ProtectedRoute,
        children: [
          { path: 'cart', Component: CartPage },
          {
            path: 'account',
            Component: AccountLayout,
            children: [
              { index: true, Component: AccountDashboardPage },
              { path: 'profile', Component: ProfilePage },
              { path: 'favorites', Component: FavoritesPage },
              { path: 'orders', Component: OrdersPage },
              { path: 'orders/:orderId', Component: OrderDetailPage },
              { path: 'addresses', Component: AddressesPage },
              { path: 'notifications', Component: NotificationsPage },
            ],
          },
        ],
      },
      {
        element: (
          <ProtectedRoute allowedRoles={['customer']} redirectByRole={{ seller: '/seller' }} />
        ),
        children: [{ path: 'become-seller', Component: CreateSellerPage }],
      },
      { path: 'forbidden', Component: ForbiddenPage },
      { path: '*', Component: NotFoundPage },
    ],
  },
  {
    Component: AuthLayout,
    children: [
      {
        Component: GuestRoute,
        children: [
          { path: 'login', Component: LoginPage },
          { path: 'register', Component: RegisterPage },
        ],
      },
    ],
  },
  {
    element: <ProtectedRoute standalone />,
    children: [
      {
        path: 'checkout',
        Component: CheckoutLayout,
        children: [
          { index: true, Component: CheckoutPage },
          { path: 'success/:orderId', Component: CheckoutSuccessPage },
        ],
      },
    ],
  },
  {
    element: <ProtectedRoute allowedRoles={['seller']} standalone />,
    children: [
      {
        path: 'seller',
        Component: SellerLayout,
        children: [
          { index: true, Component: SellerDashboardPage },
          { path: 'products', Component: SellerProductsPage },
          { path: 'products/new', Component: CreateProductPage },
          { path: 'products/:productId/edit', Component: EditProductPage },
          { path: 'orders', Component: SellerOrdersPage },
          { path: 'orders/:itemId', Component: SellerOrderDetailPage },
          { path: 'settings', Component: SellerProfilePage },
        ],
      },
    ],
  },
  {
    element: <ProtectedRoute allowedRoles={['admin']} standalone />,
    children: [
      {
        path: 'admin',
        Component: AdminLayout,
        children: [
          { index: true, Component: AdminDashboardPage },
          { path: 'users', element: <AdminSectionPage section="users" /> },
          { path: 'sellers', element: <AdminSectionPage section="sellers" /> },
          { path: 'sets', element: <AdminSectionPage section="sets" /> },
          { path: 'cards', element: <AdminSectionPage section="cards" /> },
        ],
      },
    ],
  },
]);
