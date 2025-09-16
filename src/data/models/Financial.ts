// Financial metrics interface
export type ChangeType = "increase" | "decrease" | "stable";

// Stats card data structure
export interface StatCard {
  title: string;
  value: string;
  change: string;
  changeType: ChangeType;
  icon: any; // LucideIcon
}

// Legacy revenue chart data point (for backwards compatibility)
export interface RevenueDataPoint {
  month: string; // "Jan", "Feb", etc.
  revenue: number;
  expenses: number;
}

// Billing dashboard metrics (replaces revenue for electricity billing)
export interface BillingDataPoint {
  month: string; // "Jan", "Feb", etc.
  billAmount: number; // Total amount billed
  collectedAmount: number; // Amount collected
  unitsConsumed: number; // kWh consumed
  averageRate: number; // ₹ per kWh
  activeConsumers: number; // Number of active consumers
}

// Billing stats card data structure
export interface BillingStatCard {
  title: string;
  value: string;
  change: string;
  changeType: ChangeType;
  icon: any; // LucideIcon
  unit?: string; // e.g., "kWh", "₹", "consumers"
}

// Legacy financial summary interface (for backwards compatibility)
export interface FinancialSummary {
  totalRevenue: number;
  totalExpenses: number;
  netProfit: number;
  profitMargin: number;
  period: string; // "monthly", "quarterly", "yearly"
  startDate: string;
  endDate: string;
}

// Billing summary interface (replaces FinancialSummary for electricity billing)
export interface BillingSummary {
  totalBillAmount: number; // Total amount billed
  totalCollectedAmount: number; // Total amount collected
  outstandingAmount: number; // Pending collections
  collectionEfficiency: number; // Percentage of amount collected
  totalUnitsConsumed: number; // kWh
  averageRatePerUnit: number; // ₹ per kWh
  period: string; // "monthly", "quarterly", "yearly"
  startDate: string;
  endDate: string;
}

// System statistics for admin dashboard
export interface SystemStats {
  title: string;
  value: string;
  change: string;
  changeType: ChangeType;
  icon: any; // LucideIcon
}

// Legacy analytics data (for backwards compatibility)
export interface AnalyticsData {
  customerAcquisition: {
    period: string;
    newCustomers: number;
    churnRate: number;
    retentionRate: number;
  };
  salesMetrics: {
    totalSales: number;
    averageOrderValue: number;
    conversionRate: number;
    repeatCustomerRate: number;
  };
  performanceIndicators: {
    websiteTraffic: number;
    bounceRate: number;
    pageViews: number;
    sessionDuration: number;
  };
}

// Billing analytics data (replaces AnalyticsData for electricity billing)
export interface BillingAnalyticsData {
  consumerMetrics: {
    period: string;
    newConnections: number;
    disconnectionRate: number;
    activeConsumerRate: number;
  };
  consumptionMetrics: {
    totalUnitsConsumed: number; // kWh
    averageConsumptionPerConsumer: number; // kWh per consumer
    peakConsumption: number; // kWh
    averageBillAmount: number; // ₹
  };
  operationalIndicators: {
    meterReadingEfficiency: number; // Percentage of readings submitted on time
    billGenerationRate: number; // Percentage of bills generated on time
    paymentProcessingTime: number; // Average days
    systemUptime: number; // Percentage
  };
}

// Database table schemas for reference
export interface FinancialDataTable {
  id: number; // Primary key, auto-increment
  date: Date; // DATE, NOT NULL
  revenue: number; // DECIMAL(15,2), NOT NULL
  expenses: number; // DECIMAL(15,2), NOT NULL
  net_profit: number; // DECIMAL(15,2), GENERATED ALWAYS AS (revenue - expenses)
  category: string; // VARCHAR(100), NOT NULL (e.g., "sales", "services")
  subcategory?: string; // VARCHAR(100), NULL
  description?: string; // TEXT, NULL
  created_at: Date; // TIMESTAMP, DEFAULT CURRENT_TIMESTAMP
  updated_at: Date; // TIMESTAMP, DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
}

export interface DashboardStatsTable {
  id: number; // Primary key, auto-increment
  metric_name: string; // VARCHAR(100), NOT NULL (e.g., "total_revenue", "new_customers")
  metric_value: number; // DECIMAL(15,2), NOT NULL
  metric_change_percent: number; // DECIMAL(5,2), NOT NULL (e.g., 20.1 for +20.1%)
  change_type: ChangeType; // ENUM, NOT NULL
  calculation_date: Date; // DATE, NOT NULL
  period_type: "daily" | "weekly" | "monthly" | "yearly"; // ENUM, NOT NULL
  created_at: Date; // TIMESTAMP, DEFAULT CURRENT_TIMESTAMP
}

export interface SystemMetricsTable {
  id: number; // Primary key, auto-increment
  metric_name: string; // VARCHAR(100), NOT NULL
  metric_value: string; // VARCHAR(255), NOT NULL
  metric_unit?: string; // VARCHAR(50), NULL (e.g., "%", "count", "hours")
  status: "healthy" | "warning" | "critical"; // ENUM, NOT NULL
  recorded_at: Date; // TIMESTAMP, NOT NULL
  created_at: Date; // TIMESTAMP, DEFAULT CURRENT_TIMESTAMP
}

// Report generation interfaces
export interface ReportConfig {
  id: string;
  name: string;
  type: "financial" | "sales" | "customer" | "system";
  dateRange: {
    start: string;
    end: string;
  };
  filters?: Record<string, any>;
  format: "pdf" | "excel" | "csv";
}

export interface ReportData {
  reportId: string;
  generatedAt: string;
  data: any[];
  summary: Record<string, number>;
  metadata: {
    totalRecords: number;
    filters: Record<string, any>;
    columns: string[];
  };
}