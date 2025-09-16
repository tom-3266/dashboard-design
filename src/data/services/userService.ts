import { AdminUser, UserRole, PermissionType } from "@/data/models/User";
import { SystemStats, AdminActivity } from "@/data/models/System";
import { ApiResponse, PaginatedResponse, ListRequest, CreateRequest, UpdateRequest, DeleteRequest } from "@/data/models";
import {
  mockAdminUsers,
  mockSystemStats,
  mockAdminActivity,
  userStats,
  getAdminUsers,
  getAdminUserById,
  getRecentAdminActivity,
  getSystemStats,
  userHasPermission
} from "@/data/mock/users";

/**
 * User Service - Handles all user and admin-related data operations
 * This service layer abstracts data access and can be easily replaced with real API calls
 */

// Get all admin users with optional filtering and pagination
export const fetchAdminUsers = async (request?: ListRequest & {
  role?: "admin" | "superadmin";
  status?: "active" | "inactive";
}): Promise<PaginatedResponse<AdminUser>> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 100));

    const result = getAdminUsers({
      role: request?.role,
      status: request?.status,
      search: request?.search,
      page: request?.page,
      limit: request?.limit
    });

    return {
      data: result.users,
      pagination: result.pagination,
      success: true,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    throw new Error(`Failed to fetch admin users: ${error}`);
  }
};

// Get a single admin user by ID
export const fetchAdminUserById = async (id: number | string): Promise<ApiResponse<AdminUser>> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 50));

    const user = getAdminUserById(id);

    if (!user) {
      return {
        data: {} as AdminUser,
        success: false,
        message: `User with ID ${id} not found`,
        timestamp: new Date().toISOString()
      };
    }

    return {
      data: user,
      success: true,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    throw new Error(`Failed to fetch admin user: ${error}`);
  }
};

// Get user statistics
export const fetchUserStats = async (): Promise<ApiResponse<typeof userStats>> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 75));

    return {
      data: userStats,
      success: true,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    throw new Error(`Failed to fetch user statistics: ${error}`);
  }
};

// Get system statistics
export const fetchSystemStats = async (): Promise<ApiResponse<SystemStats[]>> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 80));

    const stats = getSystemStats();

    return {
      data: stats,
      success: true,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    throw new Error(`Failed to fetch system statistics: ${error}`);
  }
};

// Get recent admin activity
export const fetchAdminActivity = async (limit: number = 5): Promise<ApiResponse<AdminActivity[]>> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 90));

    const activity = getRecentAdminActivity(limit);

    return {
      data: activity,
      success: true,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    throw new Error(`Failed to fetch admin activity: ${error}`);
  }
};

// Create a new admin user
export const createAdminUser = async (request: CreateRequest<AdminUser>): Promise<ApiResponse<AdminUser>> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 200));

    // Check if email already exists
    const existingUser = mockAdminUsers.find(u => u.email === request.data.email);
    if (existingUser) {
      return {
        data: {} as AdminUser,
        success: false,
        message: "A user with this email already exists",
        timestamp: new Date().toISOString()
      };
    }

    const newUser: AdminUser = {
      ...request.data,
      id: Math.max(...mockAdminUsers.map(u => Number(u.id))) + 1,
      created: new Date().toISOString(),
      status: "active"
    };

    // Add to mock data (in real app, this would be handled by the API)
    mockAdminUsers.push(newUser);

    return {
      data: newUser,
      success: true,
      message: "Admin user created successfully",
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    throw new Error(`Failed to create admin user: ${error}`);
  }
};

// Update an existing admin user
export const updateAdminUser = async (request: UpdateRequest<AdminUser>): Promise<ApiResponse<AdminUser>> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 150));

    const userIndex = mockAdminUsers.findIndex(u => u.id === request.id);

    if (userIndex === -1) {
      return {
        data: {} as AdminUser,
        success: false,
        message: `User with ID ${request.id} not found`,
        timestamp: new Date().toISOString()
      };
    }

    // Update user (in real app, this would be handled by the API)
    const updatedUser = {
      ...mockAdminUsers[userIndex],
      ...request.data,
      // Don't allow updating these fields
      id: mockAdminUsers[userIndex].id,
      created: mockAdminUsers[userIndex].created
    };

    mockAdminUsers[userIndex] = updatedUser;

    return {
      data: updatedUser,
      success: true,
      message: "Admin user updated successfully",
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    throw new Error(`Failed to update admin user: ${error}`);
  }
};

// Delete an admin user
export const deleteAdminUser = async (request: DeleteRequest): Promise<ApiResponse<boolean>> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 100));

    const userIndex = mockAdminUsers.findIndex(u => u.id === request.id);

    if (userIndex === -1) {
      return {
        data: false,
        success: false,
        message: `User with ID ${request.id} not found`,
        timestamp: new Date().toISOString()
      };
    }

    // Remove user (in real app, this would be handled by the API)
    mockAdminUsers.splice(userIndex, 1);

    return {
      data: true,
      success: true,
      message: "Admin user deleted successfully",
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    throw new Error(`Failed to delete admin user: ${error}`);
  }
};

// Check user permissions
export const checkUserPermission = async (
  userId: number | string,
  permission: PermissionType
): Promise<ApiResponse<boolean>> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 30));

    const hasPermission = userHasPermission(userId, permission);

    return {
      data: hasPermission,
      success: true,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    throw new Error(`Failed to check user permission: ${error}`);
  }
};

// Update user permissions
export const updateUserPermissions = async (
  userId: number | string,
  permissions: PermissionType[]
): Promise<ApiResponse<AdminUser>> => {
  return updateAdminUser({ id: userId, data: { permissions } });
};

// Update user status
export const updateUserStatus = async (
  userId: number | string,
  status: "active" | "inactive" | "suspended"
): Promise<ApiResponse<AdminUser>> => {
  return updateAdminUser({ id: userId, data: { status } });
};

// Search admin users
export const searchAdminUsers = async (query: string): Promise<PaginatedResponse<AdminUser>> => {
  return fetchAdminUsers({ search: query });
};

// Get users by role
export const fetchUsersByRole = async (role: "admin" | "superadmin"): Promise<PaginatedResponse<AdminUser>> => {
  return fetchAdminUsers({ role });
};

// Log admin activity
export const logAdminActivity = async (activity: Omit<AdminActivity, 'id' | 'timestamp'>): Promise<ApiResponse<AdminActivity>> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 75));

    const newActivity: AdminActivity = {
      ...activity,
      id: String(mockAdminActivity.length + 1),
      timestamp: new Date().toISOString()
    };

    // Add to mock data (in real app, this would be handled by the API)
    mockAdminActivity.unshift(newActivity);

    return {
      data: newActivity,
      success: true,
      message: "Activity logged successfully",
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    throw new Error(`Failed to log admin activity: ${error}`);
  }
};