import { Order, OrderStatus, MonthlySpendingData } from "@/data/models/Order";
import { ApiResponse, PaginatedResponse, ListRequest, CreateRequest, UpdateRequest } from "@/data/models";
import {
  mockAllOrders,
  mockRecentOrders,
  mockMonthlySpending,
  mockRecentActivity,
  orderStats,
  getOrders,
  getOrderById,
  getCustomerMonthlySpending,
  getRecentActivity
} from "@/data/mock/orders";

/**
 * Order Service - Handles all order-related data operations
 * This service layer abstracts data access and can be easily replaced with real API calls
 */

// Get all orders with optional filtering and pagination
export const fetchOrders = async (request?: ListRequest & {
  customerId?: number | string;
  status?: OrderStatus;
  startDate?: string;
  endDate?: string;
}): Promise<PaginatedResponse<Order>> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 120));

    const result = getOrders({
      customerId: request?.customerId,
      status: request?.status,
      startDate: request?.startDate,
      endDate: request?.endDate,
      page: request?.page,
      limit: request?.limit
    });

    return {
      data: result.orders,
      pagination: result.pagination,
      success: true,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    throw new Error(`Failed to fetch orders: ${error}`);
  }
};

// Get a single order by ID
export const fetchOrderById = async (id: string): Promise<ApiResponse<Order>> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 75));

    const order = getOrderById(id);

    if (!order) {
      return {
        data: {} as Order,
        success: false,
        message: `Order with ID ${id} not found`,
        timestamp: new Date().toISOString()
      };
    }

    return {
      data: order,
      success: true,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    throw new Error(`Failed to fetch order: ${error}`);
  }
};

// Get recent orders for a customer
export const fetchRecentOrders = async (
  customerId?: number | string,
  limit: number = 5
): Promise<ApiResponse<Order[]>> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 80));

    let orders = mockRecentOrders;

    if (customerId) {
      orders = orders.filter(order => order.customerId === customerId);
    }

    return {
      data: orders.slice(0, limit),
      success: true,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    throw new Error(`Failed to fetch recent orders: ${error}`);
  }
};

// Get customer's monthly spending data
export const fetchCustomerMonthlySpending = async (
  customerId: number | string
): Promise<ApiResponse<MonthlySpendingData[]>> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 100));

    const spendingData = getCustomerMonthlySpending(customerId);

    return {
      data: spendingData,
      success: true,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    throw new Error(`Failed to fetch customer spending data: ${error}`);
  }
};

// Get recent activity
export const fetchRecentActivity = async (limit: number = 5): Promise<ApiResponse<typeof mockRecentActivity>> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 60));

    const activity = getRecentActivity(limit);

    return {
      data: activity,
      success: true,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    throw new Error(`Failed to fetch recent activity: ${error}`);
  }
};

// Get order statistics
export const fetchOrderStats = async (): Promise<ApiResponse<typeof orderStats>> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 90));

    return {
      data: orderStats,
      success: true,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    throw new Error(`Failed to fetch order statistics: ${error}`);
  }
};

// Create a new order
export const createOrder = async (request: CreateRequest<Order>): Promise<ApiResponse<Order>> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 200));

    // Generate new order ID
    const orderCount = mockAllOrders.length + 1;
    const newOrderId = `ORD-2024-${orderCount.toString().padStart(3, '0')}`;

    const newOrder: Order = {
      ...request.data,
      id: newOrderId,
      date: new Date().toISOString().split('T')[0], // Today's date
      status: "pending" as OrderStatus
    };

    // Add to mock data (in real app, this would be handled by the API)
    mockAllOrders.push(newOrder);

    return {
      data: newOrder,
      success: true,
      message: "Order created successfully",
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    throw new Error(`Failed to create order: ${error}`);
  }
};

// Update an existing order
export const updateOrder = async (request: UpdateRequest<Order>): Promise<ApiResponse<Order>> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 150));

    const orderIndex = mockAllOrders.findIndex(o => o.id === request.id);

    if (orderIndex === -1) {
      return {
        data: {} as Order,
        success: false,
        message: `Order with ID ${request.id} not found`,
        timestamp: new Date().toISOString()
      };
    }

    // Update order (in real app, this would be handled by the API)
    const updatedOrder = {
      ...mockAllOrders[orderIndex],
      ...request.data,
      // Don't allow updating these fields
      id: mockAllOrders[orderIndex].id,
      date: mockAllOrders[orderIndex].date
    };

    mockAllOrders[orderIndex] = updatedOrder;

    return {
      data: updatedOrder,
      success: true,
      message: "Order updated successfully",
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    throw new Error(`Failed to update order: ${error}`);
  }
};

// Update order status
export const updateOrderStatus = async (
  orderId: string,
  status: OrderStatus
): Promise<ApiResponse<Order>> => {
  return updateOrder({ id: orderId, data: { status } });
};

// Get orders by status
export const fetchOrdersByStatus = async (status: OrderStatus): Promise<PaginatedResponse<Order>> => {
  return fetchOrders({ status });
};

// Get orders for a specific customer
export const fetchCustomerOrders = async (
  customerId: number | string,
  request?: ListRequest
): Promise<PaginatedResponse<Order>> => {
  return fetchOrders({ ...request, customerId });
};

// Search orders by order ID or customer name
export const searchOrders = async (query: string): Promise<PaginatedResponse<Order>> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 100));

    const filteredOrders = mockAllOrders.filter(order =>
      order.id.toLowerCase().includes(query.toLowerCase()) ||
      order.items.toLowerCase().includes(query.toLowerCase())
    );

    return {
      data: filteredOrders,
      pagination: {
        page: 1,
        limit: filteredOrders.length,
        total: filteredOrders.length,
        totalPages: 1,
        hasNext: false,
        hasPrev: false
      },
      success: true,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    throw new Error(`Failed to search orders: ${error}`);
  }
};