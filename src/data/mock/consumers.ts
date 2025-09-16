import { Consumer, Bill, MeterReading, Payment, BillingMetrics, ConsumptionData } from "@/data/models/Billing";

// Mock consumer data for electricity billing system
export const mockConsumers: Consumer[] = [
  {
    id: 1,
    consumerNumber: "CON-001234",
    name: "Alice Johnson",
    email: "alice@example.com",
    phone: "+1 (555) 123-4567",
    address: {
      line1: "123 Main Street",
      line2: "Apt 4B",
      city: "New York",
      state: "NY",
      pincode: "10001"
    },
    geolocation: {
      latitude: 40.7505,
      longitude: -73.9934,
      accuracy: 15,
      address: "123 Main Street, Apt 4B, New York, NY 10001",
      lastUpdated: "2024-01-10T14:30:00Z",
      method: "gps",
      isVerified: true
    },
    locationValidation: {
      isEnabled: true,
      radiusTolerance: 200,
      requireLocationForUploads: true,
      alertOnLocationMismatch: true
    },
    meterNumber: "MTR-2024-001",
    connectionDate: "2023-01-15",
    status: "active",
    tariffCategory: "domestic",
    connectionType: "single_phase",
    sanctionedLoad: 5.0, // kW
    securityDeposit: 2500.00,
    totalBills: 12,
    totalAmountPaid: 15750.00,
    lastBillDate: "2024-01-10",
    lastPaymentDate: "2024-01-12",
    outstandingAmount: 0.00,
    created: "2023-01-15",
    lastLogin: "2024-01-14"
  },
  {
    id: 2,
    consumerNumber: "CON-001235",
    name: "Bob Smith",
    email: "bob@example.com",
    phone: "+1 (555) 234-5678",
    address: {
      line1: "456 Oak Avenue",
      city: "Los Angeles",
      state: "CA",
      pincode: "90210"
    },
    meterNumber: "MTR-2024-002",
    connectionDate: "2023-02-20",
    status: "active",
    tariffCategory: "domestic",
    connectionType: "single_phase",
    sanctionedLoad: 3.5, // kW
    securityDeposit: 2000.00,
    totalBills: 11,
    totalAmountPaid: 12890.50,
    lastBillDate: "2024-01-08",
    lastPaymentDate: "2024-01-10",
    outstandingAmount: 1250.00,
    created: "2023-02-20",
    lastLogin: "2024-01-13"
  },
  {
    id: 3,
    consumerNumber: "CON-001236",
    name: "Carol Williams",
    email: "carol@example.com",
    phone: "+1 (555) 345-6789",
    address: {
      line1: "789 Pine Road",
      city: "Chicago",
      state: "IL",
      pincode: "60601"
    },
    meterNumber: "MTR-2024-003",
    connectionDate: "2023-01-05",
    status: "inactive",
    tariffCategory: "commercial",
    connectionType: "three_phase",
    sanctionedLoad: 15.0, // kW
    securityDeposit: 7500.00,
    totalBills: 15,
    totalAmountPaid: 45200.75,
    lastBillDate: "2023-12-20",
    lastPaymentDate: "2023-12-22",
    outstandingAmount: 3850.00,
    created: "2023-01-05",
    lastLogin: "2023-12-15"
  },
  {
    id: 4,
    consumerNumber: "CON-001237",
    name: "David Brown",
    email: "david@example.com",
    phone: "+1 (555) 456-7890",
    address: {
      line1: "321 Elm Street",
      city: "Houston",
      state: "TX",
      pincode: "77001"
    },
    meterNumber: "MTR-2024-004",
    connectionDate: "2023-03-10",
    status: "active",
    tariffCategory: "domestic",
    connectionType: "single_phase",
    sanctionedLoad: 4.0, // kW
    securityDeposit: 2200.00,
    totalBills: 10,
    totalAmountPaid: 11245.25,
    lastBillDate: "2024-01-12",
    lastPaymentDate: "2024-01-14",
    outstandingAmount: 0.00,
    created: "2023-03-10",
    lastLogin: "2024-01-15"
  },
  {
    id: 5,
    consumerNumber: "CON-001238",
    name: "Emma Davis",
    email: "emma@example.com",
    phone: "+1 (555) 567-8901",
    address: {
      line1: "654 Maple Lane",
      city: "Phoenix",
      state: "AZ",
      pincode: "85001"
    },
    meterNumber: "MTR-2024-005",
    connectionDate: "2023-02-14",
    status: "active",
    tariffCategory: "domestic",
    connectionType: "single_phase",
    sanctionedLoad: 6.0, // kW
    securityDeposit: 3000.00,
    totalBills: 11,
    totalAmountPaid: 18200.00,
    lastBillDate: "2024-01-09",
    lastPaymentDate: "2024-01-11",
    outstandingAmount: 0.00,
    created: "2023-02-14",
    lastLogin: "2024-01-12"
  },
  {
    id: 6,
    consumerNumber: "CON-001239",
    name: "Frank Miller",
    email: "frank@example.com",
    phone: "+1 (555) 678-9012",
    address: {
      line1: "987 Cedar Boulevard",
      city: "Philadelphia",
      state: "PA",
      pincode: "19101"
    },
    meterNumber: "MTR-2024-006",
    connectionDate: "2022-11-20",
    status: "suspended",
    tariffCategory: "commercial",
    connectionType: "three_phase",
    sanctionedLoad: 25.0, // kW
    securityDeposit: 12500.00,
    totalBills: 26,
    totalAmountPaid: 78567.89,
    lastBillDate: "2023-12-18",
    lastPaymentDate: "2023-11-15",
    outstandingAmount: 8950.00,
    created: "2022-11-20",
    lastLogin: "2023-12-10"
  },
  {
    id: 7,
    consumerNumber: "CON-001240",
    name: "Grace Wilson",
    email: "grace@example.com",
    phone: "+1 (555) 789-0123",
    address: {
      line1: "147 Birch Street",
      city: "San Antonio",
      state: "TX",
      pincode: "78201"
    },
    meterNumber: "MTR-2024-007",
    connectionDate: "2023-01-28",
    status: "active",
    tariffCategory: "domestic",
    connectionType: "single_phase",
    sanctionedLoad: 3.0, // kW
    securityDeposit: 1800.00,
    totalBills: 12,
    totalAmountPaid: 8890.50,
    lastBillDate: "2024-01-11",
    lastPaymentDate: "2024-01-13",
    outstandingAmount: 0.00,
    created: "2023-01-28",
    lastLogin: "2024-01-14"
  },
  {
    id: 8,
    consumerNumber: "CON-001241",
    name: "Henry Taylor",
    email: "henry@example.com",
    phone: "+1 (555) 890-1234",
    address: {
      line1: "258 Willow Avenue",
      city: "San Diego",
      state: "CA",
      pincode: "92101"
    },
    meterNumber: "MTR-2024-008",
    connectionDate: "2023-03-05",
    status: "active",
    tariffCategory: "domestic",
    connectionType: "single_phase",
    sanctionedLoad: 4.5, // kW
    securityDeposit: 2400.00,
    totalBills: 10,
    totalAmountPaid: 14650.75,
    lastBillDate: "2024-01-13",
    lastPaymentDate: "2024-01-15",
    outstandingAmount: 1200.00,
    created: "2023-03-05",
    lastLogin: "2024-01-15"
  }
];

// Utility functions for consumer management
export const generateConsumerNumber = (): string => {
  const existingNumbers = mockConsumers.map(c => c.consumerNumber);
  let newNumber: string;
  let counter = 1;

  do {
    const paddedNumber = String(existingNumbers.length + counter).padStart(6, '0');
    newNumber = `CON-${paddedNumber}`;
    counter++;
  } while (existingNumbers.includes(newNumber));

  return newNumber;
};

export const generateMeterNumber = (): string => {
  const currentYear = new Date().getFullYear();
  const existingMeters = mockConsumers.map(c => c.meterNumber);
  let newMeterNumber: string;
  let counter = 1;

  do {
    const paddedNumber = String(existingMeters.length + counter).padStart(3, '0');
    newMeterNumber = `MTR-${currentYear}-${paddedNumber}`;
    counter++;
  } while (existingMeters.includes(newMeterNumber));

  return newMeterNumber;
};

export const addNewConsumer = (consumer: Consumer): boolean => {
  try {
    // Check for duplicate consumer number, email, and meter number
    const duplicateConsumerNumber = mockConsumers.some(c => c.consumerNumber === consumer.consumerNumber);
    const duplicateEmail = mockConsumers.some(c => c.email.toLowerCase() === consumer.email.toLowerCase());
    const duplicateMeter = mockConsumers.some(c => c.meterNumber === consumer.meterNumber);

    if (duplicateConsumerNumber || duplicateEmail || duplicateMeter) {
      return false;
    }

    // Add the new consumer
    mockConsumers.push(consumer);
    return true;
  } catch (error) {
    console.error('Error adding new consumer:', error);
    return false;
  }
};

export const validateConsumerData = (data: Partial<Consumer>): { isValid: boolean; errors: string[] } => {
  const errors: string[] = [];

  // Required fields validation
  if (!data.name?.trim()) errors.push("Name is required");
  if (!data.email?.trim()) errors.push("Email is required");
  if (!data.phone?.trim()) errors.push("Phone is required");
  if (!data.address?.line1?.trim()) errors.push("Address line 1 is required");
  if (!data.address?.city?.trim()) errors.push("City is required");
  if (!data.address?.state?.trim()) errors.push("State is required");
  if (!data.address?.pincode?.trim()) errors.push("PIN code is required");
  if (!data.meterNumber?.trim()) errors.push("Meter number is required");
  if (!data.tariffCategory) errors.push("Tariff category is required");
  if (!data.connectionType) errors.push("Connection type is required");
  if (!data.sanctionedLoad || data.sanctionedLoad <= 0) errors.push("Sanctioned load must be greater than 0");
  if (data.securityDeposit === undefined || data.securityDeposit < 0) errors.push("Security deposit must be 0 or greater");

  // Format validations
  if (data.email && !/\S+@\S+\.\S+/.test(data.email)) {
    errors.push("Invalid email format");
  }

  if (data.phone && !/^\+?[\d\s\-\(\)]{10,}$/.test(data.phone)) {
    errors.push("Invalid phone number format");
  }

  if (data.address?.pincode && !/^\d{6}$/.test(data.address.pincode)) {
    errors.push("PIN code must be 6 digits");
  }

  // Check for duplicates
  if (data.email) {
    const emailExists = mockConsumers.some(c => c.email.toLowerCase() === data.email!.toLowerCase());
    if (emailExists) errors.push("Email already exists");
  }

  if (data.meterNumber) {
    const meterExists = mockConsumers.some(c => c.meterNumber === data.meterNumber);
    if (meterExists) errors.push("Meter number already exists");
  }

  if (data.consumerNumber) {
    const consumerExists = mockConsumers.some(c => c.consumerNumber === data.consumerNumber);
    if (consumerExists) errors.push("Consumer number already exists");
  }

  return {
    isValid: errors.length === 0,
    errors
  };
};

// Billing statistics summary
export const billingStats: BillingMetrics = {
  totalConsumers: mockConsumers.length,
  activeConsumers: mockConsumers.filter(c => c.status === "active").length,
  totalBillAmount: mockConsumers.reduce((sum, c) => sum + c.totalAmountPaid + c.outstandingAmount, 0),
  collectedAmount: mockConsumers.reduce((sum, c) => sum + c.totalAmountPaid, 0),
  outstandingAmount: mockConsumers.reduce((sum, c) => sum + c.outstandingAmount, 0),
  totalUnitsConsumed: 125000, // kWh - calculated from all consumers
  averageConsumption: 125000 / mockConsumers.length, // kWh per consumer
  collectionEfficiency: 85.2, // percentage
  pendingReadings: 3,
  overdueBills: 2
};

// Monthly consumption data for charts
export const monthlyConsumptionData: ConsumptionData[] = [
  { month: "Jan", consumption: 10500, amount: 35700, avgRate: 3.4 },
  { month: "Feb", consumption: 9800, amount: 33320, avgRate: 3.4 },
  { month: "Mar", consumption: 11200, amount: 38080, avgRate: 3.4 },
  { month: "Apr", consumption: 10800, amount: 36720, avgRate: 3.4 },
  { month: "May", consumption: 12500, amount: 42500, avgRate: 3.4 },
  { month: "Jun", consumption: 13200, amount: 44880, avgRate: 3.4 },
  { month: "Jul", consumption: 14100, amount: 47940, avgRate: 3.4 },
  { month: "Aug", consumption: 13800, amount: 46920, avgRate: 3.4 },
  { month: "Sep", consumption: 12300, amount: 41820, avgRate: 3.4 },
  { month: "Oct", consumption: 11500, amount: 39100, avgRate: 3.4 },
  { month: "Nov", consumption: 10200, amount: 34680, avgRate: 3.4 },
  { month: "Dec", consumption: 10100, amount: 34340, avgRate: 3.4 }
];

// Get consumers with pagination and filtering
export const getConsumers = (filters?: {
  search?: string;
  status?: "active" | "inactive" | "suspended" | "disconnected";
  tariffCategory?: "domestic" | "commercial" | "industrial" | "agricultural";
  page?: number;
  limit?: number;
}) => {
  let filteredConsumers = [...mockConsumers];

  // Apply search filter
  if (filters?.search) {
    const searchLower = filters.search.toLowerCase();
    filteredConsumers = filteredConsumers.filter(consumer =>
      consumer.name.toLowerCase().includes(searchLower) ||
      consumer.email.toLowerCase().includes(searchLower) ||
      consumer.consumerNumber.toLowerCase().includes(searchLower) ||
      consumer.meterNumber.toLowerCase().includes(searchLower) ||
      consumer.address.city.toLowerCase().includes(searchLower)
    );
  }

  // Apply status filter
  if (filters?.status) {
    filteredConsumers = filteredConsumers.filter(consumer =>
      consumer.status === filters.status
    );
  }

  // Apply tariff category filter
  if (filters?.tariffCategory) {
    filteredConsumers = filteredConsumers.filter(consumer =>
      consumer.tariffCategory === filters.tariffCategory
    );
  }

  // Apply pagination
  const page = filters?.page || 1;
  const limit = filters?.limit || 10;
  const startIndex = (page - 1) * limit;
  const paginatedConsumers = filteredConsumers.slice(startIndex, startIndex + limit);

  return {
    consumers: paginatedConsumers,
    pagination: {
      page,
      limit,
      total: filteredConsumers.length,
      totalPages: Math.ceil(filteredConsumers.length / limit),
      hasNext: startIndex + limit < filteredConsumers.length,
      hasPrev: page > 1
    }
  };
};

// Get consumer by ID or consumer number
export const getConsumerById = (id: number | string): Consumer | undefined => {
  return mockConsumers.find(consumer =>
    consumer.id === id || consumer.consumerNumber === id
  );
};

// Get consumer by consumer number (unique identifier)
export const getConsumerByNumber = (consumerNumber: string): Consumer | undefined => {
  return mockConsumers.find(consumer => consumer.consumerNumber === consumerNumber);
};