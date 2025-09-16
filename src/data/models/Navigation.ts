import { LucideIcon } from "lucide-react";

// Navigation menu item interface
export interface MenuItem {
  icon: LucideIcon;
  label: string;
  id: string;
  href?: string; // Optional URL path
  badge?: string | number; // Optional badge/count
  children?: MenuItem[]; // For nested menus
}

// Navigation menu configuration for different user roles
export interface NavigationConfig {
  userRole: "admin" | "customer" | "superadmin";
  menuItems: MenuItem[];
  defaultPage: string;
  allowedPages: string[];
}

// Breadcrumb item for navigation
export interface BreadcrumbItem {
  label: string;
  href?: string;
  isActive?: boolean;
}

// Quick action item for dashboard
export interface QuickAction {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  href: string;
  color: "blue" | "green" | "purple" | "orange" | "red";
  isEnabled: boolean;
}

// Dashboard tab configuration
export interface DashboardTab {
  id: string;
  label: string;
  icon?: LucideIcon;
  component: string; // Component name to render
  permissions: string[];
}

// Database table schemas for reference
export interface MenuItemsTable {
  id: number; // Primary key, auto-increment
  parent_id?: number; // Foreign key to self for nested menus
  menu_key: string; // VARCHAR(100), NOT NULL (e.g., "dashboard", "customers")
  label: string; // VARCHAR(255), NOT NULL
  icon_name: string; // VARCHAR(100), NOT NULL (lucide icon name)
  href: string; // VARCHAR(500), NOT NULL
  sort_order: number; // INT, NOT NULL, DEFAULT 0
  is_active: boolean; // BOOLEAN, DEFAULT TRUE
  created_at: Date; // TIMESTAMP, DEFAULT CURRENT_TIMESTAMP
  updated_at: Date; // TIMESTAMP, DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
}

export interface RoleMenuPermissionsTable {
  id: number; // Primary key, auto-increment
  role: "admin" | "customer" | "superadmin"; // ENUM, NOT NULL
  menu_item_id: number; // Foreign key to menu_items.id
  is_allowed: boolean; // BOOLEAN, DEFAULT TRUE
  created_at: Date; // TIMESTAMP, DEFAULT CURRENT_TIMESTAMP
}

export interface UserMenuPreferencesTable {
  id: number; // Primary key, auto-increment
  user_id: number; // Foreign key to users.id
  menu_item_id: number; // Foreign key to menu_items.id
  is_pinned: boolean; // BOOLEAN, DEFAULT FALSE
  is_hidden: boolean; // BOOLEAN, DEFAULT FALSE
  custom_order?: number; // INT, NULL for custom menu ordering
  created_at: Date; // TIMESTAMP, DEFAULT CURRENT_TIMESTAMP
  updated_at: Date; // TIMESTAMP, DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
}

// Navigation breadcrumb configuration
export interface NavigationPath {
  path: string; // URL path like "/admin/customers"
  breadcrumbs: BreadcrumbItem[];
  title: string; // Page title
  description?: string; // Page description
  requiredPermissions: string[];
}

// Quick actions configuration
export interface QuickActionsConfig {
  userRole: "admin" | "customer" | "superadmin";
  actions: QuickAction[];
  maxDisplayed: number;
}

// Export all types for easy importing
export type {
  MenuItem,
  NavigationConfig,
  BreadcrumbItem,
  QuickAction,
  DashboardTab,
  NavigationPath,
  QuickActionsConfig
};