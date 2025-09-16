import { Customer } from "@/data/models/User";
import { ApiResponse, PaginatedResponse, ListRequest, CreateRequest, UpdateRequest, DeleteRequest } from "@/data/models";
import { mockCustomers, customerStats, getCustomers, getCustomerById } from "@/data/mock/customers";

/**
 * Customer Service - Handles all customer-related data operations
 * This service layer abstracts data access and can be easily replaced with real API calls
 */

// Get all customers with optional filtering and pagination
export const fetchCustomers = async (request?: ListRequest): Promise<PaginatedResponse<Customer>> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 100));

    const result = getCustomers({
      search: request?.search,
      status: request?.filters?.status,
      page: request?.page,
      limit: request?.limit
    });

    return {
      data: result.customers,
      pagination: result.pagination,
      success: true,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    throw new Error(`Failed to fetch customers: ${error}`);
  }
};

// Get a single customer by ID
export const fetchCustomerById = async (id: string | number): Promise<ApiResponse<Customer>> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 50));

    const customer = getCustomerById(id);

    if (!customer) {
      return {
        data: {} as Customer,
        success: false,
        message: `Customer with ID ${id} not found`,
        timestamp: new Date().toISOString()
      };
    }

    return {
      data: customer,
      success: true,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    throw new Error(`Failed to fetch customer: ${error}`);
  }
};

// Get customer statistics
export const fetchCustomerStats = async (): Promise<ApiResponse<typeof customerStats>> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 75));

    return {
      data: customerStats,
      success: true,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    throw new Error(`Failed to fetch customer statistics: ${error}`);
  }
};

// Create a new customer
export const createCustomer = async (request: CreateRequest<Customer>): Promise<ApiResponse<Customer>> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 200));

    // In a real implementation, this would make an API call
    const newCustomer: Customer = {
      ...request.data,
      id: Math.max(...mockCustomers.map(c => Number(c.id))) + 1,
      created: new Date().toISOString(),
      totalOrders: 0,
      totalSpent: 0
    };

    // Add to mock data (in real app, this would be handled by the API)
    mockCustomers.push(newCustomer);

    return {
      data: newCustomer,
      success: true,
      message: "Customer created successfully",
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    throw new Error(`Failed to create customer: ${error}`);
  }
};

// Update an existing customer
export const updateCustomer = async (request: UpdateRequest<Customer>): Promise<ApiResponse<Customer>> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 150));

    const customerIndex = mockCustomers.findIndex(c => c.id === request.id);

    if (customerIndex === -1) {
      return {
        data: {} as Customer,
        success: false,
        message: `Customer with ID ${request.id} not found`,
        timestamp: new Date().toISOString()
      };
    }

    // Update customer (in real app, this would be handled by the API)
    const updatedCustomer = {
      ...mockCustomers[customerIndex],
      ...request.data,
      // Don't allow updating these fields
      id: mockCustomers[customerIndex].id,
      created: mockCustomers[customerIndex].created
    };

    mockCustomers[customerIndex] = updatedCustomer;

    return {
      data: updatedCustomer,
      success: true,
      message: "Customer updated successfully",
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    throw new Error(`Failed to update customer: ${error}`);
  }
};

// Delete a customer
export const deleteCustomer = async (request: DeleteRequest): Promise<ApiResponse<boolean>> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 100));

    const customerIndex = mockCustomers.findIndex(c => c.id === request.id);

    if (customerIndex === -1) {
      return {
        data: false,
        success: false,
        message: `Customer with ID ${request.id} not found`,
        timestamp: new Date().toISOString()
      };
    }

    // Remove customer (in real app, this would be handled by the API)
    mockCustomers.splice(customerIndex, 1);

    return {
      data: true,
      success: true,
      message: "Customer deleted successfully",
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    throw new Error(`Failed to delete customer: ${error}`);
  }
};

// Search customers by query
export const searchCustomers = async (query: string): Promise<PaginatedResponse<Customer>> => {
  return fetchCustomers({ search: query });
};

// Get customers by status
export const fetchCustomersByStatus = async (status: "active" | "inactive"): Promise<PaginatedResponse<Customer>> => {
  return fetchCustomers({ filters: { status } });
};