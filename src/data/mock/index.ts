// Export all mock data for easy importing throughout the application

// Navigation data
export * from './navigation';

// Customer data
export * from './customers';

// Financial data
export * from './financial';

// Order data
export * from './orders';

// User and admin data
export * from './users';

// Quick access to commonly used mock data
export const mockData = {
  // Navigation
  navigation: {
    adminMenuItems: () => import('./navigation').then(m => m.adminMenuItems),
    customerMenuItems: () => import('./navigation').then(m => m.customerMenuItems),
    superAdminMenuItems: () => import('./navigation').then(m => m.superAdminMenuItems),
  },

  // Customers
  customers: {
    all: () => import('./customers').then(m => m.mockCustomers),
    stats: () => import('./customers').then(m => m.customerStats),
  },

  // Financial
  financial: {
    dashboardStats: () => import('./financial').then(m => m.dashboardStats),
    revenueData: () => import('./financial').then(m => m.revenueChartData),
    analytics: () => import('./financial').then(m => m.advancedAnalyticsData),
  },

  // Orders
  orders: {
    recent: () => import('./orders').then(m => m.mockRecentOrders),
    all: () => import('./orders').then(m => m.mockAllOrders),
    monthlySpending: () => import('./orders').then(m => m.mockMonthlySpending),
    activity: () => import('./orders').then(m => m.mockRecentActivity),
  },

  // Users
  users: {
    admins: () => import('./users').then(m => m.mockAdminUsers),
    systemStats: () => import('./users').then(m => m.mockSystemStats),
    adminActivity: () => import('./users').then(m => m.mockAdminActivity),
  }
};