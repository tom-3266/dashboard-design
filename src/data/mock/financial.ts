import { TrendingUp, TrendingDown, Users, ShoppingCart, IndianRupee, CreditCard } from "lucide-react";
import { StatCard, RevenueDataPoint, ChangeType } from "@/data/models/Financial";

// Dashboard stats cards data (from StatsCards.tsx)
export const dashboardStats: StatCard[] = [
  {
    title: "Total Revenue",
    value: "₹37,54,347",
    change: "+20.1%",
    changeType: "increase" as ChangeType,
    icon: IndianRupee,
  },
  {
    title: "Total Expenses",
    value: "₹10,36,448",
    change: "+8.2%",
    changeType: "increase" as ChangeType,
    icon: CreditCard,
  },
  {
    title: "New Customers",
    value: "2,350",
    change: "+180.1%",
    changeType: "increase" as ChangeType,
    icon: Users,
  },
  {
    title: "Total Orders",
    value: "12,234",
    change: "+19%",
    changeType: "increase" as ChangeType,
    icon: ShoppingCart,
  },
];

// Revenue chart data (from RevenueChart.tsx)
export const revenueChartData: RevenueDataPoint[] = [
  { month: "Jan", revenue: 2400, expenses: 1400 },
  { month: "Feb", revenue: 1398, expenses: 2210 },
  { month: "Mar", revenue: 9800, expenses: 2290 },
  { month: "Apr", revenue: 3908, expenses: 2000 },
  { month: "May", revenue: 4800, expenses: 2181 },
  { month: "Jun", revenue: 3800, expenses: 2500 },
  { month: "Jul", revenue: 4300, expenses: 2100 },
  { month: "Aug", revenue: 5200, expenses: 2300 },
  { month: "Sep", revenue: 4900, expenses: 2400 },
  { month: "Oct", revenue: 6800, expenses: 2600 },
  { month: "Nov", revenue: 7200, expenses: 2800 },
  { month: "Dec", revenue: 8100, expenses: 2900 },
];

// Calculate financial summary from revenue data
export const getFinancialSummary = () => {
  const totalRevenue = revenueChartData.reduce((sum, item) => sum + item.revenue, 0);
  const totalExpenses = revenueChartData.reduce((sum, item) => sum + item.expenses, 0);
  const netProfit = totalRevenue - totalExpenses;
  const profitMargin = (netProfit / totalRevenue) * 100;

  return {
    totalRevenue,
    totalExpenses,
    netProfit,
    profitMargin: parseFloat(profitMargin.toFixed(2)),
    period: "yearly",
    startDate: "2024-01-01",
    endDate: "2024-12-31"
  };
};

// Advanced analytics data (from AdvancedAnalytics.tsx)
export const advancedAnalyticsData = {
  customerAcquisition: {
    period: "monthly",
    newCustomers: 2350,
    churnRate: 5.2,
    retentionRate: 94.8
  },
  salesMetrics: {
    totalSales: 45231.89,
    averageOrderValue: 186.50,
    conversionRate: 3.2,
    repeatCustomerRate: 68.5
  },
  performanceIndicators: {
    websiteTraffic: 125000,
    bounceRate: 32.5,
    pageViews: 450000,
    sessionDuration: 245 // seconds
  }
};

// Monthly comparison data for charts
export const monthlyComparisonData = [
  {
    month: "Jan",
    currentYear: 2400,
    previousYear: 2000,
    growth: 20
  },
  {
    month: "Feb",
    currentYear: 1398,
    previousYear: 1800,
    growth: -22.3
  },
  {
    month: "Mar",
    currentYear: 9800,
    previousYear: 7500,
    growth: 30.7
  },
  {
    month: "Apr",
    currentYear: 3908,
    previousYear: 3200,
    growth: 22.1
  },
  {
    month: "May",
    currentYear: 4800,
    previousYear: 4000,
    growth: 20
  },
  {
    month: "Jun",
    currentYear: 3800,
    previousYear: 4200,
    growth: -9.5
  },
];

// Category-wise revenue breakdown
export const categoryRevenueData = [
  {
    category: "Electronics",
    revenue: 18500,
    percentage: 41,
    growth: 15.2
  },
  {
    category: "Clothing",
    revenue: 12300,
    percentage: 27,
    growth: 8.7
  },
  {
    category: "Home & Garden",
    revenue: 8900,
    percentage: 20,
    growth: 22.1
  },
  {
    category: "Books",
    revenue: 3200,
    percentage: 7,
    growth: -5.3
  },
  {
    category: "Other",
    revenue: 2331,
    percentage: 5,
    growth: 12.8
  }
];

// Get financial data with date range filtering
export const getFinancialData = (startDate?: string, endDate?: string) => {
  // For now, return all data since we don't have date-specific filtering
  return {
    stats: dashboardStats,
    revenueData: revenueChartData,
    summary: getFinancialSummary(),
    analytics: advancedAnalyticsData,
    categoryBreakdown: categoryRevenueData
  };
};