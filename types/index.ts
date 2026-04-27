// types/index.ts
export interface User {
  id: string;
  email: string;
  role: Role;
  organizationId: string;
  createdAt: DateTime;
}

export interface Organization {
  id: string;
  name: string;
  stripeId?: string;
  createdAt: DateTime;
}

export interface Location {
  id: string;
  organizationId: string;
  name: string;
  address: string;
  qrCodeUrl?: string;
}

export interface Menu {
  id: string;
  locationId: string;
  name: string;
  isActive: boolean;
  sections: MenuSection[];
}

export interface MenuSection {
  id: string;
  menuId: string;
  name: string;
  order: number;
  items: MenuItem[];
}

export interface MenuItem {
  id: string;
  sectionId: string;
  name: string;
  price: number;
  imageUrl?: string;
  modifiers: MenuItemModifier[];
}

export interface MenuItemModifier {
  id: string;
  itemId: string;
  name: string;
  price: number;
  required: boolean;
}

export interface Order {
  id: string;
  locationId: string;
  tableId?: string;
  customerId?: string;
  status: OrderStatus;
  total: number;
  createdAt: DateTime;
  items: OrderItem[];
}

export interface OrderItem {
  id: string;
  orderId: string;
  itemId: string;
  quantity: number;
  modifiers?: unknown; // JSON
}

export interface Customer {
  id: string;
  organizationId: string;
  email?: string;
  phone?: string;
  loyaltyPoints: number;
}

export interface Subscription {
  id: string;
  organizationId: string;
  plan: string;
  status: string;
  trialEndsAt?: DateTime;
}

export interface Event {
  id: string;
  organizationId: string;
  type: string;
  data: unknown;
  createdAt: DateTime;
}

export interface Membership {
  id: string;
  userId: string;
  organizationId: string;
  role: Role;
}

export type Role = 'OWNER' | 'MANAGER' | 'STAFF' | 'VIEWER';
export type OrderStatus = 'PENDING' | 'CONFIRMED' | 'PREPARING' | 'READY' | 'COMPLETED';
export type DateTime = string; // ISO string
