import { Order, MonthlySpendingData, OrderStatus } from "@/data/models/Order";

// Customer monthly spending data (from CustomerDashboard.tsx)
export const mockMonthlySpending: MonthlySpendingData[] = [
  { month: "Jan", spending: 450, orders: 3 },
  { month: "Feb", spending: 320, orders: 2 },
  { month: "Mar", spending: 680, orders: 5 },
  { month: "Apr", spending: 520, orders: 4 },
  { month: "May", spending: 750, orders: 6 },
  { month: "Jun", spending: 890, orders: 7 },
  { month: "Jul", spending: 420, orders: 3 },
  { month: "Aug", spending: 650, orders: 5 },
  { month: "Sep", spending: 580, orders: 4 },
  { month: "Oct", spending: 720, orders: 6 },
  { month: "Nov", spending: 480, orders: 3 },
  { month: "Dec", spending: 620, orders: 4 },
];

// Recent orders data (from CustomerDashboard.tsx)
export const mockRecentOrders: Order[] = [
  {
    id: "ORD-001",
    customerId: 1,
    date: "2024-01-15",
    amount: 12449,
    status: "delivered",
    items: "Wireless Headphones, Phone Case"
  },
  {
    id: "ORD-002",
    customerId: 1,
    date: "2024-01-10",
    amount: 7429,
    status: "delivered",
    items: "Bluetooth Speaker"
  },
  {
    id: "ORD-003",
    customerId: 1,
    date: "2024-01-08",
    amount: 24817,
    status: "shipped",
    items: "Smart Watch, Charging Cable"
  },
  {
    id: "ORD-004",
    customerId: 1,
    date: "2024-01-05",
    amount: 3797,
    status: "delivered",
    items: "USB Cable, Screen Protector"
  },
  {
    id: "ORD-005",
    customerId: 1,
    date: "2024-01-02",
    amount: 16599,
    status: "delivered",
    items: "Wireless Mouse, Keyboard"
  }
];

// Recent activity data (from RecentActivity.tsx)
export const mockRecentActivity = [
  {
    id: "1",
    type: "order",
    customer: "Alice Johnson",
    action: "placed a new order",
    amount: "₹12,449",
    time: "2 minutes ago",
    orderId: "ORD-2024-001"
  },
  {
    id: "2",
    type: "payment",
    customer: "Bob Smith",
    action: "payment received",
    amount: "₹7,429",
    time: "15 minutes ago",
    orderId: "ORD-2024-002"
  },
  {
    id: "3",
    type: "order",
    customer: "Carol Williams",
    action: "order shipped",
    amount: "₹24,817",
    time: "1 hour ago",
    orderId: "ORD-2024-003"
  },
  {
    id: "4",
    type: "refund",
    customer: "David Brown",
    action: "refund processed",
    amount: "₹3,797",
    time: "2 hours ago",
    orderId: "ORD-2024-004"
  },
  {
    id: "5",
    type: "order",
    customer: "Emma Davis",
    action: "placed a new order",
    amount: "₹16,599",
    time: "3 hours ago",
    orderId: "ORD-2024-005"
  }
];

// All orders data (expanded for admin views)
export const mockAllOrders: Order[] = [
  {
    id: "ORD-2024-001",
    customerId: 1,
    date: "2024-01-15",
    amount: 12449,
    status: "delivered",
    items: "Wireless Headphones, Phone Case"
  },
  {
    id: "ORD-2024-002",
    customerId: 2,
    date: "2024-01-15",
    amount: 7429,
    status: "processing",
    items: "Bluetooth Speaker"
  },
  {
    id: "ORD-2024-003",
    customerId: 3,
    date: "2024-01-14",
    amount: 24817,
    status: "shipped",
    items: "Smart Watch, Charging Cable"
  },
  {
    id: "ORD-2024-004",
    customerId: 4,
    date: "2024-01-14",
    amount: 3797,
    status: "refunded",
    items: "USB Cable, Screen Protector"
  },
  {
    id: "ORD-2024-005",
    customerId: 5,
    date: "2024-01-13",
    amount: 16599,
    status: "pending",
    items: "Wireless Mouse, Keyboard"
  },
  {
    id: "ORD-2024-006",
    customerId: 6,
    date: "2024-01-13",
    amount: 6246,
    status: "delivered",
    items: "Phone Charger, Earbuds"
  },
  {
    id: "ORD-2024-007",
    customerId: 7,
    date: "2024-01-12",
    amount: 26601,
    status: "shipped",
    items: "Tablet Case, Stylus"
  },
  {
    id: "ORD-2024-008",
    customerId: 8,
    date: "2024-01-12",
    amount: 10375,
    status: "delivered",
    items: "Portable Charger, Cable Organizer"
  }
];

// Order statistics
export const orderStats = {
  total: mockAllOrders.length,
  pending: mockAllOrders.filter(o => o.status === "pending").length,
  processing: mockAllOrders.filter(o => o.status === "processing").length,
  shipped: mockAllOrders.filter(o => o.status === "shipped").length,
  delivered: mockAllOrders.filter(o => o.status === "delivered").length,
  cancelled: mockAllOrders.filter(o => o.status === "cancelled").length,
  refunded: mockAllOrders.filter(o => o.status === "refunded").length,
  totalValue: mockAllOrders.reduce((sum, o) => sum + o.amount, 0),
  averageOrderValue: mockAllOrders.reduce((sum, o) => sum + o.amount, 0) / mockAllOrders.length
};

// Get orders with filtering and pagination
export const getOrders = (filters?: {
  customerId?: number | string;
  status?: OrderStatus;
  startDate?: string;
  endDate?: string;
  page?: number;
  limit?: number;
}) => {
  let filteredOrders = [...mockAllOrders];

  // Apply customer filter
  if (filters?.customerId) {
    filteredOrders = filteredOrders.filter(order =>
      order.customerId === filters.customerId
    );
  }

  // Apply status filter
  if (filters?.status) {
    filteredOrders = filteredOrders.filter(order =>
      order.status === filters.status
    );
  }

  // Apply date range filter
  if (filters?.startDate || filters?.endDate) {
    filteredOrders = filteredOrders.filter(order => {
      const orderDate = new Date(order.date);
      if (filters.startDate && orderDate < new Date(filters.startDate)) return false;
      if (filters.endDate && orderDate > new Date(filters.endDate)) return false;
      return true;
    });
  }

  // Apply pagination
  const page = filters?.page || 1;
  const limit = filters?.limit || 10;
  const startIndex = (page - 1) * limit;
  const paginatedOrders = filteredOrders.slice(startIndex, startIndex + limit);

  return {
    orders: paginatedOrders,
    pagination: {
      page,
      limit,
      total: filteredOrders.length,
      totalPages: Math.ceil(filteredOrders.length / limit),
      hasNext: startIndex + limit < filteredOrders.length,
      hasPrev: page > 1
    }
  };
};

// Get order by ID
export const getOrderById = (id: string): Order | undefined => {
  return mockAllOrders.find(order => order.id === id);
};

// Get customer's monthly spending data
export const getCustomerMonthlySpending = (customerId: number | string) => {
  // For now, return the same data for all customers
  // In real implementation, this would filter by customer
  return mockMonthlySpending;
};

// Get recent activity
export const getRecentActivity = (limit: number = 5) => {
  return mockRecentActivity.slice(0, limit);
};