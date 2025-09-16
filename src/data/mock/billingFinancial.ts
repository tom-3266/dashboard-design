import { Zap, IndianRupee, Users, Receipt, TrendingUp, TrendingDown, Activity, Calculator } from "lucide-react";
import { BillingStatCard, BillingDataPoint, ChangeType, BillingSummary, BillingAnalyticsData } from "@/data/models/Financial";

// Year-wise billing data selector
export const getBillingDashboardStats = (year: number = 2025): BillingStatCard[] => {
  const stats2025: BillingStatCard[] = [
    {
      title: "Total Bill Amount",
      value: "₹5,28,450",
      change: "+16.8%",
      changeType: "increase" as ChangeType,
      icon: IndianRupee,
      unit: "₹"
    },
    {
      title: "Amount Collected",
      value: "₹4,52,120",
      change: "+17.3%",
      changeType: "increase" as ChangeType,
      icon: Receipt,
      unit: "₹"
    },
    {
      title: "Active Consumers",
      value: "3,124",
      change: "+9.7%",
      changeType: "increase" as ChangeType,
      icon: Users,
      unit: "consumers"
    },
    {
      title: "Units Consumed",
      value: "1,38,950",
      change: "+10.6%",
      changeType: "increase" as ChangeType,
      icon: Zap,
      unit: "kWh"
    },
    {
      title: "Collection Efficiency",
      value: "85.6%",
      change: "+0.4%",
      changeType: "increase" as ChangeType,
      icon: TrendingUp,
      unit: "%"
    },
    {
      title: "Average Rate",
      value: "₹3.68",
      change: "+7.6%",
      changeType: "increase" as ChangeType,
      icon: Calculator,
      unit: "₹/kWh"
    }
  ];

  const stats2024: BillingStatCard[] = [
    {
      title: "Total Bill Amount",
      value: "₹4,52,318",
      change: "+15.2%",
      changeType: "increase" as ChangeType,
      icon: IndianRupee,
      unit: "₹"
    },
    {
      title: "Amount Collected",
      value: "₹3,85,470",
      change: "+12.8%",
      changeType: "increase" as ChangeType,
      icon: Receipt,
      unit: "₹"
    },
    {
      title: "Active Consumers",
      value: "2,847",
      change: "+8.3%",
      changeType: "increase" as ChangeType,
      icon: Users,
      unit: "consumers"
    },
    {
      title: "Units Consumed",
      value: "1,25,680",
      change: "+22.1%",
      changeType: "increase" as ChangeType,
      icon: Zap,
      unit: "kWh"
    },
    {
      title: "Collection Efficiency",
      value: "85.2%",
      change: "-2.1%",
      changeType: "decrease" as ChangeType,
      icon: TrendingUp,
      unit: "%"
    },
    {
      title: "Average Rate",
      value: "₹3.42",
      change: "+5.8%",
      changeType: "increase" as ChangeType,
      icon: Calculator,
      unit: "₹/kWh"
    }
  ];

  return year === 2025 ? stats2025 : stats2024;
};

// Billing dashboard stats cards (replaces e-commerce dashboardStats)
export const billingDashboardStats: BillingStatCard[] = [
  {
    title: "Total Bill Amount",
    value: "₹4,52,318",
    change: "+15.2%",
    changeType: "increase" as ChangeType,
    icon: IndianRupee,
    unit: "₹"
  },
  {
    title: "Amount Collected",
    value: "₹3,85,470",
    change: "+12.8%",
    changeType: "increase" as ChangeType,
    icon: Receipt,
    unit: "₹"
  },
  {
    title: "Active Consumers",
    value: "2,847",
    change: "+8.3%",
    changeType: "increase" as ChangeType,
    icon: Users,
    unit: "consumers"
  },
  {
    title: "Units Consumed",
    value: "1,25,680",
    change: "+22.1%",
    changeType: "increase" as ChangeType,
    icon: Zap,
    unit: "kWh"
  },
  {
    title: "Collection Efficiency",
    value: "85.2%",
    change: "-2.1%",
    changeType: "decrease" as ChangeType,
    icon: TrendingUp,
    unit: "%"
  },
  {
    title: "Average Rate",
    value: "₹3.42",
    change: "+5.8%",
    changeType: "increase" as ChangeType,
    icon: Calculator,
    unit: "₹/kWh"
  }
];

// Billing chart data (replaces revenueChartData for electricity billing)
export const billingChartData: BillingDataPoint[] = [
  { month: "Jan", billAmount: 380000, collectedAmount: 324000, unitsConsumed: 105000, averageRate: 3.4, activeConsumers: 2800 },
  { month: "Feb", billAmount: 345000, collectedAmount: 293000, unitsConsumed: 98000, averageRate: 3.4, activeConsumers: 2820 },
  { month: "Mar", billAmount: 412000, collectedAmount: 350000, unitsConsumed: 112000, averageRate: 3.4, activeConsumers: 2835 },
  { month: "Apr", billAmount: 395000, collectedAmount: 336000, unitsConsumed: 108000, averageRate: 3.4, activeConsumers: 2840 },
  { month: "May", billAmount: 465000, collectedAmount: 396000, unitsConsumed: 125000, averageRate: 3.4, activeConsumers: 2845 },
  { month: "Jun", billAmount: 495000, collectedAmount: 421000, unitsConsumed: 132000, averageRate: 3.4, activeConsumers: 2847 },
  { month: "Jul", billAmount: 524000, collectedAmount: 446000, unitsConsumed: 141000, averageRate: 3.4, activeConsumers: 2850 },
  { month: "Aug", billAmount: 512000, collectedAmount: 436000, unitsConsumed: 138000, averageRate: 3.4, activeConsumers: 2855 },
  { month: "Sep", billAmount: 468000, collectedAmount: 398000, unitsConsumed: 123000, averageRate: 3.4, activeConsumers: 2860 },
  { month: "Oct", billAmount: 425000, collectedAmount: 362000, unitsConsumed: 115000, averageRate: 3.4, activeConsumers: 2865 },
  { month: "Nov", billAmount: 385000, collectedAmount: 327000, unitsConsumed: 102000, averageRate: 3.4, activeConsumers: 2870 },
  { month: "Dec", billAmount: 398000, collectedAmount: 338000, unitsConsumed: 106000, averageRate: 3.4, activeConsumers: 2875 }
];

// Calculate billing summary from billing data
export const getBillingSummary = (): BillingSummary => {
  const totalBillAmount = billingChartData.reduce((sum, item) => sum + item.billAmount, 0);
  const totalCollectedAmount = billingChartData.reduce((sum, item) => sum + item.collectedAmount, 0);
  const outstandingAmount = totalBillAmount - totalCollectedAmount;
  const collectionEfficiency = (totalCollectedAmount / totalBillAmount) * 100;
  const totalUnitsConsumed = billingChartData.reduce((sum, item) => sum + item.unitsConsumed, 0);
  const averageRatePerUnit = totalBillAmount / totalUnitsConsumed;

  return {
    totalBillAmount,
    totalCollectedAmount,
    outstandingAmount,
    collectionEfficiency: parseFloat(collectionEfficiency.toFixed(2)),
    totalUnitsConsumed,
    averageRatePerUnit: parseFloat(averageRatePerUnit.toFixed(2)),
    period: "yearly",
    startDate: "2024-01-01",
    endDate: "2024-12-31"
  };
};

// Advanced billing analytics data (replaces advancedAnalyticsData)
export const advancedBillingAnalyticsData: BillingAnalyticsData = {
  consumerMetrics: {
    period: "monthly",
    newConnections: 75,
    disconnectionRate: 2.1,
    activeConsumerRate: 97.9
  },
  consumptionMetrics: {
    totalUnitsConsumed: 1256800, // kWh
    averageConsumptionPerConsumer: 438, // kWh per consumer per month
    peakConsumption: 145000, // kWh in peak month
    averageBillAmount: 1575 // ₹ per bill
  },
  operationalIndicators: {
    meterReadingEfficiency: 94.5, // Percentage of readings submitted on time
    billGenerationRate: 98.2, // Percentage of bills generated on time
    paymentProcessingTime: 2.3, // Average days
    systemUptime: 99.7 // Percentage
  }
};

// Get monthly comparison data with year support
export const getMonthlyBillingComparisonData = (year: number = 2025) => {
  const data2025 = [
    {
      month: "Jan",
      currentYear: 425000,
      previousYear: 380000,
      growth: 11.8,
      unitsCurrentYear: 115000,
      unitsPreviousYear: 105000,
      unitsGrowth: 9.5
    },
    {
      month: "Feb",
      currentYear: 398000,
      previousYear: 345000,
      growth: 15.4,
      unitsCurrentYear: 108000,
      unitsPreviousYear: 98000,
      unitsGrowth: 10.2
    },
    {
      month: "Mar",
      currentYear: 485000,
      previousYear: 412000,
      growth: 17.7,
      unitsCurrentYear: 125000,
      unitsPreviousYear: 112000,
      unitsGrowth: 11.6
    },
    {
      month: "Apr",
      currentYear: 458000,
      previousYear: 395000,
      growth: 15.9,
      unitsCurrentYear: 118000,
      unitsPreviousYear: 108000,
      unitsGrowth: 9.3
    },
    {
      month: "May",
      currentYear: 520000,
      previousYear: 448000,
      growth: 16.1,
      unitsCurrentYear: 128000,
      unitsPreviousYear: 115000,
      unitsGrowth: 11.3
    },
    {
      month: "Jun",
      currentYear: 495000,
      previousYear: 425000,
      growth: 16.5,
      unitsCurrentYear: 122000,
      unitsPreviousYear: 110000,
      unitsGrowth: 10.9
    },
    {
      month: "Jul",
      currentYear: 568000,
      previousYear: 485000,
      growth: 17.1,
      unitsCurrentYear: 138000,
      unitsPreviousYear: 125000,
      unitsGrowth: 10.4
    },
    {
      month: "Aug",
      currentYear: 542000,
      previousYear: 465000,
      growth: 16.6,
      unitsCurrentYear: 132000,
      unitsPreviousYear: 120000,
      unitsGrowth: 10.0
    },
    {
      month: "Sep",
      currentYear: 485000,
      previousYear: 418000,
      growth: 16.0,
      unitsCurrentYear: 125000,
      unitsPreviousYear: 115000,
      unitsGrowth: 8.7
    },
    {
      month: "Oct",
      currentYear: 512000,
      previousYear: 445000,
      growth: 15.1,
      unitsCurrentYear: 130000,
      unitsPreviousYear: 118000,
      unitsGrowth: 10.2
    },
    {
      month: "Nov",
      currentYear: 468000,
      previousYear: 398000,
      growth: 17.6,
      unitsCurrentYear: 120000,
      unitsPreviousYear: 108000,
      unitsGrowth: 11.1
    },
    {
      month: "Dec",
      currentYear: 495000,
      previousYear: 425000,
      growth: 16.5,
      unitsCurrentYear: 125000,
      unitsPreviousYear: 112000,
      unitsGrowth: 11.6
    }
  ];

  const data2024 = [
    {
      month: "Jan",
      currentYear: 380000,
      previousYear: 350000,
      growth: 8.6,
      unitsCurrentYear: 105000,
      unitsPreviousYear: 98000,
      unitsGrowth: 7.1
    },
    {
      month: "Feb",
      currentYear: 345000,
      previousYear: 365000,
      growth: -5.5,
      unitsCurrentYear: 98000,
      unitsPreviousYear: 102000,
      unitsGrowth: -3.9
    },
    {
      month: "Mar",
      currentYear: 412000,
      previousYear: 385000,
      growth: 7.0,
      unitsCurrentYear: 112000,
      unitsPreviousYear: 105000,
      unitsGrowth: 6.7
    },
    {
      month: "Apr",
      currentYear: 395000,
      previousYear: 375000,
      growth: 5.3,
      unitsCurrentYear: 108000,
      unitsPreviousYear: 103000,
      unitsGrowth: 4.9
    },
    {
      month: "May",
      currentYear: 448000,
      previousYear: 415000,
      growth: 8.0,
      unitsCurrentYear: 115000,
      unitsPreviousYear: 108000,
      unitsGrowth: 6.5
    },
    {
      month: "Jun",
      currentYear: 425000,
      previousYear: 395000,
      growth: 7.6,
      unitsCurrentYear: 110000,
      unitsPreviousYear: 105000,
      unitsGrowth: 4.8
    },
    {
      month: "Jul",
      currentYear: 485000,
      previousYear: 452000,
      growth: 7.3,
      unitsCurrentYear: 125000,
      unitsPreviousYear: 118000,
      unitsGrowth: 5.9
    },
    {
      month: "Aug",
      currentYear: 465000,
      previousYear: 435000,
      growth: 6.9,
      unitsCurrentYear: 120000,
      unitsPreviousYear: 115000,
      unitsGrowth: 4.3
    },
    {
      month: "Sep",
      currentYear: 418000,
      previousYear: 395000,
      growth: 5.8,
      unitsCurrentYear: 115000,
      unitsPreviousYear: 110000,
      unitsGrowth: 4.5
    },
    {
      month: "Oct",
      currentYear: 445000,
      previousYear: 425000,
      growth: 4.7,
      unitsCurrentYear: 118000,
      unitsPreviousYear: 115000,
      unitsGrowth: 2.6
    },
    {
      month: "Nov",
      currentYear: 398000,
      previousYear: 385000,
      growth: 3.4,
      unitsCurrentYear: 108000,
      unitsPreviousYear: 105000,
      unitsGrowth: 2.9
    },
    {
      month: "Dec",
      currentYear: 425000,
      previousYear: 410000,
      growth: 3.7,
      unitsCurrentYear: 112000,
      unitsPreviousYear: 108000,
      unitsGrowth: 3.7
    }
  ];

  return year === 2025 ? data2025 : data2024;
};

// Monthly comparison data for billing charts (legacy - defaults to 2024)
export const monthlyBillingComparisonData = [
  {
    month: "Jan",
    currentYear: 380000,
    previousYear: 350000,
    growth: 8.6,
    unitsCurrentYear: 105000,
    unitsPreviousYear: 98000,
    unitsGrowth: 7.1
  },
  {
    month: "Feb",
    currentYear: 345000,
    previousYear: 365000,
    growth: -5.5,
    unitsCurrentYear: 98000,
    unitsPreviousYear: 102000,
    unitsGrowth: -3.9
  },
  {
    month: "Mar",
    currentYear: 412000,
    previousYear: 385000,
    growth: 7.0,
    unitsCurrentYear: 112000,
    unitsPreviousYear: 105000,
    unitsGrowth: 6.7
  },
  {
    month: "Apr",
    currentYear: 395000,
    previousYear: 375000,
    growth: 5.3,
    unitsCurrentYear: 108000,
    unitsPreviousYear: 103000,
    unitsGrowth: 4.9
  },
  {
    month: "May",
    currentYear: 465000,
    previousYear: 420000,
    growth: 10.7,
    unitsCurrentYear: 125000,
    unitsPreviousYear: 115000,
    unitsGrowth: 8.7
  },
  {
    month: "Jun",
    currentYear: 495000,
    previousYear: 450000,
    growth: 10.0,
    unitsCurrentYear: 132000,
    unitsPreviousYear: 122000,
    unitsGrowth: 8.2
  }
];

// Tariff category-wise revenue breakdown (replaces categoryRevenueData)
export const tariffCategoryBillingData = [
  {
    category: "Domestic",
    billAmount: 2850000,
    percentage: 63,
    growth: 12.3,
    consumers: 2100,
    averageConsumption: 285 // kWh per consumer
  },
  {
    category: "Commercial",
    billAmount: 1350000,
    percentage: 30,
    growth: 18.7,
    consumers: 450,
    averageConsumption: 750 // kWh per consumer
  },
  {
    category: "Industrial",
    billAmount: 285000,
    percentage: 6,
    growth: 22.1,
    consumers: 25,
    averageConsumption: 2850 // kWh per consumer
  },
  {
    category: "Agricultural",
    billAmount: 45000,
    percentage: 1,
    growth: -3.2,
    consumers: 15,
    averageConsumption: 750 // kWh per consumer
  }
];

// Collection efficiency by tariff category
export const tariffCollectionEfficiencyData = [
  { category: "Domestic", efficiency: 92.5, outstandingAmount: 213750 },
  { category: "Commercial", efficiency: 85.2, outstandingAmount: 199800 },
  { category: "Industrial", efficiency: 95.8, outstandingAmount: 11970 },
  { category: "Agricultural", efficiency: 68.3, outstandingAmount: 14265 }
];

// Peak demand and consumption patterns
export const consumptionPatternsData = [
  { hour: "00:00", demand: 2500, rate: 2.8 },
  { hour: "06:00", demand: 3200, rate: 3.2 },
  { hour: "09:00", demand: 4100, rate: 4.1 },
  { hour: "12:00", demand: 4800, rate: 4.8 },
  { hour: "15:00", demand: 5200, rate: 5.2 },
  { hour: "18:00", demand: 6500, rate: 6.5 },
  { hour: "21:00", demand: 5800, rate: 5.8 }
];

// Get billing financial data with date range filtering
export const getBillingFinancialData = (startDate?: string, endDate?: string) => {
  // For now, return all data since we don't have date-specific filtering
  return {
    stats: billingDashboardStats,
    billingData: billingChartData,
    summary: getBillingSummary(),
    analytics: advancedBillingAnalyticsData,
    tariffBreakdown: tariffCategoryBillingData,
    collectionEfficiency: tariffCollectionEfficiencyData,
    consumptionPatterns: consumptionPatternsData
  };
};