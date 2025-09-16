import { MenuItem, NavigationConfig } from "@/data/models/Navigation";
import { ApiResponse } from "@/data/models";
import {
  adminMenuItems,
  customerMenuItems,
  superAdminMenuItems,
  navigationConfigs,
  getMenuItemsForRole,
  getDefaultPageForRole,
  isPageAllowedForRole
} from "@/data/mock/navigation";

/**
 * Navigation Service - Handles all navigation and menu-related data operations
 * This service layer abstracts data access and can be easily replaced with real API calls
 */

// Get menu items for a specific user role
export const fetchMenuItems = async (
  userRole: "admin" | "customer" | "superadmin"
): Promise<ApiResponse<MenuItem[]>> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 50));

    const menuItems = getMenuItemsForRole(userRole);

    return {
      data: menuItems,
      success: true,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    throw new Error(`Failed to fetch menu items: ${error}`);
  }
};

// Get navigation configuration for a user role
export const fetchNavigationConfig = async (
  userRole: "admin" | "customer" | "superadmin"
): Promise<ApiResponse<NavigationConfig>> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 40));

    const config = navigationConfigs[userRole];

    return {
      data: config,
      success: true,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    throw new Error(`Failed to fetch navigation config: ${error}`);
  }
};

// Get default page for a user role
export const fetchDefaultPage = async (
  userRole: "admin" | "customer" | "superadmin"
): Promise<ApiResponse<string>> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 20));

    const defaultPage = getDefaultPageForRole(userRole);

    return {
      data: defaultPage,
      success: true,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    throw new Error(`Failed to fetch default page: ${error}`);
  }
};

// Check if a page is allowed for a user role
export const checkPageAccess = async (
  userRole: "admin" | "customer" | "superadmin",
  page: string
): Promise<ApiResponse<boolean>> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 25));

    const isAllowed = isPageAllowedForRole(userRole, page);

    return {
      data: isAllowed,
      success: true,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    throw new Error(`Failed to check page access: ${error}`);
  }
};

// Get all navigation configurations
export const fetchAllNavigationConfigs = async (): Promise<ApiResponse<typeof navigationConfigs>> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 60));

    return {
      data: navigationConfigs,
      success: true,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    throw new Error(`Failed to fetch navigation configurations: ${error}`);
  }
};

// Update user's navigation preferences (for future use)
export const updateNavigationPreferences = async (
  userId: number | string,
  preferences: {
    pinnedItems?: string[];
    hiddenItems?: string[];
    customOrder?: { [key: string]: number };
  }
): Promise<ApiResponse<boolean>> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 100));

    // In a real implementation, this would save user preferences to the database
    // For now, just return success

    return {
      data: true,
      success: true,
      message: "Navigation preferences updated successfully",
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    throw new Error(`Failed to update navigation preferences: ${error}`);
  }
};

// Get user's navigation preferences (for future use)
export const fetchNavigationPreferences = async (
  userId: number | string
): Promise<ApiResponse<{
  pinnedItems: string[];
  hiddenItems: string[];
  customOrder: { [key: string]: number };
}>> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 70));

    // In a real implementation, this would fetch user preferences from the database
    // For now, return default preferences

    const defaultPreferences = {
      pinnedItems: [],
      hiddenItems: [],
      customOrder: {}
    };

    return {
      data: defaultPreferences,
      success: true,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    throw new Error(`Failed to fetch navigation preferences: ${error}`);
  }
};

// Validate navigation route
export const validateNavigationRoute = async (
  userRole: "admin" | "customer" | "superadmin",
  route: string
): Promise<ApiResponse<{
  isValid: boolean;
  redirectTo?: string;
  reason?: string;
}>> => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 30));

    const config = navigationConfigs[userRole];
    const isValid = config.allowedPages.includes(route);

    if (!isValid) {
      return {
        data: {
          isValid: false,
          redirectTo: config.defaultPage,
          reason: `Route '${route}' is not allowed for role '${userRole}'`
        },
        success: true,
        timestamp: new Date().toISOString()
      };
    }

    return {
      data: { isValid: true },
      success: true,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    throw new Error(`Failed to validate navigation route: ${error}`);
  }
};