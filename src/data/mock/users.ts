import { Activity, Users, Database, Shield } from "lucide-react";
import { AdminUser, PermissionType } from "@/data/models/User";
import { SystemStats, AdminActivity } from "@/data/models/System";
import { ChangeType } from "@/data/models/Financial";

// Admin users data (from UserManagementPage.tsx)
export const mockAdminUsers: AdminUser[] = [
  {
    id: 1,
    name: "John Smith",
    email: "john.smith@company.com",
    role: "admin",
    status: "active",
    lastLogin: "2024-01-15",
    created: "2024-01-01",
    permissions: ["dashboard", "customers", "reports"],
  },
  {
    id: 2,
    name: "Sarah Wilson",
    email: "sarah.wilson@company.com",
    role: "admin",
    status: "active",
    lastLogin: "2024-01-14",
    created: "2024-01-03",
    permissions: ["dashboard", "customers", "analytics"],
  },
  {
    id: 3,
    name: "Mike Brown",
    email: "mike.brown@company.com",
    role: "admin",
    status: "inactive",
    lastLogin: "2024-01-10",
    created: "2023-12-15",
    permissions: ["dashboard", "settings"],
  },
  {
    id: 4,
    name: "Lisa Davis",
    email: "lisa.davis@company.com",
    role: "admin",
    status: "active",
    lastLogin: "2024-01-15",
    created: "2024-01-02",
    permissions: ["dashboard", "customers", "analytics", "reports"],
  },
  {
    id: 5,
    name: "Alex Johnson",
    email: "alex.johnson@company.com",
    role: "superadmin",
    status: "active",
    lastLogin: "2024-01-15",
    created: "2023-12-01",
    permissions: ["dashboard", "customers", "analytics", "reports", "settings", "users"],
  }
];

// System statistics (from SuperAdminDashboard.tsx)
export const mockSystemStats: SystemStats[] = [
  {
    title: "Total Admin Users",
    value: "12",
    change: "+2",
    changeType: "increase" as ChangeType,
    icon: Users,
  },
  {
    title: "System Uptime",
    value: "99.9%",
    change: "+0.1%",
    changeType: "increase" as ChangeType,
    icon: Activity,
  },
  {
    title: "Database Health",
    value: "Optimal",
    change: "Stable",
    changeType: "stable" as ChangeType,
    icon: Database,
  },
  {
    title: "Security Score",
    value: "98/100",
    change: "+3",
    changeType: "increase" as ChangeType,
    icon: Shield,
  },
];

// Recent admin activity (from SuperAdminDashboard.tsx)
export const mockAdminActivity: AdminActivity[] = [
  {
    id: "1",
    adminId: 1,
    adminName: "John Smith",
    action: "Created new customer account",
    target: "Alice Johnson",
    timestamp: "2024-01-15T10:30:00Z",
    status: "success",
    details: "Customer ID: 1001",
    ipAddress: "192.168.1.100"
  },
  {
    id: "2",
    adminId: 2,
    adminName: "Sarah Wilson",
    action: "Updated order status",
    target: "Order #ORD-001",
    timestamp: "2024-01-15T09:45:00Z",
    status: "success",
    details: "Changed from 'pending' to 'shipped'",
    ipAddress: "192.168.1.101"
  },
  {
    id: "3",
    adminId: 4,
    adminName: "Lisa Davis",
    action: "Generated monthly report",
    target: "Financial Report",
    timestamp: "2024-01-15T08:20:00Z",
    status: "success",
    details: "December 2024 financial summary",
    ipAddress: "192.168.1.102"
  },
  {
    id: "4",
    adminId: 3,
    adminName: "Mike Brown",
    action: "Failed login attempt",
    timestamp: "2024-01-14T22:15:00Z",
    status: "failed",
    details: "Invalid password",
    ipAddress: "192.168.1.103"
  },
  {
    id: "5",
    adminId: 5,
    adminName: "Alex Johnson",
    action: "Modified system settings",
    target: "Email Configuration",
    timestamp: "2024-01-14T16:30:00Z",
    status: "success",
    details: "Updated SMTP server settings",
    ipAddress: "192.168.1.104"
  }
];

// User statistics summary
export const userStats = {
  totalAdmins: mockAdminUsers.length,
  activeAdmins: mockAdminUsers.filter(u => u.status === "active").length,
  inactiveAdmins: mockAdminUsers.filter(u => u.status === "inactive").length,
  superAdmins: mockAdminUsers.filter(u => u.role === "superadmin").length,
  regularAdmins: mockAdminUsers.filter(u => u.role === "admin").length,
  recentLogins: mockAdminUsers.filter(u => {
    if (!u.lastLogin) return false;
    const lastLogin = new Date(u.lastLogin);
    const today = new Date();
    const diffTime = Math.abs(today.getTime() - lastLogin.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= 7;
  }).length
};

// Get admin users with filtering and pagination
export const getAdminUsers = (filters?: {
  role?: "admin" | "superadmin";
  status?: "active" | "inactive";
  search?: string;
  page?: number;
  limit?: number;
}) => {
  let filteredUsers = [...mockAdminUsers];

  // Apply role filter
  if (filters?.role) {
    filteredUsers = filteredUsers.filter(user => user.role === filters.role);
  }

  // Apply status filter
  if (filters?.status) {
    filteredUsers = filteredUsers.filter(user => user.status === filters.status);
  }

  // Apply search filter
  if (filters?.search) {
    const searchLower = filters.search.toLowerCase();
    filteredUsers = filteredUsers.filter(user =>
      user.name.toLowerCase().includes(searchLower) ||
      user.email.toLowerCase().includes(searchLower)
    );
  }

  // Apply pagination
  const page = filters?.page || 1;
  const limit = filters?.limit || 10;
  const startIndex = (page - 1) * limit;
  const paginatedUsers = filteredUsers.slice(startIndex, startIndex + limit);

  return {
    users: paginatedUsers,
    pagination: {
      page,
      limit,
      total: filteredUsers.length,
      totalPages: Math.ceil(filteredUsers.length / limit),
      hasNext: startIndex + limit < filteredUsers.length,
      hasPrev: page > 1
    }
  };
};

// Get admin user by ID
export const getAdminUserById = (id: number | string): AdminUser | undefined => {
  return mockAdminUsers.find(user => user.id === id);
};

// Get recent admin activity
export const getRecentAdminActivity = (limit: number = 5) => {
  return mockAdminActivity.slice(0, limit);
};

// Get system statistics
export const getSystemStats = () => {
  return mockSystemStats;
};

// Check if user has permission
export const userHasPermission = (userId: number | string, permission: PermissionType): boolean => {
  const user = getAdminUserById(userId);
  return user?.permissions.includes(permission) ?? false;
};