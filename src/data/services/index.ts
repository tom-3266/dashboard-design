// Export all service functions for easy importing throughout the application

// Legacy customer services (for backwards compatibility)
export * from './customerService';

// New consumer services (for electricity billing)
export * from './consumerService';

// Financial services
export * from './financialService';

// Legacy order services (for backwards compatibility)
export * from './orderService';

// New billing services (for electricity billing)
export * from './billingService';

// User services
export * from './userService';

// Navigation services
export * from './navigationService';

// Service registry for easy access to all services
export const services = {
  // Legacy customer services (for backwards compatibility)
  customer: {
    fetchCustomers: () => import('./customerService').then(m => m.fetchCustomers),
    fetchCustomerById: () => import('./customerService').then(m => m.fetchCustomerById),
    fetchCustomerStats: () => import('./customerService').then(m => m.fetchCustomerStats),
    createCustomer: () => import('./customerService').then(m => m.createCustomer),
    updateCustomer: () => import('./customerService').then(m => m.updateCustomer),
    deleteCustomer: () => import('./customerService').then(m => m.deleteCustomer),
  },

  // New consumer services (for electricity billing)
  consumer: {
    fetchConsumers: () => import('./consumerService').then(m => m.fetchConsumers),
    fetchConsumerById: () => import('./consumerService').then(m => m.fetchConsumerById),
    fetchConsumerByNumber: () => import('./consumerService').then(m => m.fetchConsumerByNumber),
    fetchBillingStats: () => import('./consumerService').then(m => m.fetchBillingStats),
    createConsumer: () => import('./consumerService').then(m => m.createConsumer),
    updateConsumer: () => import('./consumerService').then(m => m.updateConsumer),
    disconnectConsumer: () => import('./consumerService').then(m => m.disconnectConsumer),
  },

  financial: {
    fetchDashboardStats: () => import('./financialService').then(m => m.fetchDashboardStats),
    fetchRevenueData: () => import('./financialService').then(m => m.fetchRevenueData),
    fetchFinancialSummary: () => import('./financialService').then(m => m.fetchFinancialSummary),
    fetchAdvancedAnalytics: () => import('./financialService').then(m => m.fetchAdvancedAnalytics),
  },

  // Legacy order services (for backwards compatibility)
  order: {
    fetchOrders: () => import('./orderService').then(m => m.fetchOrders),
    fetchOrderById: () => import('./orderService').then(m => m.fetchOrderById),
    fetchRecentOrders: () => import('./orderService').then(m => m.fetchRecentOrders),
    fetchCustomerMonthlySpending: () => import('./orderService').then(m => m.fetchCustomerMonthlySpending),
    fetchRecentActivity: () => import('./orderService').then(m => m.fetchRecentActivity),
    createOrder: () => import('./orderService').then(m => m.createOrder),
    updateOrder: () => import('./orderService').then(m => m.updateOrder),
  },

  // New billing services (for electricity billing)
  billing: {
    fetchBills: () => import('./billingService').then(m => m.fetchBills),
    fetchBillById: () => import('./billingService').then(m => m.fetchBillById),
    fetchRecentBills: () => import('./billingService').then(m => m.fetchRecentBills),
    fetchConsumerMonthlyConsumption: () => import('./billingService').then(m => m.fetchConsumerMonthlyConsumption),
    fetchRecentBillingActivity: () => import('./billingService').then(m => m.fetchRecentBillingActivity),
    generateBill: () => import('./billingService').then(m => m.generateBill),
    processPayment: () => import('./billingService').then(m => m.processPayment),
    submitMeterReading: () => import('./billingService').then(m => m.submitMeterReading),
  },

  user: {
    fetchAdminUsers: () => import('./userService').then(m => m.fetchAdminUsers),
    fetchAdminUserById: () => import('./userService').then(m => m.fetchAdminUserById),
    fetchUserStats: () => import('./userService').then(m => m.fetchUserStats),
    fetchSystemStats: () => import('./userService').then(m => m.fetchSystemStats),
    fetchAdminActivity: () => import('./userService').then(m => m.fetchAdminActivity),
    createAdminUser: () => import('./userService').then(m => m.createAdminUser),
    updateAdminUser: () => import('./userService').then(m => m.updateAdminUser),
    deleteAdminUser: () => import('./userService').then(m => m.deleteAdminUser),
  },

  navigation: {
    fetchMenuItems: () => import('./navigationService').then(m => m.fetchMenuItems),
    fetchNavigationConfig: () => import('./navigationService').then(m => m.fetchNavigationConfig),
    fetchDefaultPage: () => import('./navigationService').then(m => m.fetchDefaultPage),
    checkPageAccess: () => import('./navigationService').then(m => m.checkPageAccess),
  }
};

// Helper function to handle service errors consistently
export const handleServiceError = (error: any, defaultMessage: string = 'An error occurred') => {
  console.error('Service Error:', error);

  if (error instanceof Error) {
    return {
      success: false,
      message: error.message,
      timestamp: new Date().toISOString()
    };
  }

  return {
    success: false,
    message: defaultMessage,
    timestamp: new Date().toISOString()
  };
};

// Service configuration
export const serviceConfig = {
  // Base URL for API calls (when replacing mock data with real APIs)
  baseUrl: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api',

  // Default timeout for API calls
  timeout: 10000,

  // Default pagination limits
  defaultPageSize: 10,
  maxPageSize: 100,

  // Mock API delays (set to 0 in production)
  mockDelay: {
    read: 100,
    write: 200,
    delete: 150
  }
};