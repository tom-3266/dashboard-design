import { Bill, BillStatus, Payment, MeterReading, ConsumptionData, BillingMetrics } from "@/data/models/Billing";
import { MonthlyBillingData } from "@/data/models/Order";
import { ApiResponse, PaginatedResponse, ListRequest, CreateRequest, UpdateRequest } from "@/data/models";
import { calculateBillFromTariff, getCurrentActiveTariff } from "@/data/mock/tariffs";
import {
  mockBills,
  mockPayments,
  mockMeterReadings,
  monthlyBillingData,
  getBills,
  getBillById,
  getBillsByConsumerNumber,
  getPaymentsByBillId
} from "@/data/mock/bills";
import { monthlyConsumptionData } from "@/data/mock/consumers";

/**
 * Billing Service - Handles all electricity billing-related data operations
 * This service layer abstracts data access and can be easily replaced with real API calls
 */

// Get all bills with optional filtering and pagination
export const fetchBills = async (request?: ListRequest & {
  consumerNumber?: string;
  status?: BillStatus;
  dateFrom?: string;
  dateTo?: string;
}): Promise<PaginatedResponse<Bill>> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 120));

    const result = getBills({
      consumerNumber: request?.consumerNumber,
      status: request?.status,
      dateFrom: request?.dateFrom,
      dateTo: request?.dateTo,
      page: request?.page,
      limit: request?.limit
    });

    return {
      data: result.bills,
      pagination: result.pagination,
      success: true,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    throw new Error(`Failed to fetch bills: ${error}`);
  }
};

// Get a single bill by ID
export const fetchBillById = async (id: string): Promise<ApiResponse<Bill>> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 75));

    const bill = getBillById(id);

    if (!bill) {
      return {
        data: {} as Bill,
        success: false,
        message: `Bill with ID ${id} not found`,
        timestamp: new Date().toISOString()
      };
    }

    return {
      data: bill,
      success: true,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    throw new Error(`Failed to fetch bill: ${error}`);
  }
};

// Get recent bills for a consumer
export const fetchRecentBills = async (
  consumerNumber?: string,
  limit: number = 5
): Promise<ApiResponse<Bill[]>> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 80));

    let bills = mockBills;

    if (consumerNumber) {
      bills = bills.filter(bill => bill.consumerNumber === consumerNumber);
    }

    // Sort by bill date (most recent first)
    bills.sort((a, b) => new Date(b.billDate).getTime() - new Date(a.billDate).getTime());

    return {
      data: bills.slice(0, limit),
      success: true,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    throw new Error(`Failed to fetch recent bills: ${error}`);
  }
};

// Get consumer's monthly consumption data
export const fetchConsumerMonthlyConsumption = async (
  consumerNumber: string
): Promise<ApiResponse<ConsumptionData[]>> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 100));

    // In a real implementation, this would filter by consumerNumber
    const consumptionData = monthlyConsumptionData;

    return {
      data: consumptionData,
      success: true,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    throw new Error(`Failed to fetch consumer consumption data: ${error}`);
  }
};

// Get recent billing activity
export const fetchRecentBillingActivity = async (limit: number = 5): Promise<ApiResponse<any[]>> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 60));

    // Mock recent activity data
    const activity = [
      { type: "bill_generated", description: "Bill generated for CON-001234", timestamp: "2024-01-10T09:00:00Z" },
      { type: "payment_received", description: "Payment received from CON-001237", timestamp: "2024-01-09T14:30:00Z" },
      { type: "meter_reading", description: "Meter reading submitted by CON-001235", timestamp: "2024-01-08T16:45:00Z" },
      { type: "bill_overdue", description: "Bill overdue for CON-001239", timestamp: "2024-01-07T10:00:00Z" },
      { type: "connection_new", description: "New connection created CON-001242", timestamp: "2024-01-06T11:30:00Z" }
    ];

    return {
      data: activity.slice(0, limit),
      success: true,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    throw new Error(`Failed to fetch recent billing activity: ${error}`);
  }
};

// Generate a new bill for a consumer using dynamic tariff calculation
export const generateBill = async (request: CreateRequest<{
  consumerNumber: string;
  meterReadingId: string;
  billingPeriod: { from: string; to: string; month: string };
  tariffCategory?: string;
  unitsConsumed?: number;
}>): Promise<ApiResponse<Bill>> => {
  try {
    // Simulate API delay for bill generation
    await new Promise(resolve => setTimeout(resolve, 300));

    // Generate new bill ID
    const billCount = mockBills.length + 1;
    const newBillId = `BILL-2024-${billCount.toString().padStart(3, '0')}`;
    const billNumber = `B2401${billCount.toString().padStart(5, '0')}`;

    // Get units consumed (from request or default)
    const unitsConsumed = request.data.unitsConsumed || 280;
    const tariffCategory = request.data.tariffCategory || "domestic";

    // Calculate bill using dynamic tariff system
    const billCalculation = calculateBillFromTariff(unitsConsumed, tariffCategory);

    if (!billCalculation) {
      throw new Error("Failed to calculate bill using current tariff rates");
    }

    const {
      energyCharges,
      fixedCharges,
      meterRent,
      electricityDuty,
      serviceTax,
      totalAmount,
      tariffUsed
    } = billCalculation;

    const subTotal = totalAmount;

    // Generate line items based on tariff slabs
    const lineItems: any[] = [];
    let remainingUnits = unitsConsumed;
    let lineItemCounter = 1;

    for (const slab of tariffUsed.slabs) {
      if (remainingUnits <= 0) break;

      const slabUnits = slab.slabTo === 9999
        ? remainingUnits
        : Math.min(remainingUnits, slab.slabTo - slab.slabFrom + 1);

      if (slabUnits > 0) {
        lineItems.push({
          id: `BLI-${billCount}-${lineItemCounter}`,
          billId: newBillId,
          slabFrom: slab.slabFrom,
          slabTo: slab.slabTo === 9999 ? slab.slabFrom + slabUnits - 1 : slab.slabTo,
          unitsConsumed: slabUnits,
          ratePerUnit: slab.ratePerUnit,
          amount: slabUnits * slab.ratePerUnit,
          description: slab.description
        });
        remainingUnits -= slabUnits;
        lineItemCounter++;
      }
    }

    const newBill: Bill = {
      id: newBillId,
      billNumber,
      consumerNumber: request.data.consumerNumber,
      billingPeriod: request.data.billingPeriod,
      meterReadingId: request.data.meterReadingId,
      previousReading: 5630, // Would come from meter reading
      currentReading: 5630 + unitsConsumed,
      unitsConsumed,
      billDate: new Date().toISOString().split('T')[0],
      dueDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 15 days from now
      energyCharges,
      fixedCharges,
      meterRent,
      electricityDuty,
      serviceTax,
      subTotal,
      totalAmount,
      status: "pending" as BillStatus,
      paidAmount: 0,
      balanceAmount: totalAmount,
      latePaymentCharges: 0,
      rebateAmount: 0,
      adjustmentAmount: 0,
      lineItems,
      generatedBy: "system",
      generatedAt: new Date().toISOString()
    };

    // Add to mock data (in real app, this would be handled by the API)
    mockBills.push(newBill);

    return {
      data: newBill,
      success: true,
      message: "Bill generated successfully",
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    throw new Error(`Failed to generate bill: ${error}`);
  }
};

// Process a payment for a bill
export const processPayment = async (request: CreateRequest<{
  billId: string;
  consumerNumber: string;
  amount: number;
  paymentMethod: "cash" | "online" | "cheque" | "card" | "upi";
  transactionId?: string;
  processedBy: "consumer" | "admin";
}>): Promise<ApiResponse<Payment>> => {
  try {
    // Simulate payment processing delay
    await new Promise(resolve => setTimeout(resolve, 250));

    // Generate new payment ID
    const paymentCount = mockPayments.length + 1;
    const newPaymentId = `PAY-2024-${paymentCount.toString().padStart(3, '0')}`;
    const receiptNumber = `REC-2401${paymentCount.toString().padStart(2, '0')}`;

    const newPayment: Payment = {
      id: newPaymentId,
      receiptNumber,
      billId: request.data.billId,
      consumerNumber: request.data.consumerNumber,
      amount: request.data.amount,
      paymentDate: new Date().toISOString().split('T')[0],
      paymentMethod: request.data.paymentMethod,
      transactionId: request.data.transactionId,
      status: "successful",
      processedBy: request.data.processedBy,
      processedAt: new Date().toISOString()
    };

    // Add to mock data and update bill status
    mockPayments.push(newPayment);

    // Update the corresponding bill
    const billIndex = mockBills.findIndex(b => b.id === request.data.billId);
    if (billIndex !== -1) {
      mockBills[billIndex].paidAmount += request.data.amount;
      mockBills[billIndex].balanceAmount = mockBills[billIndex].totalAmount - mockBills[billIndex].paidAmount;
      mockBills[billIndex].status = mockBills[billIndex].balanceAmount <= 0 ? "paid" : "partial_paid";
    }

    return {
      data: newPayment,
      success: true,
      message: "Payment processed successfully",
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    throw new Error(`Failed to process payment: ${error}`);
  }
};

// Submit meter reading
export const submitMeterReading = async (request: CreateRequest<{
  consumerNumber: string;
  currentReading: number;
  meterPhoto?: string;
  notes?: string;
  enteredBy: "consumer" | "admin";
}>): Promise<ApiResponse<MeterReading>> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 150));

    const readingCount = mockMeterReadings.length + 1;
    const newReadingId = `MR-2024-${readingCount.toString().padStart(3, '0')}`;

    // Get previous reading (simplified - would normally query database)
    const previousReading = mockMeterReadings
      .filter(r => r.consumerNumber === request.data.consumerNumber)
      .sort((a, b) => new Date(b.readingDate).getTime() - new Date(a.readingDate).getTime())[0]?.currentReading || 0;

    const newReading: MeterReading = {
      id: newReadingId,
      consumerNumber: request.data.consumerNumber,
      readingDate: new Date().toISOString().split('T')[0],
      currentReading: request.data.currentReading,
      previousReading,
      consumption: request.data.currentReading - previousReading,
      readingType: "actual",
      enteredBy: request.data.enteredBy,
      meterPhoto: request.data.meterPhoto,
      notes: request.data.notes,
      isValidated: request.data.enteredBy === "admin",
      validatedBy: request.data.enteredBy === "admin" ? "system" : undefined,
      validatedAt: request.data.enteredBy === "admin" ? new Date().toISOString() : undefined
    };

    // Add to mock data
    mockMeterReadings.push(newReading);

    return {
      data: newReading,
      success: true,
      message: "Meter reading submitted successfully",
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    throw new Error(`Failed to submit meter reading: ${error}`);
  }
};

// Get bills by status
export const fetchBillsByStatus = async (status: BillStatus): Promise<PaginatedResponse<Bill>> => {
  return fetchBills({ status });
};

// Get bills for a specific consumer
export const fetchConsumerBills = async (
  consumerNumber: string,
  request?: ListRequest
): Promise<PaginatedResponse<Bill>> => {
  return fetchBills({ ...request, consumerNumber });
};

// Get payments for a specific bill
export const fetchBillPayments = async (billId: string): Promise<ApiResponse<Payment[]>> => {
  try {
    await new Promise(resolve => setTimeout(resolve, 50));

    const payments = getPaymentsByBillId(billId);

    return {
      data: payments,
      success: true,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    throw new Error(`Failed to fetch bill payments: ${error}`);
  }
};

// Get monthly billing data for charts
export const fetchMonthlyBillingData = async (): Promise<ApiResponse<MonthlyBillingData[]>> => {
  try {
    await new Promise(resolve => setTimeout(resolve, 100));

    return {
      data: monthlyBillingData,
      success: true,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    throw new Error(`Failed to fetch monthly billing data: ${error}`);
  }
};