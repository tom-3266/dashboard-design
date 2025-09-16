import { Consumer, BillingMetrics } from "@/data/models/Billing";
import { ApiResponse, PaginatedResponse, ListRequest, CreateRequest, UpdateRequest, DeleteRequest } from "@/data/models";
import { mockConsumers, billingStats, getConsumers, getConsumerById, getConsumerByNumber } from "@/data/mock/consumers";

/**
 * Consumer Service - Handles all electricity consumer-related data operations
 * This service layer abstracts data access and can be easily replaced with real API calls
 */

// Get all consumers with optional filtering and pagination
export const fetchConsumers = async (request?: ListRequest & {
  filters?: {
    status?: "active" | "inactive" | "suspended" | "disconnected";
    tariffCategory?: "domestic" | "commercial" | "industrial" | "agricultural";
  };
}): Promise<PaginatedResponse<Consumer>> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 100));

    const result = getConsumers({
      search: request?.search,
      status: request?.filters?.status,
      tariffCategory: request?.filters?.tariffCategory,
      page: request?.page,
      limit: request?.limit
    });

    return {
      data: result.consumers,
      pagination: result.pagination,
      success: true,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    throw new Error(`Failed to fetch consumers: ${error}`);
  }
};

// Get a single consumer by ID or consumer number
export const fetchConsumerById = async (id: string | number): Promise<ApiResponse<Consumer>> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 50));

    const consumer = getConsumerById(id);

    if (!consumer) {
      return {
        data: {} as Consumer,
        success: false,
        message: `Consumer with ID ${id} not found`,
        timestamp: new Date().toISOString()
      };
    }

    return {
      data: consumer,
      success: true,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    throw new Error(`Failed to fetch consumer: ${error}`);
  }
};

// Get a single consumer by consumer number (unique identifier)
export const fetchConsumerByNumber = async (consumerNumber: string): Promise<ApiResponse<Consumer>> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 50));

    const consumer = getConsumerByNumber(consumerNumber);

    if (!consumer) {
      return {
        data: {} as Consumer,
        success: false,
        message: `Consumer with number ${consumerNumber} not found`,
        timestamp: new Date().toISOString()
      };
    }

    return {
      data: consumer,
      success: true,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    throw new Error(`Failed to fetch consumer: ${error}`);
  }
};

// Get billing statistics
export const fetchBillingStats = async (): Promise<ApiResponse<BillingMetrics>> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 75));

    return {
      data: billingStats,
      success: true,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    throw new Error(`Failed to fetch billing statistics: ${error}`);
  }
};

// Create a new consumer (electricity connection)
export const createConsumer = async (request: CreateRequest<Consumer>): Promise<ApiResponse<Consumer>> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 200));

    // Generate unique consumer number
    const nextId = Math.max(...mockConsumers.map(c => Number(c.id))) + 1;
    const consumerNumber = `CON-${String(nextId).padStart(6, '0')}`;
    const meterNumber = `MTR-2024-${String(nextId).padStart(3, '0')}`;

    const newConsumer: Consumer = {
      ...request.data,
      id: nextId,
      consumerNumber,
      meterNumber,
      created: new Date().toISOString(),
      totalBills: 0,
      totalAmountPaid: 0,
      outstandingAmount: 0
    };

    // Add to mock data (in real app, this would be handled by the API)
    mockConsumers.push(newConsumer);

    return {
      data: newConsumer,
      success: true,
      message: "Consumer connection created successfully",
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    throw new Error(`Failed to create consumer: ${error}`);
  }
};

// Update an existing consumer
export const updateConsumer = async (request: UpdateRequest<Consumer>): Promise<ApiResponse<Consumer>> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 150));

    const consumerIndex = mockConsumers.findIndex(c => c.id === request.id);

    if (consumerIndex === -1) {
      return {
        data: {} as Consumer,
        success: false,
        message: `Consumer with ID ${request.id} not found`,
        timestamp: new Date().toISOString()
      };
    }

    // Update consumer (in real app, this would be handled by the API)
    const updatedConsumer = {
      ...mockConsumers[consumerIndex],
      ...request.data,
      // Don't allow updating these protected fields
      id: mockConsumers[consumerIndex].id,
      consumerNumber: mockConsumers[consumerIndex].consumerNumber,
      meterNumber: mockConsumers[consumerIndex].meterNumber,
      created: mockConsumers[consumerIndex].created
    };

    mockConsumers[consumerIndex] = updatedConsumer;

    return {
      data: updatedConsumer,
      success: true,
      message: "Consumer updated successfully",
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    throw new Error(`Failed to update consumer: ${error}`);
  }
};

// Disconnect a consumer (similar to delete but changes status)
export const disconnectConsumer = async (request: DeleteRequest): Promise<ApiResponse<boolean>> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 100));

    const consumerIndex = mockConsumers.findIndex(c => c.id === request.id);

    if (consumerIndex === -1) {
      return {
        data: false,
        success: false,
        message: `Consumer with ID ${request.id} not found`,
        timestamp: new Date().toISOString()
      };
    }

    // Update status to disconnected instead of removing
    mockConsumers[consumerIndex].status = "disconnected";

    return {
      data: true,
      success: true,
      message: "Consumer connection disconnected successfully",
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    throw new Error(`Failed to disconnect consumer: ${error}`);
  }
};

// Search consumers by query (name, email, consumer number, meter number)
export const searchConsumers = async (query: string): Promise<PaginatedResponse<Consumer>> => {
  return fetchConsumers({ search: query });
};

// Get consumers by status
export const fetchConsumersByStatus = async (status: "active" | "inactive" | "suspended" | "disconnected"): Promise<PaginatedResponse<Consumer>> => {
  return fetchConsumers({ filters: { status } });
};

// Get consumers by tariff category
export const fetchConsumersByTariff = async (tariffCategory: "domestic" | "commercial" | "industrial" | "agricultural"): Promise<PaginatedResponse<Consumer>> => {
  return fetchConsumers({ filters: { tariffCategory } });
};

// Update consumer outstanding amount (for payment processing)
export const updateConsumerOutstanding = async (consumerNumber: string, amount: number): Promise<ApiResponse<Consumer>> => {
  try {
    const consumerIndex = mockConsumers.findIndex(c => c.consumerNumber === consumerNumber);

    if (consumerIndex === -1) {
      return {
        data: {} as Consumer,
        success: false,
        message: `Consumer with number ${consumerNumber} not found`,
        timestamp: new Date().toISOString()
      };
    }

    // Update outstanding amount
    mockConsumers[consumerIndex].outstandingAmount = amount;
    mockConsumers[consumerIndex].lastPaymentDate = new Date().toISOString();

    return {
      data: mockConsumers[consumerIndex],
      success: true,
      message: "Consumer outstanding amount updated",
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    throw new Error(`Failed to update consumer outstanding: ${error}`);
  }
};