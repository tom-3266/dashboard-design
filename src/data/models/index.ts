// Export all model types for easy importing throughout the application

// User-related types
export * from './User';

// Order-related types
export * from './Order';

// Financial-related types
export * from './Financial';

// System-related types
export * from './System';

// Navigation-related types
export * from './Navigation';

// Common utility types
export type ID = string | number;
export type DateString = string; // ISO date string
export type Timestamp = string; // ISO timestamp string

// API response wrapper types
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  errors?: string[];
  timestamp: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
  success: boolean;
  message?: string;
  timestamp: string;
}

// Generic CRUD operation types
export interface CreateRequest<T> {
  data: Omit<T, 'id' | 'created' | 'updated'>;
}

export interface UpdateRequest<T> {
  id: ID;
  data: Partial<Omit<T, 'id' | 'created'>>;
}

export interface DeleteRequest {
  id: ID;
}

export interface ListRequest {
  page?: number;
  limit?: number;
  search?: string;
  filters?: Record<string, any>;
  sort?: {
    field: string;
    direction: 'asc' | 'desc';
  };
}

// Error types
export interface ValidationError {
  field: string;
  message: string;
  code: string;
}

export interface ApiError {
  status: number;
  message: string;
  code: string;
  details?: ValidationError[];
  timestamp: string;
}