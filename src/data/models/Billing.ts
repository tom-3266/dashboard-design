import { LucideIcon } from "lucide-react";

// Consumer account types
export type ConsumerStatus = "active" | "inactive" | "disconnected" | "suspended";
export type TariffCategory = "domestic" | "commercial" | "industrial" | "agricultural";
export type ConnectionType = "single_phase" | "three_phase";

// Geolocation interface for location validation
export interface Geolocation {
  latitude: number;
  longitude: number;
  accuracy: number; // GPS accuracy in meters
  address: string; // Reverse-geocoded address
  lastUpdated: string; // ISO timestamp
  method: "gps" | "manual" | "geocoded";
  isVerified: boolean;
}

// Location validation settings
export interface LocationValidation {
  isEnabled: boolean;
  radiusTolerance: number; // in meters
  requireLocationForUploads: boolean;
  alertOnLocationMismatch: boolean;
}

// Consumer interface (replaces Customer for electricity billing)
export interface Consumer {
  id: number | string;
  consumerNumber: string; // Unique identifier like "CON-001234"
  name: string;
  email: string;
  phone: string;
  address: {
    line1: string;
    line2?: string;
    city: string;
    state: string;
    pincode: string;
  };
  geolocation?: Geolocation;
  locationValidation?: LocationValidation;
  meterNumber: string;
  connectionDate: string; // ISO date string
  status: ConsumerStatus;
  tariffCategory: TariffCategory;
  connectionType: ConnectionType;
  sanctionedLoad: number; // in kW
  securityDeposit: number;
  totalBills: number;
  totalAmountPaid: number;
  lastBillDate?: string;
  lastPaymentDate?: string;
  outstandingAmount: number;
  created: string; // ISO date string
  lastLogin?: string;
}

// Tariff management types
export type TariffChangeStatus = "pending" | "approved" | "rejected";

// Tariff slab configuration
export interface TariffSlab {
  id: string;
  slabFrom: number;  // kWh range start (e.g., 0)
  slabTo: number;    // kWh range end (e.g., 100)
  ratePerUnit: number; // ₹ per kWh
  isActive: boolean;
  description: string; // e.g., "0-100 units @ ₹3.00/unit"
}

// Comprehensive tariff configuration
export interface TariffConfig {
  id: string;
  category: TariffCategory;
  year: number; // e.g., 2024, 2025
  effectiveDate: string; // ISO date string
  slabs: TariffSlab[];
  fixedCharges: number; // Monthly fixed charges
  meterRent: number; // Equipment rental
  electricityDutyPercent: number; // As percentage (e.g., 5 for 5%)
  serviceTaxPercent: number; // As percentage (e.g., 5 for 5%)
  isActive: boolean;
  lastModifiedBy: string; // Admin user ID
  lastModifiedDate: string; // ISO date string
  version: number; // For tracking changes
}

// Tariff change tracking
export interface TariffChangeRequest {
  id: string;
  configId: string;
  fieldPath: string; // e.g., "slabs.0.ratePerUnit", "fixedCharges"
  fieldName: string; // Human readable name
  oldValue: number;
  newValue: number;
  changeReason: string;
  requestedBy: string; // Super admin user ID
  requestedDate: string; // ISO date string
  status: TariffChangeStatus;
  approvedBy?: string;
  approvedDate?: string;
  effectiveDate: string; // When change becomes active
}

// Bill status types
export type BillStatus = "pending" | "paid" | "overdue" | "cancelled" | "partial_paid";
export type ReadingType = "actual" | "estimated" | "average";

// Meter reading interface
export interface MeterReading {
  id: number | string;
  consumerNumber: string;
  readingDate: string; // ISO date string
  currentReading: number; // in kWh
  previousReading: number; // in kWh
  consumption: number; // calculated: current - previous
  readingType: ReadingType;
  enteredBy: "consumer" | "admin" | "system";
  meterPhoto?: string; // URL to uploaded meter photo
  notes?: string;
  isValidated: boolean;
  validatedBy?: string;
  validatedAt?: string;
}

// Tariff rate structure
export interface TariffRate {
  id: number | string;
  category: TariffCategory;
  slabFrom: number; // kWh range start
  slabTo: number; // kWh range end
  ratePerUnit: number; // ₹ per kWh
  effectiveFrom: string; // ISO date string
  effectiveTo?: string; // ISO date string
  isActive: boolean;
}

// Fixed charges structure
export interface FixedCharges {
  id: number | string;
  category: TariffCategory;
  connectionType: ConnectionType;
  fixedCharge: number; // Monthly fixed charge
  demandCharge?: number; // For commercial/industrial
  meterRent: number;
  serviceTax: number; // Percentage
  effectiveFrom: string;
  isActive: boolean;
}

// Bill line item (for different tariff slabs)
export interface BillLineItem {
  id: number | string;
  billId: string;
  slabFrom: number;
  slabTo: number;
  unitsConsumed: number;
  ratePerUnit: number;
  amount: number;
  description: string; // e.g., "0-100 units @ ₹3.25/unit"
}

// Main bill interface
export interface Bill {
  id: string; // Bill ID like "BILL-2024-001"
  billNumber: string; // Human readable like "B240100001"
  consumerNumber: string;
  billingPeriod: {
    from: string; // ISO date string
    to: string; // ISO date string
    month: string; // "January 2024"
  };
  meterReadingId: string; // Reference to meter reading
  previousReading: number;
  currentReading: number;
  unitsConsumed: number;
  billDate: string; // ISO date string
  dueDate: string; // ISO date string

  // Bill breakdown
  energyCharges: number; // Variable charges based on consumption
  fixedCharges: number; // Monthly fixed charges
  demandCharges?: number; // For commercial/industrial
  meterRent: number;
  electricityDuty: number;
  serviceTax: number;

  // Totals
  subTotal: number;
  totalAmount: number;

  // Payment tracking
  status: BillStatus;
  paidAmount: number;
  balanceAmount: number;

  // Additional charges
  latePaymentCharges: number;
  rebateAmount: number; // Early payment discount
  adjustmentAmount: number; // Any manual adjustments

  // Line items for detailed breakdown
  lineItems: BillLineItem[];

  // Metadata
  generatedBy: "system" | "admin";
  generatedAt: string;
  notes?: string;
}

// Payment interface
export interface Payment {
  id: string; // Payment ID like "PAY-2024-001"
  receiptNumber: string;
  billId: string;
  consumerNumber: string;
  amount: number;
  paymentDate: string; // ISO date string
  paymentMethod: "cash" | "online" | "cheque" | "card" | "upi";
  transactionId?: string; // For online payments
  chequeNumber?: string; // For cheque payments
  bankName?: string;
  status: "successful" | "pending" | "failed" | "cancelled";
  processedBy: "consumer" | "admin";
  processedAt: string;
  notes?: string;
}

// Billing cycle configuration
export interface BillingCycle {
  id: number | string;
  name: string; // "January 2024"
  startDate: string;
  endDate: string;
  readingStartDate: string; // When consumers can start entering readings
  readingEndDate: string; // Last date for reading entry
  billGenerationDate: string;
  dueDate: string;
  status: "upcoming" | "active" | "completed" | "closed";
  totalConsumers: number;
  billsGenerated: number;
  totalAmount: number;
  collectedAmount: number;
}

// Consumption analytics for charts
export interface ConsumptionData {
  month: string; // "Jan", "Feb", etc.
  consumption: number; // kWh
  amount: number; // ₹
  avgRate: number; // ₹ per kWh
}

// Dashboard metrics for billing system
export interface BillingMetrics {
  totalConsumers: number;
  activeConsumers: number;
  totalBillAmount: number;
  collectedAmount: number;
  outstandingAmount: number;
  totalUnitsConsumed: number; // kWh
  averageConsumption: number; // kWh per consumer
  collectionEfficiency: number; // percentage
  pendingReadings: number;
  overdueBills: number;
}

// Database table schemas for reference
export interface ConsumersTable {
  id: number; // Primary key, auto-increment
  consumer_number: string; // VARCHAR(20), UNIQUE, NOT NULL
  name: string; // VARCHAR(255), NOT NULL
  email: string; // VARCHAR(255), UNIQUE, NOT NULL
  phone: string; // VARCHAR(15), NOT NULL
  address_line1: string; // VARCHAR(255), NOT NULL
  address_line2?: string; // VARCHAR(255), NULL
  city: string; // VARCHAR(100), NOT NULL
  state: string; // VARCHAR(100), NOT NULL
  pincode: string; // VARCHAR(10), NOT NULL
  meter_number: string; // VARCHAR(20), UNIQUE, NOT NULL
  connection_date: Date; // DATE, NOT NULL
  status: ConsumerStatus; // ENUM, NOT NULL
  tariff_category: TariffCategory; // ENUM, NOT NULL
  connection_type: ConnectionType; // ENUM, NOT NULL
  sanctioned_load: number; // DECIMAL(8,2), NOT NULL
  security_deposit: number; // DECIMAL(10,2), NOT NULL
  outstanding_amount: number; // DECIMAL(10,2), DEFAULT 0
  created_at: Date; // TIMESTAMP, DEFAULT CURRENT_TIMESTAMP
  updated_at: Date; // TIMESTAMP, DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
}

export interface MeterReadingsTable {
  id: number; // Primary key, auto-increment
  consumer_number: string; // Foreign key reference
  reading_date: Date; // DATE, NOT NULL
  current_reading: number; // DECIMAL(10,2), NOT NULL
  previous_reading: number; // DECIMAL(10,2), NOT NULL
  consumption: number; // DECIMAL(10,2), GENERATED ALWAYS AS (current_reading - previous_reading)
  reading_type: ReadingType; // ENUM, NOT NULL
  entered_by: "consumer" | "admin" | "system"; // ENUM, NOT NULL
  meter_photo_url?: string; // VARCHAR(500), NULL
  notes?: string; // TEXT, NULL
  is_validated: boolean; // BOOLEAN, DEFAULT FALSE
  validated_by?: string; // VARCHAR(255), NULL
  validated_at?: Date; // TIMESTAMP, NULL
  created_at: Date; // TIMESTAMP, DEFAULT CURRENT_TIMESTAMP
}

export interface BillsTable {
  id: number; // Primary key, auto-increment
  bill_id: string; // VARCHAR(50), UNIQUE, NOT NULL
  bill_number: string; // VARCHAR(50), UNIQUE, NOT NULL
  consumer_number: string; // Foreign key reference
  billing_period_from: Date; // DATE, NOT NULL
  billing_period_to: Date; // DATE, NOT NULL
  meter_reading_id: number; // Foreign key to meter_readings.id
  previous_reading: number; // DECIMAL(10,2), NOT NULL
  current_reading: number; // DECIMAL(10,2), NOT NULL
  units_consumed: number; // DECIMAL(10,2), NOT NULL
  bill_date: Date; // DATE, NOT NULL
  due_date: Date; // DATE, NOT NULL
  energy_charges: number; // DECIMAL(10,2), NOT NULL
  fixed_charges: number; // DECIMAL(10,2), NOT NULL
  demand_charges?: number; // DECIMAL(10,2), NULL
  meter_rent: number; // DECIMAL(10,2), NOT NULL
  electricity_duty: number; // DECIMAL(10,2), NOT NULL
  service_tax: number; // DECIMAL(10,2), NOT NULL
  sub_total: number; // DECIMAL(10,2), NOT NULL
  total_amount: number; // DECIMAL(10,2), NOT NULL
  status: BillStatus; // ENUM, NOT NULL
  paid_amount: number; // DECIMAL(10,2), DEFAULT 0
  balance_amount: number; // DECIMAL(10,2), GENERATED ALWAYS AS (total_amount - paid_amount)
  late_payment_charges: number; // DECIMAL(10,2), DEFAULT 0
  rebate_amount: number; // DECIMAL(10,2), DEFAULT 0
  adjustment_amount: number; // DECIMAL(10,2), DEFAULT 0
  generated_by: "system" | "admin"; // ENUM, NOT NULL
  generated_at: Date; // TIMESTAMP, DEFAULT CURRENT_TIMESTAMP
  notes?: string; // TEXT, NULL
}

export interface PaymentsTable {
  id: number; // Primary key, auto-increment
  payment_id: string; // VARCHAR(50), UNIQUE, NOT NULL
  receipt_number: string; // VARCHAR(50), UNIQUE, NOT NULL
  bill_id: string; // Foreign key reference
  consumer_number: string; // Foreign key reference
  amount: number; // DECIMAL(10,2), NOT NULL
  payment_date: Date; // DATE, NOT NULL
  payment_method: string; // ENUM, NOT NULL
  transaction_id?: string; // VARCHAR(100), NULL
  cheque_number?: string; // VARCHAR(50), NULL
  bank_name?: string; // VARCHAR(100), NULL
  status: "successful" | "pending" | "failed" | "cancelled"; // ENUM, NOT NULL
  processed_by: "consumer" | "admin"; // ENUM, NOT NULL
  processed_at: Date; // TIMESTAMP, DEFAULT CURRENT_TIMESTAMP
  notes?: string; // TEXT, NULL
}

export interface TariffRatesTable {
  id: number; // Primary key, auto-increment
  category: TariffCategory; // ENUM, NOT NULL
  slab_from: number; // DECIMAL(10,2), NOT NULL
  slab_to: number; // DECIMAL(10,2), NOT NULL
  rate_per_unit: number; // DECIMAL(6,2), NOT NULL
  effective_from: Date; // DATE, NOT NULL
  effective_to?: Date; // DATE, NULL
  is_active: boolean; // BOOLEAN, DEFAULT TRUE
  created_at: Date; // TIMESTAMP, DEFAULT CURRENT_TIMESTAMP
  updated_at: Date; // TIMESTAMP, DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
}