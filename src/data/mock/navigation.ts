import {
  BarChart3,
  Home,
  Settings,
  Users,
  FileText,
  User,
  UserCog,
  Activity,
  Zap,
  Receipt,
  Calculator,
  CreditCard
} from "lucide-react";
import { MenuItem } from "@/data/models/Navigation";

// Admin menu items (Electricity Billing Admin)
export const adminMenuItems: MenuItem[] = [
  { icon: Home, label: "Dashboard", id: "dashboard" },
  { icon: BarChart3, label: "Analytics", id: "analytics" },
  { icon: Users, label: "Consumers", id: "consumers" },
  { icon: CreditCard, label: "Payments", id: "payments" },
  { icon: FileText, label: "Reports", id: "reports" },
  { icon: Settings, label: "Settings", id: "settings" },
];

// Customer menu items (Consumer Portal)
export const customerMenuItems: MenuItem[] = [
  { icon: Home, label: "Dashboard", id: "dashboard" },
  { icon: BarChart3, label: "My Consumption", id: "consumption" },
  { icon: Receipt, label: "Bills & Readings", id: "bills-readings" },
  { icon: CreditCard, label: "Payment History", id: "payments" },
  { icon: User, label: "Profile", id: "profile" },
  { icon: Settings, label: "Settings", id: "settings" },
];

// Super admin menu items (Electricity Company Management)
export const superAdminMenuItems: MenuItem[] = [
  { icon: Home, label: "Dashboard", id: "dashboard" },
  { icon: Activity, label: "Analytics", id: "analytics" },
  { icon: Calculator, label: "Tariff Management", id: "tariffs" },
  { icon: Receipt, label: "Billing Reports", id: "reports" },
  { icon: UserCog, label: "User Management", id: "users" },
  { icon: Settings, label: "System Settings", id: "settings" },
];

// Menu configuration by user role
export const navigationConfigs = {
  admin: {
    userRole: "admin" as const,
    menuItems: adminMenuItems,
    defaultPage: "dashboard",
    allowedPages: ["dashboard", "analytics", "consumers", "payments", "reports", "settings"]
  },
  customer: {
    userRole: "customer" as const,
    menuItems: customerMenuItems,
    defaultPage: "dashboard",
    allowedPages: ["dashboard", "consumption", "bills-readings", "payments", "profile", "settings"]
  },
  superadmin: {
    userRole: "superadmin" as const,
    menuItems: superAdminMenuItems,
    defaultPage: "dashboard",
    allowedPages: ["dashboard", "analytics", "tariffs", "reports", "users", "settings"]
  }
};

// Get menu items for a specific user role
export const getMenuItemsForRole = (role: "admin" | "customer" | "superadmin"): MenuItem[] => {
  return navigationConfigs[role].menuItems;
};

// Get default page for a user role
export const getDefaultPageForRole = (role: "admin" | "customer" | "superadmin"): string => {
  return navigationConfigs[role].defaultPage;
};

// Check if a page is allowed for a user role
export const isPageAllowedForRole = (role: "admin" | "customer" | "superadmin", page: string): boolean => {
  return navigationConfigs[role].allowedPages.includes(page);
};