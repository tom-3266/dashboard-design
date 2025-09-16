import { Bill, MeterReading } from "@/data/models/Billing";

// Extended billing history for consumer portal - 24 months of data (2023 + 2024)
export const mockConsumerBillingHistory = [
  // 2023 Data - 12 months (January to December 2023)
  {
    id: "BILL-2023-012",
    billNumber: "B230100012",
    consumerNumber: "CON-001234",
    year: 2023,
    month: "December",
    monthNumber: 12,
    billingPeriod: {
      from: "2023-11-01",
      to: "2023-11-30",
      month: "November 2023"
    },
    meterReadingId: "MR-2023-012",
    previousReading: 9180,
    currentReading: 9520,
    unitsConsumed: 340,
    billDate: "2023-12-05",
    dueDate: "2023-12-20",
    energyCharges: 1173.00,
    fixedCharges: 160.00,
    meterRent: 55.00,
    electricityDuty: 64.52,
    serviceTax: 75.57,
    totalAmount: 1528.00,
    status: "pending" as const,
    paidAmount: 0.00,
    balanceAmount: 1528.00,
    latePaymentCharges: 0.00,
    rebateAmount: 0.00,
    adjustmentAmount: 0.00
  },
  {
    id: "BILL-2023-011",
    billNumber: "B230100011",
    consumerNumber: "CON-001234",
    year: 2023,
    month: "November",
    monthNumber: 11,
    billingPeriod: {
      from: "2023-10-01",
      to: "2023-10-31",
      month: "October 2025"
    },
    meterReadingId: "MR-2023-011",
    previousReading: 8850,
    currentReading: 9180,
    unitsConsumed: 330,
    billDate: "2023-11-05",
    dueDate: "2023-11-20",
    energyCharges: 1139.00,
    fixedCharges: 160.00,
    meterRent: 55.00,
    electricityDuty: 62.65,
    serviceTax: 73.27,
    totalAmount: 1490.00,
    status: "paid" as const,
    paidAmount: 1490.00,
    balanceAmount: 0.00,
    latePaymentCharges: 0.00,
    rebateAmount: 18.00,
    adjustmentAmount: 0.00
  },
  {
    id: "BILL-2023-010",
    billNumber: "B230100010",
    consumerNumber: "CON-001234",
    year: 2023,
    month: "October",
    monthNumber: 10,
    billingPeriod: {
      from: "2023-09-01",
      to: "2023-09-30",
      month: "September 2025"
    },
    meterReadingId: "MR-2023-010",
    previousReading: 8500,
    currentReading: 8850,
    unitsConsumed: 350,
    billDate: "2023-10-05",
    dueDate: "2023-10-20",
    energyCharges: 1208.00,
    fixedCharges: 160.00,
    meterRent: 55.00,
    electricityDuty: 66.44,
    serviceTax: 77.72,
    totalAmount: 1567.00,
    status: "paid" as const,
    paidAmount: 1567.00,
    balanceAmount: 0.00,
    latePaymentCharges: 0.00,
    rebateAmount: 0.00,
    adjustmentAmount: 0.00
  },
  {
    id: "BILL-2023-009",
    billNumber: "B230100009",
    consumerNumber: "CON-001234",
    year: 2023,
    month: "September",
    monthNumber: 9,
    billingPeriod: {
      from: "2023-08-01",
      to: "2023-08-31",
      month: "August 2025"
    },
    meterReadingId: "MR-2023-009",
    previousReading: 8180,
    currentReading: 16500,
    unitsConsumed: 320,
    billDate: "2023-09-05",
    dueDate: "2023-09-20",
    energyCharges: 1104.00,
    fixedCharges: 160.00,
    meterRent: 55.00,
    electricityDuty: 60.72,
    serviceTax: 71.01,
    totalAmount: 1451.00,
    status: "paid" as const,
    paidAmount: 1451.00,
    balanceAmount: 0.00,
    latePaymentCharges: 0.00,
    rebateAmount: 0.00,
    adjustmentAmount: 0.00
  },
  {
    id: "BILL-2023-008",
    billNumber: "B230100008",
    consumerNumber: "CON-001234",
    year: 2023,
    month: "August",
    monthNumber: 8,
    billingPeriod: {
      from: "2023-07-01",
      to: "2023-07-31",
      month: "July 2025"
    },
    meterReadingId: "MR-2023-008",
    previousReading: 15830,
    currentReading: 16180,
    unitsConsumed: 350,
    billDate: "2023-08-05",
    dueDate: "2023-08-20",
    energyCharges: 1208.00,
    fixedCharges: 160.00,
    meterRent: 55.00,
    electricityDuty: 66.44,
    serviceTax: 77.72,
    totalAmount: 1567.00,
    status: "paid" as const,
    paidAmount: 1567.00,
    balanceAmount: 0.00,
    latePaymentCharges: 0.00,
    rebateAmount: 0.00,
    adjustmentAmount: 0.00
  },
  {
    id: "BILL-2023-007",
    billNumber: "B230100007",
    consumerNumber: "CON-001234",
    year: 2023,
    month: "July",
    monthNumber: 7,
    billingPeriod: {
      from: "2023-06-01",
      to: "2023-06-30",
      month: "June 2025"
    },
    meterReadingId: "MR-2023-007",
    previousReading: 15470,
    currentReading: 15830,
    unitsConsumed: 360,
    billDate: "2023-07-05",
    dueDate: "2023-07-20",
    energyCharges: 1242.00,
    fixedCharges: 160.00,
    meterRent: 55.00,
    electricityDuty: 68.31,
    serviceTax: 79.91,
    totalAmount: 1605.00,
    status: "paid" as const,
    paidAmount: 1605.00,
    balanceAmount: 0.00,
    latePaymentCharges: 0.00,
    rebateAmount: 0.00,
    adjustmentAmount: 0.00
  },
  {
    id: "BILL-2023-006",
    billNumber: "B230100006",
    consumerNumber: "CON-001234",
    year: 2023,
    month: "June",
    monthNumber: 6,
    billingPeriod: {
      from: "2023-05-01",
      to: "2023-05-31",
      month: "May 2025"
    },
    meterReadingId: "MR-2023-006",
    previousReading: 15140,
    currentReading: 15470,
    unitsConsumed: 330,
    billDate: "2023-06-05",
    dueDate: "2023-06-20",
    energyCharges: 1139.00,
    fixedCharges: 160.00,
    meterRent: 55.00,
    electricityDuty: 62.65,
    serviceTax: 73.27,
    totalAmount: 1490.00,
    status: "paid" as const,
    paidAmount: 1490.00,
    balanceAmount: 0.00,
    latePaymentCharges: 0.00,
    rebateAmount: 0.00,
    adjustmentAmount: 0.00
  },
  {
    id: "BILL-2023-005",
    billNumber: "B230100005",
    consumerNumber: "CON-001234",
    year: 2023,
    month: "May",
    monthNumber: 5,
    billingPeriod: {
      from: "2023-04-01",
      to: "2023-04-30",
      month: "April 2025"
    },
    meterReadingId: "MR-2023-005",
    previousReading: 14800,
    currentReading: 15140,
    unitsConsumed: 340,
    billDate: "2023-05-05",
    dueDate: "2023-05-20",
    energyCharges: 1173.00,
    fixedCharges: 160.00,
    meterRent: 55.00,
    electricityDuty: 64.52,
    serviceTax: 75.57,
    totalAmount: 1528.00,
    status: "paid" as const,
    paidAmount: 1528.00,
    balanceAmount: 0.00,
    latePaymentCharges: 0.00,
    rebateAmount: 0.00,
    adjustmentAmount: 0.00
  },
  {
    id: "BILL-2023-004",
    billNumber: "B230100004",
    consumerNumber: "CON-001234",
    year: 2023,
    month: "April",
    monthNumber: 4,
    billingPeriod: {
      from: "2023-03-01",
      to: "2023-03-31",
      month: "March 2023"
    },
    meterReadingId: "MR-2023-004",
    previousReading: 9480,
    currentReading: 9800,
    unitsConsumed: 320,
    billDate: "2023-04-05",
    dueDate: "2023-04-20",
    energyCharges: 1104.00,
    fixedCharges: 160.00,
    meterRent: 55.00,
    electricityDuty: 60.72,
    serviceTax: 71.01,
    totalAmount: 1451.00,
    status: "paid" as const,
    paidAmount: 1451.00,
    balanceAmount: 0.00,
    latePaymentCharges: 0.00,
    rebateAmount: 0.00,
    adjustmentAmount: 0.00
  },
  {
    id: "BILL-2023-003",
    billNumber: "B230100003",
    consumerNumber: "CON-001234",
    year: 2023,
    month: "March",
    monthNumber: 3,
    billingPeriod: {
      from: "2023-02-01",
      to: "2023-02-28",
      month: "February 2023"
    },
    meterReadingId: "MR-2023-003",
    previousReading: 9150,
    currentReading: 9480,
    unitsConsumed: 330,
    billDate: "2023-03-05",
    dueDate: "2023-03-20",
    energyCharges: 1139.00,
    fixedCharges: 160.00,
    meterRent: 55.00,
    electricityDuty: 62.65,
    serviceTax: 73.27,
    totalAmount: 1490.00,
    status: "paid" as const,
    paidAmount: 1490.00,
    balanceAmount: 0.00,
    latePaymentCharges: 0.00,
    rebateAmount: 0.00,
    adjustmentAmount: 0.00
  },
  {
    id: "BILL-2023-002",
    billNumber: "B230100002",
    consumerNumber: "CON-001234",
    year: 2023,
    month: "February",
    monthNumber: 2,
    billingPeriod: {
      from: "2023-01-01",
      to: "2023-01-31",
      month: "January 2023"
    },
    meterReadingId: "MR-2023-002",
    previousReading: 8830,
    currentReading: 9150,
    unitsConsumed: 320,
    billDate: "2023-02-05",
    dueDate: "2023-02-20",
    energyCharges: 1104.00,
    fixedCharges: 160.00,
    meterRent: 55.00,
    electricityDuty: 60.72,
    serviceTax: 71.01,
    totalAmount: 1451.00,
    status: "paid" as const,
    paidAmount: 1451.00,
    balanceAmount: 0.00,
    latePaymentCharges: 0.00,
    rebateAmount: 0.00,
    adjustmentAmount: 0.00
  },
  {
    id: "BILL-2023-001",
    billNumber: "B230100001",
    consumerNumber: "CON-001234",
    year: 2023,
    month: "January",
    monthNumber: 1,
    billingPeriod: {
      from: "2022-12-01",
      to: "2022-12-31",
      month: "December 2022"
    },
    meterReadingId: "MR-2023-001",
    previousReading: 8580,
    currentReading: 8830,
    unitsConsumed: 250,
    billDate: "2023-01-05",
    dueDate: "2023-01-20",
    energyCharges: 862.50,
    fixedCharges: 160.00,
    meterRent: 55.00,
    electricityDuty: 47.44,
    serviceTax: 55.54,
    totalAmount: 1180.00,
    status: "paid" as const,
    paidAmount: 1180.00,
    balanceAmount: 0.00,
    latePaymentCharges: 0.00,
    rebateAmount: 0.00,
    adjustmentAmount: 0.00
  },
  // 2024 Data - 12 months (January to December 2024)
  {
    id: "BILL-2024-012",
    billNumber: "B240100012",
    consumerNumber: "CON-001234",
    year: 2024,
    month: "December",
    monthNumber: 12,
    billingPeriod: {
      from: "2024-11-01",
      to: "2024-11-30",
      month: "November 2024"
    },
    meterReadingId: "MR-2024-012",
    previousReading: 13250,
    currentReading: 13580,
    unitsConsumed: 330,
    billDate: "2024-12-05",
    dueDate: "2024-12-20",
    energyCharges: 1122.00,
    fixedCharges: 150.00,
    meterRent: 50.00,
    electricityDuty: 56.10,
    serviceTax: 66.91,
    totalAmount: 1445.00,
    status: "pending" as const,
    paidAmount: 0.00,
    balanceAmount: 1445.00,
    latePaymentCharges: 0.00,
    rebateAmount: 0.00,
    adjustmentAmount: 0.00
  },
  {
    id: "BILL-2024-011",
    billNumber: "B240100011",
    consumerNumber: "CON-001234",
    year: 2024,
    month: "November",
    monthNumber: 11,
    billingPeriod: {
      from: "2024-10-01",
      to: "2024-10-31",
      month: "October 2024"
    },
    meterReadingId: "MR-2024-011",
    previousReading: 12950,
    currentReading: 13250,
    unitsConsumed: 300,
    billDate: "2024-11-05",
    dueDate: "2024-11-20",
    energyCharges: 1020.00,
    fixedCharges: 150.00,
    meterRent: 50.00,
    electricityDuty: 51.00,
    serviceTax: 61.05,
    totalAmount: 1332.00,
    status: "paid" as const,
    paidAmount: 1332.00,
    balanceAmount: 0.00,
    latePaymentCharges: 0.00,
    rebateAmount: 15.00,
    adjustmentAmount: 0.00
  },
  {
    id: "BILL-2024-010",
    billNumber: "B240100010",
    consumerNumber: "CON-001234",
    year: 2024,
    month: "October",
    monthNumber: 10,
    billingPeriod: {
      from: "2024-09-01",
      to: "2024-09-30",
      month: "September 2024"
    },
    meterReadingId: "MR-2024-010",
    previousReading: 12600,
    currentReading: 12950,
    unitsConsumed: 350,
    billDate: "2024-10-05",
    dueDate: "2024-10-20",
    energyCharges: 1225.00,
    fixedCharges: 150.00,
    meterRent: 50.00,
    electricityDuty: 61.25,
    serviceTax: 71.38,
    totalAmount: 1558.00,
    status: "paid" as const,
    paidAmount: 1558.00,
    balanceAmount: 0.00,
    latePaymentCharges: 0.00,
    rebateAmount: 0.00,
    adjustmentAmount: 0.00
  },
  {
    id: "BILL-2024-009",
    billNumber: "B240100009",
    consumerNumber: "CON-001234",
    year: 2024,
    month: "September",
    monthNumber: 9,
    billingPeriod: {
      from: "2024-08-01",
      to: "2024-08-31",
      month: "August 2024"
    },
    meterReadingId: "MR-2024-009",
    previousReading: 12280,
    currentReading: 12600,
    unitsConsumed: 320,
    billDate: "2024-09-05",
    dueDate: "2024-09-20",
    energyCharges: 1088.00,
    fixedCharges: 150.00,
    meterRent: 50.00,
    electricityDuty: 54.40,
    serviceTax: 64.44,
    totalAmount: 1407.00,
    status: "paid" as const,
    paidAmount: 1407.00,
    balanceAmount: 0.00,
    latePaymentCharges: 0.00,
    rebateAmount: 12.00,
    adjustmentAmount: 0.00
  },
  {
    id: "BILL-2024-008",
    billNumber: "B240100008",
    consumerNumber: "CON-001234",
    year: 2024,
    month: "August",
    monthNumber: 8,
    billingPeriod: {
      from: "2024-07-01",
      to: "2024-07-31",
      month: "July 2024"
    },
    meterReadingId: "MR-2024-008",
    previousReading: 11920,
    currentReading: 12280,
    unitsConsumed: 360,
    billDate: "2024-08-05",
    dueDate: "2024-08-20",
    energyCharges: 1260.00,
    fixedCharges: 150.00,
    meterRent: 50.00,
    electricityDuty: 63.00,
    serviceTax: 76.15,
    totalAmount: 1599.00,
    status: "paid" as const,
    paidAmount: 1599.00,
    balanceAmount: 0.00,
    latePaymentCharges: 0.00,
    rebateAmount: 0.00,
    adjustmentAmount: 0.00
  },
  {
    id: "BILL-2024-007",
    billNumber: "B240100007",
    consumerNumber: "CON-001234",
    year: 2024,
    month: "July",
    monthNumber: 7,
    billingPeriod: {
      from: "2024-06-01",
      to: "2024-06-30",
      month: "June 2024"
    },
    meterReadingId: "MR-2024-007",
    previousReading: 11550,
    currentReading: 11920,
    unitsConsumed: 370,
    billDate: "2024-07-05",
    dueDate: "2024-07-20",
    energyCharges: 1295.00,
    fixedCharges: 150.00,
    meterRent: 50.00,
    electricityDuty: 64.75,
    serviceTax: 74.98,
    totalAmount: 1635.00,
    status: "paid" as const,
    paidAmount: 1635.00,
    balanceAmount: 0.00,
    latePaymentCharges: 0.00,
    rebateAmount: 18.00,
    adjustmentAmount: 0.00
  },
  {
    id: "BILL-2024-006",
    billNumber: "B240100006",
    consumerNumber: "CON-001234",
    year: 2024,
    month: "June",
    monthNumber: 6,
    billingPeriod: {
      from: "2024-05-01",
      to: "2024-05-31",
      month: "May 2024"
    },
    meterReadingId: "MR-2024-006",
    previousReading: 11200,
    currentReading: 11550,
    unitsConsumed: 350,
    billDate: "2024-06-05",
    dueDate: "2024-06-20",
    energyCharges: 1225.00,
    fixedCharges: 150.00,
    meterRent: 50.00,
    electricityDuty: 61.25,
    serviceTax: 71.38,
    totalAmount: 1558.00,
    status: "paid" as const,
    paidAmount: 1558.00,
    balanceAmount: 0.00,
    latePaymentCharges: 0.00,
    rebateAmount: 0.00,
    adjustmentAmount: 0.00
  },
  {
    id: "BILL-2024-005",
    billNumber: "B240100005",
    consumerNumber: "CON-001234",
    year: 2024,
    month: "May",
    monthNumber: 5,
    billingPeriod: {
      from: "2024-04-01",
      to: "2024-04-30",
      month: "April 2024"
    },
    meterReadingId: "MR-2024-005",
    previousReading: 10880,
    currentReading: 11200,
    unitsConsumed: 320,
    billDate: "2024-05-05",
    dueDate: "2024-05-20",
    energyCharges: 1088.00,
    fixedCharges: 150.00,
    meterRent: 50.00,
    electricityDuty: 54.40,
    serviceTax: 64.44,
    totalAmount: 1407.00,
    status: "paid" as const,
    paidAmount: 1407.00,
    balanceAmount: 0.00,
    latePaymentCharges: 0.00,
    rebateAmount: 15.00,
    adjustmentAmount: 0.00
  },
  {
    id: "BILL-2024-004",
    billNumber: "B240100004",
    consumerNumber: "CON-001234",
    year: 2024,
    month: "April",
    monthNumber: 4,
    billingPeriod: {
      from: "2024-03-01",
      to: "2024-03-31",
      month: "March 2024"
    },
    meterReadingId: "MR-2024-004",
    previousReading: 10580,
    currentReading: 10880,
    unitsConsumed: 300,
    billDate: "2024-04-05",
    dueDate: "2024-04-20",
    energyCharges: 1020.00,
    fixedCharges: 150.00,
    meterRent: 50.00,
    electricityDuty: 51.00,
    serviceTax: 61.05,
    totalAmount: 1332.00,
    status: "paid" as const,
    paidAmount: 1332.00,
    balanceAmount: 0.00,
    latePaymentCharges: 0.00,
    rebateAmount: 0.00,
    adjustmentAmount: 0.00
  },
  {
    id: "BILL-2024-003",
    billNumber: "B240100003",
    consumerNumber: "CON-001234",
    year: 2024,
    month: "March",
    monthNumber: 3,
    billingPeriod: {
      from: "2024-02-01",
      to: "2024-02-29",
      month: "February 2024"
    },
    meterReadingId: "MR-2024-003",
    previousReading: 10300,
    currentReading: 10580,
    unitsConsumed: 280,
    billDate: "2024-03-05",
    dueDate: "2024-03-20",
    energyCharges: 952.00,
    fixedCharges: 150.00,
    meterRent: 50.00,
    electricityDuty: 47.60,
    serviceTax: 59.98,
    totalAmount: 1260.00,
    status: "paid" as const,
    paidAmount: 1260.00,
    balanceAmount: 0.00,
    latePaymentCharges: 0.00,
    rebateAmount: 20.00,
    adjustmentAmount: 0.00
  },
  {
    id: "BILL-2024-002",
    billNumber: "B240100002",
    consumerNumber: "CON-001234",
    year: 2024,
    month: "February",
    monthNumber: 2,
    billingPeriod: {
      from: "2024-01-01",
      to: "2024-01-31",
      month: "January 2024"
    },
    meterReadingId: "MR-2024-002",
    previousReading: 10050,
    currentReading: 10300,
    unitsConsumed: 250,
    billDate: "2024-02-05",
    dueDate: "2024-02-20",
    energyCharges: 850.00,
    fixedCharges: 150.00,
    meterRent: 50.00,
    electricityDuty: 42.50,
    serviceTax: 54.63,
    totalAmount: 1147.00,
    status: "paid" as const,
    paidAmount: 1147.00,
    balanceAmount: 0.00,
    latePaymentCharges: 0.00,
    rebateAmount: 12.00,
    adjustmentAmount: 0.00
  },
  {
    id: "BILL-2024-001",
    billNumber: "B240100001",
    consumerNumber: "CON-001234",
    year: 2024,
    month: "January",
    monthNumber: 1,
    billingPeriod: {
      from: "2023-12-01",
      to: "2023-12-31",
      month: "December 2023"
    },
    meterReadingId: "MR-2024-001",
    previousReading: 9750,
    currentReading: 10050,
    unitsConsumed: 300,
    billDate: "2024-01-05",
    dueDate: "2024-01-20",
    energyCharges: 1020.00,
    fixedCharges: 150.00,
    meterRent: 50.00,
    electricityDuty: 51.00,
    serviceTax: 61.05,
    totalAmount: 1332.00,
    status: "paid" as const,
    paidAmount: 1332.00,
    balanceAmount: 0.00,
    latePaymentCharges: 0.00,
    rebateAmount: 15.00,
    adjustmentAmount: 0.00
  }
];

// Get filtered billing history
export const getFilteredBillingHistory = (filters?: {
  year?: number;
  month?: number;
  status?: "pending" | "paid" | "overdue" | "cancelled" | "partial_paid";
}) => {
  let filteredData = [...mockConsumerBillingHistory];

  if (filters?.year) {
    filteredData = filteredData.filter(bill => bill.year === filters.year);
  }

  if (filters?.month) {
    filteredData = filteredData.filter(bill => bill.monthNumber === filters.month);
  }

  if (filters?.status) {
    filteredData = filteredData.filter(bill => bill.status === filters.status);
  }

  return filteredData.sort((a, b) => {
    // Sort by year desc, then month desc (most recent first)
    if (a.year !== b.year) return b.year - a.year;
    return b.monthNumber - a.monthNumber;
  });
};

// Get unique years from billing history
export const getAvailableYears = () => {
  const years = [...new Set(mockConsumerBillingHistory.map(bill => bill.year))];
  return years.sort((a, b) => b - a); // Most recent first
};

// Get months data
export const getMonthsData = () => [
  { value: 1, label: "January" },
  { value: 2, label: "February" },
  { value: 3, label: "March" },
  { value: 4, label: "April" },
  { value: 5, label: "May" },
  { value: 6, label: "June" },
  { value: 7, label: "July" },
  { value: 8, label: "August" },
  { value: 9, label: "September" },
  { value: 10, label: "October" },
  { value: 11, label: "November" },
  { value: 12, label: "December" }
];

// Extract chart data for customer dashboard (supports year filtering)
export const getMonthlyBillAmountsChart = (year: number = 2025) => {
  const monthAbbr = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  return mockConsumerBillingHistory
    .filter(bill => bill.year === year && bill.status === "paid") // Filter by year and paid status
    .sort((a, b) => a.monthNumber - b.monthNumber)
    .map(bill => ({
      month: monthAbbr[bill.monthNumber - 1],
      amount: bill.totalAmount,
      consumption: bill.unitsConsumed
    }));
};

// Extract monthly consumption chart data (supports year filtering)
export const getMonthlyConsumptionChart = (year: number = 2025) => {
  const monthAbbr = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  return mockConsumerBillingHistory
    .filter(bill => bill.year === year)
    .sort((a, b) => a.monthNumber - b.monthNumber)
    .map(bill => ({
      month: monthAbbr[bill.monthNumber - 1],
      consumption: bill.unitsConsumed,
      amount: bill.totalAmount
    }));
};

// Get recent bills for dashboard
export const getRecentBillsForDashboard = (limit: number = 5) => {
  return mockConsumerBillingHistory
    .sort((a, b) => new Date(b.billDate).getTime() - new Date(a.billDate).getTime())
    .slice(0, limit)
    .map(bill => ({
      id: bill.billNumber,
      date: bill.billDate,
      amount: bill.totalAmount,
      status: bill.status,
      units: bill.unitsConsumed,
      period: bill.month
    }));
};

// Get available years from billing history
export const getBillingAvailableYears = (): number[] => {
  const years = [...new Set(mockConsumerBillingHistory.map(bill => bill.year))];
  return years.sort((a, b) => b - a); // Latest first
};

// Calculate dashboard statistics (supports year filtering)
export const getCustomerBillingStats = (year: number = 2025) => {
  const yearBills = mockConsumerBillingHistory.filter(bill => bill.year === year);
  const paidBills = yearBills.filter(bill => bill.status === "paid");
  const currentMonthBills = yearBills.filter(bill => bill.monthNumber === new Date().getMonth() + 1);
  const totalPaid = paidBills.reduce((sum, bill) => sum + bill.totalAmount, 0);
  const averageBill = paidBills.length > 0 ? totalPaid / paidBills.length : 0;
  const totalConsumption = yearBills.reduce((sum, bill) => sum + bill.unitsConsumed, 0);

  return {
    totalPaid,
    billsThisMonth: currentMonthBills.length,
    averageBill,
    totalConsumption,
    memberSince: "Jan 2024", // Would come from user registration date
    paidBillsCount: paidBills.length
  };
};