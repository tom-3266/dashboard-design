import { StatCard, RevenueDataPoint, FinancialSummary, AnalyticsData, BillingStatCard, BillingDataPoint, BillingSummary, BillingAnalyticsData } from "@/data/models/Financial";
import { ApiResponse } from "@/data/models";
import {
  dashboardStats,
  revenueChartData,
  getFinancialSummary,
  advancedAnalyticsData,
  categoryRevenueData,
  monthlyComparisonData
} from "@/data/mock/financial";
import {
  billingDashboardStats,
  billingChartData,
  getBillingSummary,
  advancedBillingAnalyticsData,
  tariffCategoryBillingData,
  tariffCollectionEfficiencyData,
  getBillingFinancialData
} from "@/data/mock/billingFinancial";

/**
 * Financial Service - Handles all financial and analytics data operations
 * This service layer abstracts data access and can be easily replaced with real API calls
 */

// Get dashboard statistics cards (legacy e-commerce)
export const fetchDashboardStats = async (): Promise<ApiResponse<StatCard[]>> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 100));

    return {
      data: dashboardStats,
      success: true,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    throw new Error(`Failed to fetch dashboard stats: ${error}`);
  }
};

// Get billing dashboard statistics cards (for electricity billing)
export const fetchBillingDashboardStats = async (): Promise<ApiResponse<BillingStatCard[]>> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 100));

    return {
      data: billingDashboardStats,
      success: true,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    throw new Error(`Failed to fetch billing dashboard stats: ${error}`);
  }
};

// Get revenue chart data
export const fetchRevenueData = async (
  startDate?: string,
  endDate?: string
): Promise<ApiResponse<RevenueDataPoint[]>> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 150));

    // In a real implementation, this would filter by date range
    let data = revenueChartData;

    if (startDate || endDate) {
      // Mock date filtering logic
      data = revenueChartData.filter(item => {
        // In real implementation, convert month to actual dates and filter
        return true; // For now, return all data
      });
    }

    return {
      data,
      success: true,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    throw new Error(`Failed to fetch revenue data: ${error}`);
  }
};

// Get financial summary
export const fetchFinancialSummary = async (
  period: "monthly" | "quarterly" | "yearly" = "yearly"
): Promise<ApiResponse<FinancialSummary>> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 75));

    const summary = getFinancialSummary();

    return {
      data: {
        ...summary,
        period
      },
      success: true,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    throw new Error(`Failed to fetch financial summary: ${error}`);
  }
};

// Get advanced analytics data
export const fetchAdvancedAnalytics = async (): Promise<ApiResponse<AnalyticsData>> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 200));

    return {
      data: advancedAnalyticsData,
      success: true,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    throw new Error(`Failed to fetch advanced analytics: ${error}`);
  }
};

// Get category revenue breakdown
export const fetchCategoryRevenue = async (): Promise<ApiResponse<typeof categoryRevenueData>> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 100));

    return {
      data: categoryRevenueData,
      success: true,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    throw new Error(`Failed to fetch category revenue: ${error}`);
  }
};

// Get monthly comparison data
export const fetchMonthlyComparison = async (): Promise<ApiResponse<typeof monthlyComparisonData>> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 120));

    return {
      data: monthlyComparisonData,
      success: true,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    throw new Error(`Failed to fetch monthly comparison: ${error}`);
  }
};

// Calculate metrics for a specific time period
export const calculateMetrics = async (
  startDate: string,
  endDate: string
): Promise<ApiResponse<{
  totalRevenue: number;
  totalExpenses: number;
  netProfit: number;
  profitMargin: number;
  growthRate: number;
}>> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 180));

    // Mock calculation based on the date range
    const summary = getFinancialSummary();

    // In real implementation, this would calculate based on actual date range
    const metrics = {
      totalRevenue: summary.totalRevenue,
      totalExpenses: summary.totalExpenses,
      netProfit: summary.netProfit,
      profitMargin: summary.profitMargin,
      growthRate: 15.3 // Mock growth rate
    };

    return {
      data: metrics,
      success: true,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    throw new Error(`Failed to calculate metrics: ${error}`);
  }
};

// Get financial data for reports
export const fetchFinancialReport = async (
  reportType: "revenue" | "expenses" | "profit" | "full",
  dateRange: { start: string; end: string }
): Promise<ApiResponse<any>> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 250));

    const baseData = {
      revenueData: revenueChartData,
      summary: getFinancialSummary(),
      categoryBreakdown: categoryRevenueData,
      generatedAt: new Date().toISOString(),
      dateRange
    };

    let reportData;
    switch (reportType) {
      case "revenue":
        reportData = {
          revenueData: baseData.revenueData,
          summary: { totalRevenue: baseData.summary.totalRevenue }
        };
        break;
      case "expenses":
        reportData = {
          expenseData: baseData.revenueData.map(d => ({ month: d.month, expenses: d.expenses })),
          summary: { totalExpenses: baseData.summary.totalExpenses }
        };
        break;
      case "profit":
        reportData = {
          profitData: baseData.revenueData.map(d => ({
            month: d.month,
            profit: d.revenue - d.expenses
          })),
          summary: {
            netProfit: baseData.summary.netProfit,
            profitMargin: baseData.summary.profitMargin
          }
        };
        break;
      default:
        reportData = baseData;
    }

    return {
      data: reportData,
      success: true,
      message: `${reportType} report generated successfully`,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    throw new Error(`Failed to generate financial report: ${error}`);
  }
};

// ========== BILLING-SPECIFIC FUNCTIONS (for electricity billing) ==========

// Get billing chart data (replaces revenue data for electricity billing)
export const fetchBillingData = async (
  startDate?: string,
  endDate?: string
): Promise<ApiResponse<BillingDataPoint[]>> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 150));

    // In a real implementation, this would filter by date range
    let data = billingChartData;

    if (startDate || endDate) {
      // Mock date filtering logic
      data = billingChartData.filter(item => {
        // In real implementation, convert month to actual dates and filter
        return true; // For now, return all data
      });
    }

    return {
      data,
      success: true,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    throw new Error(`Failed to fetch billing data: ${error}`);
  }
};

// Get billing summary (replaces financial summary for electricity billing)
export const fetchBillingSummary = async (
  period: "monthly" | "quarterly" | "yearly" = "yearly"
): Promise<ApiResponse<BillingSummary>> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 75));

    const summary = getBillingSummary();

    return {
      data: {
        ...summary,
        period
      },
      success: true,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    throw new Error(`Failed to fetch billing summary: ${error}`);
  }
};

// Get advanced billing analytics data (replaces advanced analytics for electricity billing)
export const fetchAdvancedBillingAnalytics = async (): Promise<ApiResponse<BillingAnalyticsData>> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 200));

    return {
      data: advancedBillingAnalyticsData,
      success: true,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    throw new Error(`Failed to fetch advanced billing analytics: ${error}`);
  }
};

// Get tariff category billing breakdown (replaces category revenue for electricity billing)
export const fetchTariffCategoryBilling = async (): Promise<ApiResponse<typeof tariffCategoryBillingData>> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 100));

    return {
      data: tariffCategoryBillingData,
      success: true,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    throw new Error(`Failed to fetch tariff category billing: ${error}`);
  }
};

// Get collection efficiency by tariff category
export const fetchCollectionEfficiency = async (): Promise<ApiResponse<typeof tariffCollectionEfficiencyData>> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 80));

    return {
      data: tariffCollectionEfficiencyData,
      success: true,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    throw new Error(`Failed to fetch collection efficiency: ${error}`);
  }
};

// Calculate billing metrics for a specific time period
export const calculateBillingMetrics = async (
  startDate: string,
  endDate: string
): Promise<ApiResponse<{
  totalBillAmount: number;
  totalCollectedAmount: number;
  outstandingAmount: number;
  collectionEfficiency: number;
  totalUnitsConsumed: number;
  averageRate: number;
}>> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 180));

    // Mock calculation based on the date range
    const summary = getBillingSummary();

    // In real implementation, this would calculate based on actual date range
    const metrics = {
      totalBillAmount: summary.totalBillAmount,
      totalCollectedAmount: summary.totalCollectedAmount,
      outstandingAmount: summary.outstandingAmount,
      collectionEfficiency: summary.collectionEfficiency,
      totalUnitsConsumed: summary.totalUnitsConsumed,
      averageRate: summary.averageRatePerUnit
    };

    return {
      data: metrics,
      success: true,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    throw new Error(`Failed to calculate billing metrics: ${error}`);
  }
};

// Get billing report data for reports
export const fetchBillingReport = async (
  reportType: "consumption" | "collection" | "tariff" | "full",
  dateRange: { start: string; end: string }
): Promise<ApiResponse<any>> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 250));

    const baseData = getBillingFinancialData();

    let reportData;
    switch (reportType) {
      case "consumption":
        reportData = {
          billingData: baseData.billingData,
          summary: {
            totalUnitsConsumed: baseData.summary.totalUnitsConsumed,
            averageRate: baseData.summary.averageRatePerUnit
          },
          tariffBreakdown: baseData.tariffBreakdown
        };
        break;
      case "collection":
        reportData = {
          collectionData: baseData.billingData.map(d => ({
            month: d.month,
            billed: d.billAmount,
            collected: d.collectedAmount,
            efficiency: (d.collectedAmount / d.billAmount) * 100
          })),
          summary: {
            totalCollected: baseData.summary.totalCollectedAmount,
            collectionEfficiency: baseData.summary.collectionEfficiency
          },
          collectionEfficiency: baseData.collectionEfficiency
        };
        break;
      case "tariff":
        reportData = {
          tariffData: baseData.tariffBreakdown,
          summary: {
            totalBillAmount: baseData.summary.totalBillAmount,
            averageRate: baseData.summary.averageRatePerUnit
          }
        };
        break;
      default:
        reportData = baseData;
    }

    return {
      data: {
        ...reportData,
        generatedAt: new Date().toISOString(),
        dateRange
      },
      success: true,
      message: `${reportType} billing report generated successfully`,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    throw new Error(`Failed to generate billing report: ${error}`);
  }
};