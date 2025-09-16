import { Bill, Payment, MeterReading, BillLineItem, MonthlyBillingData } from "@/data/models/Order";

// Mock bill data for electricity billing system - 2024 & 2025 data
export const mockBills: Bill[] = [
  // 2025 Bills - Multiple Consumers
  {
    id: "BILL-2025-001",
    billNumber: "B250100001",
    consumerNumber: "CON-001234",
    billingPeriod: {
      from: "2024-12-01",
      to: "2024-12-31",
      month: "December 2024"
    },
    meterReadingId: "MR-2025-001",
    previousReading: 13580,
    currentReading: 13830,
    unitsConsumed: 250,
    billDate: "2025-01-05",
    dueDate: "2025-01-20",
    energyCharges: 862.50,
    fixedCharges: 160.00,
    demandCharges: 0,
    meterRent: 55.00,
    electricityDuty: 47.44,
    serviceTax: 55.54,
    subTotal: 1180.48,
    totalAmount: 1180.00,
    status: "paid",
    paidAmount: 1180.00,
    balanceAmount: 0.00,
    latePaymentCharges: 0.00,
    rebateAmount: 0.00,
    adjustmentAmount: 0.00,
    lineItems: [
      {
        id: "BLI-2025-001-1",
        billId: "BILL-2025-001",
        slabFrom: 0,
        slabTo: 100,
        unitsConsumed: 100,
        ratePerUnit: 3.20,
        amount: 320.00,
        description: "0-100 units @ ₹3.20/unit"
      },
      {
        id: "BLI-2025-001-2",
        billId: "BILL-2025-001",
        slabFrom: 101,
        slabTo: 250,
        unitsConsumed: 150,
        ratePerUnit: 3.75,
        amount: 562.50,
        description: "101-250 units @ ₹3.75/unit"
      }
    ],
    generatedBy: "system",
    generatedAt: "2025-01-05T08:00:00Z"
  },
  {
    id: "BILL-2025-002",
    billNumber: "B250100002",
    consumerNumber: "CON-001235",
    billingPeriod: {
      from: "2024-12-01",
      to: "2024-12-31",
      month: "December 2024"
    },
    meterReadingId: "MR-2025-002",
    previousReading: 8950,
    currentReading: 9280,
    unitsConsumed: 330,
    billDate: "2025-01-05",
    dueDate: "2025-01-20",
    energyCharges: 1139.00,
    fixedCharges: 160.00,
    demandCharges: 0,
    meterRent: 55.00,
    electricityDuty: 62.65,
    serviceTax: 73.27,
    subTotal: 1489.92,
    totalAmount: 1490.00,
    status: "paid",
    paidAmount: 1490.00,
    balanceAmount: 0.00,
    latePaymentCharges: 0.00,
    rebateAmount: 18.00,
    adjustmentAmount: 0.00,
    lineItems: [
      {
        id: "BLI-2025-002-1",
        billId: "BILL-2025-002",
        slabFrom: 0,
        slabTo: 100,
        unitsConsumed: 100,
        ratePerUnit: 3.20,
        amount: 320.00,
        description: "0-100 units @ ₹3.20/unit"
      },
      {
        id: "BLI-2025-002-2",
        billId: "BILL-2025-002",
        slabFrom: 101,
        slabTo: 200,
        unitsConsumed: 100,
        ratePerUnit: 3.75,
        amount: 375.00,
        description: "101-200 units @ ₹3.75/unit"
      },
      {
        id: "BLI-2025-002-3",
        billId: "BILL-2025-002",
        slabFrom: 201,
        slabTo: 330,
        unitsConsumed: 130,
        ratePerUnit: 4.25,
        amount: 552.50,
        description: "201-330 units @ ₹4.25/unit"
      }
    ],
    generatedBy: "system",
    generatedAt: "2025-01-05T08:15:00Z"
  },
  {
    id: "BILL-2025-003",
    billNumber: "B250100003",
    consumerNumber: "CON-001236",
    billingPeriod: {
      from: "2024-12-01",
      to: "2024-12-31",
      month: "December 2024"
    },
    meterReadingId: "MR-2025-003",
    previousReading: 15200,
    currentReading: 15580,
    unitsConsumed: 380,
    billDate: "2025-01-05",
    dueDate: "2025-01-20",
    energyCharges: 1274.00,
    fixedCharges: 160.00,
    demandCharges: 0,
    meterRent: 55.00,
    electricityDuty: 70.07,
    serviceTax: 81.95,
    subTotal: 1641.02,
    totalAmount: 1641.00,
    status: "pending",
    paidAmount: 0.00,
    balanceAmount: 1641.00,
    latePaymentCharges: 0.00,
    rebateAmount: 0.00,
    adjustmentAmount: 0.00,
    lineItems: [
      {
        id: "BLI-2025-003-1",
        billId: "BILL-2025-003",
        slabFrom: 0,
        slabTo: 100,
        unitsConsumed: 100,
        ratePerUnit: 3.20,
        amount: 320.00,
        description: "0-100 units @ ₹3.20/unit"
      },
      {
        id: "BLI-2025-003-2",
        billId: "BILL-2025-003",
        slabFrom: 101,
        slabTo: 200,
        unitsConsumed: 100,
        ratePerUnit: 3.75,
        amount: 375.00,
        description: "101-200 units @ ₹3.75/unit"
      },
      {
        id: "BLI-2025-003-3",
        billId: "BILL-2025-003",
        slabFrom: 201,
        slabTo: 300,
        unitsConsumed: 100,
        ratePerUnit: 4.25,
        amount: 425.00,
        description: "201-300 units @ ₹4.25/unit"
      },
      {
        id: "BLI-2025-003-4",
        billId: "BILL-2025-003",
        slabFrom: 301,
        slabTo: 380,
        unitsConsumed: 80,
        ratePerUnit: 4.80,
        amount: 384.00,
        description: "301-380 units @ ₹4.80/unit"
      }
    ],
    generatedBy: "system",
    generatedAt: "2025-01-05T08:30:00Z"
  },
  // 2024 Bills (Original data)
  {
    id: "BILL-2024-001",
    billNumber: "B240100001",
    consumerNumber: "CON-001234",
    billingPeriod: {
      from: "2023-12-01",
      to: "2023-12-31",
      month: "December 2023"
    },
    meterReadingId: "MR-2024-001",
    previousReading: 12450,
    currentReading: 12750,
    unitsConsumed: 300, // kWh
    billDate: "2024-01-05",
    dueDate: "2024-01-20",
    energyCharges: 975.00, // 300 units * avg ₹3.25/unit
    fixedCharges: 150.00,
    demandCharges: 0,
    meterRent: 50.00,
    electricityDuty: 48.75,
    serviceTax: 61.16,
    subTotal: 1284.91,
    totalAmount: 1350.00,
    status: "paid",
    paidAmount: 1350.00,
    balanceAmount: 0.00,
    latePaymentCharges: 0.00,
    rebateAmount: 15.00, // Early payment discount
    adjustmentAmount: 0.00,
    lineItems: [
      {
        id: "BLI-001",
        billId: "BILL-2024-001",
        slabFrom: 0,
        slabTo: 100,
        unitsConsumed: 100,
        ratePerUnit: 3.00,
        amount: 300.00,
        description: "0-100 units @ ₹3.00/unit"
      },
      {
        id: "BLI-002",
        billId: "BILL-2024-001",
        slabFrom: 101,
        slabTo: 300,
        unitsConsumed: 200,
        ratePerUnit: 3.50,
        amount: 700.00,
        description: "101-300 units @ ₹3.50/unit"
      }
    ],
    generatedBy: "system",
    generatedAt: "2024-01-05T09:00:00Z",
    notes: "Regular monthly bill"
  },
  {
    id: "BILL-2024-002",
    billNumber: "B240100002",
    consumerNumber: "CON-001235",
    billingPeriod: {
      from: "2023-12-01",
      to: "2023-12-31",
      month: "December 2023"
    },
    meterReadingId: "MR-2024-002",
    previousReading: 8920,
    currentReading: 9170,
    unitsConsumed: 250, // kWh
    billDate: "2024-01-06",
    dueDate: "2024-01-21",
    energyCharges: 812.50,
    fixedCharges: 150.00,
    demandCharges: 0,
    meterRent: 50.00,
    electricityDuty: 40.63,
    serviceTax: 53.13,
    subTotal: 1106.26,
    totalAmount: 1250.00,
    status: "overdue",
    paidAmount: 0.00,
    balanceAmount: 1250.00,
    latePaymentCharges: 62.50, // 5% late fee
    rebateAmount: 0.00,
    adjustmentAmount: 0.00,
    lineItems: [
      {
        id: "BLI-003",
        billId: "BILL-2024-002",
        slabFrom: 0,
        slabTo: 100,
        unitsConsumed: 100,
        ratePerUnit: 3.00,
        amount: 300.00,
        description: "0-100 units @ ₹3.00/unit"
      },
      {
        id: "BLI-004",
        billId: "BILL-2024-002",
        slabFrom: 101,
        slabTo: 250,
        unitsConsumed: 150,
        ratePerUnit: 3.50,
        amount: 525.00,
        description: "101-250 units @ ₹3.50/unit"
      }
    ],
    generatedBy: "system",
    generatedAt: "2024-01-06T09:00:00Z"
  },
  {
    id: "BILL-2024-003",
    billNumber: "B240100003",
    consumerNumber: "CON-001237",
    billingPeriod: {
      from: "2023-12-01",
      to: "2023-12-31",
      month: "December 2023"
    },
    meterReadingId: "MR-2024-003",
    previousReading: 5630,
    currentReading: 5910,
    unitsConsumed: 280, // kWh
    billDate: "2024-01-07",
    dueDate: "2024-01-22",
    energyCharges: 905.00,
    fixedCharges: 150.00,
    demandCharges: 0,
    meterRent: 50.00,
    electricityDuty: 45.25,
    serviceTax: 57.52,
    subTotal: 1207.77,
    totalAmount: 1200.00,
    status: "paid",
    paidAmount: 1200.00,
    balanceAmount: 0.00,
    latePaymentCharges: 0.00,
    rebateAmount: 12.00,
    adjustmentAmount: 0.00,
    lineItems: [
      {
        id: "BLI-005",
        billId: "BILL-2024-003",
        slabFrom: 0,
        slabTo: 100,
        unitsConsumed: 100,
        ratePerUnit: 3.00,
        amount: 300.00,
        description: "0-100 units @ ₹3.00/unit"
      },
      {
        id: "BLI-006",
        billId: "BILL-2024-003",
        slabFrom: 101,
        slabTo: 280,
        unitsConsumed: 180,
        ratePerUnit: 3.50,
        amount: 630.00,
        description: "101-280 units @ ₹3.50/unit"
      }
    ],
    generatedBy: "system",
    generatedAt: "2024-01-07T09:00:00Z"
  }
];

// Mock payment data
export const mockPayments: Payment[] = [
  {
    id: "PAY-2024-001",
    receiptNumber: "REC-240001",
    billId: "BILL-2024-001",
    consumerNumber: "CON-001234",
    amount: 1350.00,
    paymentDate: "2024-01-12",
    paymentMethod: "online",
    transactionId: "TXN1234567890",
    status: "successful",
    processedBy: "consumer",
    processedAt: "2024-01-12T14:30:00Z",
    notes: "UPI payment via PhonePe"
  },
  {
    id: "PAY-2024-002",
    receiptNumber: "REC-240002",
    billId: "BILL-2024-003",
    consumerNumber: "CON-001237",
    amount: 1200.00,
    paymentDate: "2024-01-14",
    paymentMethod: "cash",
    status: "successful",
    processedBy: "admin",
    processedAt: "2024-01-14T10:15:00Z",
    notes: "Cash payment at office counter"
  }
];

// Mock meter readings
export const mockMeterReadings: MeterReading[] = [
  {
    id: "MR-2024-001",
    consumerNumber: "CON-001234",
    readingDate: "2023-12-31",
    currentReading: 12750,
    previousReading: 12450,
    consumption: 300,
    readingType: "actual",
    enteredBy: "consumer",
    meterPhoto: "/uploads/meter-photos/con-001234-dec-2023.jpg",
    notes: "Clear reading, no issues",
    isValidated: true,
    validatedBy: "admin-001",
    validatedAt: "2024-01-02T10:00:00Z"
  },
  {
    id: "MR-2024-002",
    consumerNumber: "CON-001235",
    readingDate: "2023-12-31",
    currentReading: 9170,
    previousReading: 8920,
    consumption: 250,
    readingType: "actual",
    enteredBy: "consumer",
    isValidated: true,
    validatedBy: "admin-002",
    validatedAt: "2024-01-02T11:00:00Z"
  },
  {
    id: "MR-2024-003",
    consumerNumber: "CON-001237",
    readingDate: "2023-12-31",
    currentReading: 5910,
    previousReading: 5630,
    consumption: 280,
    readingType: "actual",
    enteredBy: "admin",
    notes: "Reading taken by field staff",
    isValidated: true,
    validatedBy: "admin-003",
    validatedAt: "2024-01-01T15:30:00Z"
  }
];

// Monthly billing data for charts
export const monthlyBillingData: MonthlyBillingData[] = [
  { month: "Jan", consumption: 10500, amount: 35700, bills: 8, avgRate: 3.4 },
  { month: "Feb", consumption: 9800, amount: 33320, bills: 8, avgRate: 3.4 },
  { month: "Mar", consumption: 11200, amount: 38080, bills: 8, avgRate: 3.4 },
  { month: "Apr", consumption: 10800, amount: 36720, bills: 8, avgRate: 3.4 },
  { month: "May", consumption: 12500, amount: 42500, bills: 8, avgRate: 3.4 },
  { month: "Jun", consumption: 13200, amount: 44880, bills: 8, avgRate: 3.4 }
];

// Get bills with pagination and filtering
export const getBills = (filters?: {
  consumerNumber?: string;
  status?: "pending" | "paid" | "overdue" | "cancelled" | "partial_paid";
  dateFrom?: string;
  dateTo?: string;
  page?: number;
  limit?: number;
}) => {
  let filteredBills = [...mockBills];

  // Apply consumer number filter
  if (filters?.consumerNumber) {
    filteredBills = filteredBills.filter(bill =>
      bill.consumerNumber === filters.consumerNumber
    );
  }

  // Apply status filter
  if (filters?.status) {
    filteredBills = filteredBills.filter(bill =>
      bill.status === filters.status
    );
  }

  // Apply date range filter
  if (filters?.dateFrom) {
    filteredBills = filteredBills.filter(bill =>
      bill.billDate >= filters.dateFrom!
    );
  }
  if (filters?.dateTo) {
    filteredBills = filteredBills.filter(bill =>
      bill.billDate <= filters.dateTo!
    );
  }

  // Apply pagination
  const page = filters?.page || 1;
  const limit = filters?.limit || 10;
  const startIndex = (page - 1) * limit;
  const paginatedBills = filteredBills.slice(startIndex, startIndex + limit);

  return {
    bills: paginatedBills,
    pagination: {
      page,
      limit,
      total: filteredBills.length,
      totalPages: Math.ceil(filteredBills.length / limit),
      hasNext: startIndex + limit < filteredBills.length,
      hasPrev: page > 1
    }
  };
};

// Get bill by ID
export const getBillById = (id: string): Bill | undefined => {
  return mockBills.find(bill => bill.id === id);
};

// Get bills for a specific consumer
export const getBillsByConsumerNumber = (consumerNumber: string): Bill[] => {
  return mockBills.filter(bill => bill.consumerNumber === consumerNumber);
};

// Get payments for a specific bill
export const getPaymentsByBillId = (billId: string): Payment[] => {
  return mockPayments.filter(payment => payment.billId === billId);
};