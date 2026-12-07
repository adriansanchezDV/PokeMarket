import {
  Bell,
  CreditCard,
  Heart,
  House,
  Layers2,
  LayoutDashboard,
  MapPin,
  Package,
  Plus,
  ReceiptText,
  Settings,
  ShoppingCart,
  Store,
  Tags,
  UserRound,
  Users,
  type LucideIcon,
} from 'lucide-react';
import type { UserRole } from '@/features/auth/types/auth.types';

export type NavigationLink = {
  label: string;
  to: string;
  Icon: LucideIcon;
  end?: boolean;
  activeOn?: string;
  roles?: readonly UserRole[];
};

export type AreaItem =
  | NavigationLink
  | {
      label: string;
      Icon: LucideIcon;
      reason: string;
    };

const accountOverview = { label: 'Resumen', to: '/account', Icon: LayoutDashboard, end: true };
const favorites = { label: 'Favoritos', to: '/account/favorites', Icon: Heart };
const orders = { label: 'Mis compras', to: '/account/orders', Icon: ReceiptText };
const notifications = { label: 'Notificaciones', to: '/account/notifications', Icon: Bell };
const cart = { label: 'Carrito', to: '/cart', Icon: ShoppingCart };
const createStore = {
  label: 'Crear tienda',
  to: '/become-seller',
  Icon: Store,
  roles: ['customer'],
} as const;
const sellerPanel = {
  label: 'Panel de vendedor',
  to: '/seller',
  Icon: Store,
  roles: ['seller'],
} as const;
const adminPanel = {
  label: 'Administración',
  to: '/admin',
  Icon: Settings,
  roles: ['admin'],
} as const;
const publish = { label: 'Publicar carta', to: '/seller/products/new', Icon: Plus, end: true };

export const roleLabels: Record<UserRole, string> = {
  customer: 'Comprador',
  seller: 'Vendedor',
  admin: 'Administrador',
};

export const homeNavigation = { to: '/', label: 'Inicio', Icon: House, end: true };

export const mainNavigation = [
  homeNavigation,
  { to: '/cards', label: 'Cartas', Icon: CreditCard },
  { to: '/sets', label: 'Expansiones', Icon: Layers2 },
  { to: '/products', label: 'Ofertas', Icon: Tags },
  { to: '/stores', label: 'Tiendas', Icon: Store },
] satisfies NavigationLink[];

export const headerActions = [favorites, cart, notifications];
export const mobileCart = cart;

export const accountNavigation = [
  accountOverview,
  { label: 'Mi perfil', to: '/account/profile', Icon: UserRound },
  orders,
  favorites,
  { label: 'Direcciones', to: '/account/addresses', Icon: MapPin },
  notifications,
];

export const mobileAccountShortcuts = [favorites, notifications];
export const accountShortcuts = [orders, ...mobileAccountShortcuts];
export const accountAreas = [createStore, sellerPanel, adminPanel];

export function linksForRole(links: readonly NavigationLink[], role?: UserRole) {
  return links.filter(({ roles }) => !roles || (role !== undefined && roles.includes(role)));
}

export const sellerNavigation = [
  { label: 'Resumen', to: '/seller', Icon: LayoutDashboard, end: true },
  {
    label: 'Inventario',
    to: '/seller/products',
    Icon: Package,
    end: true,
    activeOn: '/seller/products/:productId/edit',
  },
  publish,
  { label: 'Ventas', to: '/seller/orders', Icon: ReceiptText },
  { label: 'Configuración', to: '/seller/settings', Icon: Settings },
] satisfies NavigationLink[];

export const ownStoreLink = {
  label: 'Ver mi tienda',
  Icon: Store,
  reason: 'Esta opción requiere identificar tu perfil comercial.',
};

export const adminNavigation = [
  { label: 'Resumen', to: '/admin', Icon: LayoutDashboard, end: true },
  { label: 'Usuarios', to: '/admin/users', Icon: Users },
  { label: 'Vendedores', to: '/admin/sellers', Icon: Store },
  { label: 'Expansiones', to: '/admin/sets', Icon: Layers2 },
  { label: 'Cartas', to: '/admin/cards', Icon: CreditCard },
] satisfies NavigationLink[];

export function sellDestination(role?: UserRole): {
  to: string;
  label: string;
  state?: { from: string };
} {
  switch (role) {
    case 'customer':
      return { to: createStore.to, label: 'Vender' };
    case 'seller':
      return { to: publish.to, label: 'Vender' };
    case 'admin':
      return { to: adminPanel.to, label: adminPanel.label };
    default:
      return { to: '/login', label: 'Vender', state: { from: createStore.to } };
  }
}
