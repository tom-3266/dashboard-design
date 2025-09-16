import { Bill, BillStatus, Payment, MeterReading, BillLineItem, Consumer, ConsumptionData } from "./Billing";

// Order status types (for backwards compatibility with existing e-commerce components)
export type OrderStatus = "pending" | "processing" | "shipped" | "delivered" | "cancelled" | "refunded";

// Re-export billing types for easy access
export type { Bill, BillStatus, Payment, MeterReading, BillLineItem, Consumer, ConsumptionData } from "./Billing";

// Legacy order item interface (kept for backwards compatibility)
export interface OrderItem {
  id: number | string;
  orderId: number | string;
  productId: number | string;
  productName: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

// Legacy order interface (kept for backwards compatibility)
export interface Order {
  id: string; // Order ID like "ORD-001"
  customerId: number | string;
  date: string; // ISO date string
  amount: number;
  status: OrderStatus;
  items: string; // Comma-separated items description
  itemsDetailed?: OrderItem[]; // Detailed items array
  shippingAddress?: Address;
  trackingNumber?: string;
  notes?: string;
}

// New billing-focused interfaces that replace Order concept
export interface BillingSummary {
  totalBills: number;
  totalAmount: number;
  averageBillAmount: number;
  lastBillDate?: string;
  totalUnitsConsumed: number; // kWh
  averageMonthlyConsumption: number; // kWh
}

// Monthly consumption data for consumer dashboard (replaces OrderSummary)
export interface ConsumerSummary {
  totalBills: number;
  totalAmountPaid: number;
  averageBillAmount: number;
  lastBillDate?: string;
  totalUnitsConsumed: number; // kWh
  averageMonthlyConsumption: number; // kWh
  outstandingAmount: number;
  lastPaymentDate?: string;
}

// Address interface
export interface Address {
  id?: number;
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

// Order summary for customer dashboard
export interface OrderSummary {
  totalOrders: number;
  totalSpent: number;
  averageOrderValue: number;
  lastOrderDate?: string;
}

// Monthly billing data for charts (replaces MonthlySpendingData)
export interface MonthlyBillingData {
  month: string; // "Jan", "Feb", etc.
  consumption: number; // kWh consumed
  amount: number; // ₹ billed amount
  bills: number; // number of bills
  avgRate: number; // ₹ per kWh
}

// Database table schemas for reference
export interface OrdersTable {
  id: number; // Primary key, auto-increment
  order_number: string; // VARCHAR(50), UNIQUE, NOT NULL (like "ORD-001")
  customer_id: number; // Foreign key to customers.id
  total_amount: number; // DECIMAL(10,2), NOT NULL
  status: OrderStatus; // ENUM, NOT NULL
  shipping_address_id?: number; // Foreign key to addresses.id
  tracking_number?: string; // VARCHAR(100), NULL
  notes?: string; // TEXT, NULL
  created_at: Date; // TIMESTAMP, DEFAULT CURRENT_TIMESTAMP
  updated_at: Date; // TIMESTAMP, DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
  shipped_at?: Date; // TIMESTAMP, NULL
  delivered_at?: Date; // TIMESTAMP, NULL
}

export interface OrderItemsTable {
  id: number; // Primary key, auto-increment
  order_id: number; // Foreign key to orders.id
  product_id: number; // Foreign key to products.id (future)
  product_name: string; // VARCHAR(255), NOT NULL
  quantity: number; // INT, NOT NULL
  unit_price: number; // DECIMAL(10,2), NOT NULL
  total_price: number; // DECIMAL(10,2), NOT NULL
  created_at: Date; // TIMESTAMP, DEFAULT CURRENT_TIMESTAMP
}

export interface AddressesTable {
  id: number; // Primary key, auto-increment
  customer_id: number; // Foreign key to customers.id
  type: "shipping" | "billing"; // ENUM, NOT NULL
  street: string; // VARCHAR(255), NOT NULL
  city: string; // VARCHAR(100), NOT NULL
  state: string; // VARCHAR(100), NOT NULL
  postal_code: string; // VARCHAR(20), NOT NULL
  country: string; // VARCHAR(100), NOT NULL, DEFAULT 'US'
  is_default: boolean; // BOOLEAN, DEFAULT FALSE
  created_at: Date; // TIMESTAMP, DEFAULT CURRENT_TIMESTAMP
  updated_at: Date; // TIMESTAMP, DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
}