import { LucideIcon } from "lucide-react";
import { Consumer, ConsumerStatus, TariffCategory, ConnectionType } from "./Billing";

// Base user interface
export interface BaseUser {
  id: number | string;
  name: string;
  email: string;
  status: "active" | "inactive" | "suspended";
  created: string; // ISO date string
  lastLogin?: string; // ISO date string
}

// Admin user interface
export interface AdminUser extends BaseUser {
  role: "admin" | "superadmin";
  permissions: string[];
}

// Customer interface (for backwards compatibility)
export interface Customer extends BaseUser {
  phone?: string;
  location?: string;
  joinDate: string; // ISO date string
  totalOrders: number;
  totalSpent: number;
  lastOrder?: string; // ISO date string
}

// Re-export Consumer from Billing for easy access
export type { Consumer, ConsumerStatus, TariffCategory, ConnectionType } from "./Billing";

// User role types
export type UserRole = "admin" | "customer" | "superadmin";
export type UserStatus = "active" | "inactive" | "suspended";
export type PermissionType = "dashboard" | "customers" | "reports" | "analytics" | "settings" | "users";

// Navigation menu item interface
export interface MenuItem {
  icon: LucideIcon;
  label: string;
  id: string;
}

// User session interface
export interface UserSession {
  user: BaseUser | AdminUser | Customer;
  role: UserRole;
  permissions: PermissionType[];
  token?: string;
}

// Database table schemas for reference
export interface UsersTable {
  id: number; // Primary key, auto-increment
  name: string; // VARCHAR(255), NOT NULL
  email: string; // VARCHAR(255), UNIQUE, NOT NULL
  password_hash: string; // VARCHAR(255), NOT NULL
  role: UserRole; // ENUM('admin', 'customer', 'superadmin'), NOT NULL
  status: UserStatus; // ENUM('active', 'inactive', 'suspended'), DEFAULT 'active'
  created_at: Date; // TIMESTAMP, DEFAULT CURRENT_TIMESTAMP
  updated_at: Date; // TIMESTAMP, DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
  last_login_at?: Date; // TIMESTAMP, NULL
}

export interface CustomersTable {
  id: number; // Primary key, auto-increment
  user_id: number; // Foreign key to users.id
  phone?: string; // VARCHAR(20), NULL
  location?: string; // VARCHAR(255), NULL
  join_date: Date; // DATE, NOT NULL
  total_orders: number; // INT, DEFAULT 0
  total_spent: number; // DECIMAL(10,2), DEFAULT 0.00
  last_order_date?: Date; // DATE, NULL
  created_at: Date; // TIMESTAMP, DEFAULT CURRENT_TIMESTAMP
  updated_at: Date; // TIMESTAMP, DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
}

export interface AdminPermissionsTable {
  id: number; // Primary key, auto-increment
  user_id: number; // Foreign key to users.id
  permission: PermissionType; // VARCHAR(50), NOT NULL
  granted_at: Date; // TIMESTAMP, DEFAULT CURRENT_TIMESTAMP
  granted_by: number; // Foreign key to users.id
}