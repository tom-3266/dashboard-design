// System activity and logging interfaces

// Admin activity log entry
export interface AdminActivity {
  id: number | string;
  adminId: number;
  adminName: string;
  action: string;
  target?: string; // What was acted upon
  timestamp: string; // ISO date string
  status: "success" | "failed" | "pending";
  details?: string;
  ipAddress?: string;
  userAgent?: string;
}

// System health metrics
export interface SystemHealth {
  uptime: number; // in seconds
  uptimePercentage: string; // "99.9%"
  status: "healthy" | "degraded" | "down";
  lastChecked: string; // ISO date string
}

// Database health information
export interface DatabaseHealth {
  status: "optimal" | "warning" | "critical";
  connectionCount: number;
  queryResponseTime: number; // in milliseconds
  storageUsed: number; // in GB
  storageTotal: number; // in GB
  lastBackup: string; // ISO date string
}

// Security metrics
export interface SecurityMetrics {
  score: number; // out of 100
  lastSecurityScan: string; // ISO date string
  vulnerabilities: {
    critical: number;
    high: number;
    medium: number;
    low: number;
  };
  failedLoginAttempts: number;
  suspiciousActivities: number;
}

// Application settings
export interface AppSettings {
  id: string;
  key: string;
  value: string | number | boolean;
  type: "string" | "number" | "boolean" | "json";
  description?: string;
  category: "general" | "security" | "email" | "payment" | "ui";
  isPublic: boolean; // Can be accessed by frontend
  updatedAt: string;
  updatedBy: number; // Admin user ID
}

// Notification system
export interface Notification {
  id: string;
  type: "info" | "warning" | "error" | "success";
  title: string;
  message: string;
  userId?: number; // If null, it's a system-wide notification
  isRead: boolean;
  createdAt: string;
  expiresAt?: string;
  actionUrl?: string;
  actionLabel?: string;
}

// Database table schemas for reference
export interface SystemLogsTable {
  id: number; // Primary key, auto-increment
  level: "debug" | "info" | "warn" | "error" | "fatal"; // ENUM, NOT NULL
  message: string; // TEXT, NOT NULL
  component: string; // VARCHAR(100), NOT NULL (e.g., "auth", "database", "api")
  user_id?: number; // Foreign key to users.id, NULL for system logs
  session_id?: string; // VARCHAR(255), NULL
  ip_address?: string; // VARCHAR(45), NULL (supports IPv6)
  user_agent?: string; // TEXT, NULL
  request_id?: string; // VARCHAR(255), NULL for request tracing
  metadata?: string; // JSON, NULL for additional context
  created_at: Date; // TIMESTAMP, DEFAULT CURRENT_TIMESTAMP
}

export interface AdminActivitiesTable {
  id: number; // Primary key, auto-increment
  admin_user_id: number; // Foreign key to users.id
  action_type: string; // VARCHAR(100), NOT NULL
  resource_type?: string; // VARCHAR(100), NULL (e.g., "user", "order", "setting")
  resource_id?: string; // VARCHAR(255), NULL
  old_values?: string; // JSON, NULL - before state
  new_values?: string; // JSON, NULL - after state
  status: "success" | "failed" | "pending"; // ENUM, NOT NULL
  error_message?: string; // TEXT, NULL
  ip_address?: string; // VARCHAR(45), NULL
  user_agent?: string; // TEXT, NULL
  created_at: Date; // TIMESTAMP, DEFAULT CURRENT_TIMESTAMP
}

export interface SystemHealthTable {
  id: number; // Primary key, auto-increment
  service_name: string; // VARCHAR(100), NOT NULL
  status: "healthy" | "degraded" | "down"; // ENUM, NOT NULL
  response_time?: number; // INT, NULL (in milliseconds)
  error_rate?: number; // DECIMAL(5,2), NULL (percentage)
  uptime_percentage?: number; // DECIMAL(5,2), NULL
  last_incident_at?: Date; // TIMESTAMP, NULL
  metadata?: string; // JSON, NULL
  checked_at: Date; // TIMESTAMP, NOT NULL
  created_at: Date; // TIMESTAMP, DEFAULT CURRENT_TIMESTAMP
}

export interface AppSettingsTable {
  id: number; // Primary key, auto-increment
  setting_key: string; // VARCHAR(255), UNIQUE, NOT NULL
  setting_value: string; // TEXT, NOT NULL
  data_type: "string" | "number" | "boolean" | "json"; // ENUM, NOT NULL
  category: string; // VARCHAR(100), NOT NULL
  description?: string; // TEXT, NULL
  is_public: boolean; // BOOLEAN, DEFAULT FALSE
  is_encrypted: boolean; // BOOLEAN, DEFAULT FALSE
  updated_by: number; // Foreign key to users.id
  created_at: Date; // TIMESTAMP, DEFAULT CURRENT_TIMESTAMP
  updated_at: Date; // TIMESTAMP, DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
}

export interface NotificationsTable {
  id: number; // Primary key, auto-increment
  notification_id: string; // VARCHAR(255), UNIQUE, NOT NULL
  type: "info" | "warning" | "error" | "success"; // ENUM, NOT NULL
  title: string; // VARCHAR(255), NOT NULL
  message: string; // TEXT, NOT NULL
  user_id?: number; // Foreign key to users.id, NULL for system-wide
  is_read: boolean; // BOOLEAN, DEFAULT FALSE
  action_url?: string; // VARCHAR(500), NULL
  action_label?: string; // VARCHAR(100), NULL
  expires_at?: Date; // TIMESTAMP, NULL
  created_at: Date; // TIMESTAMP, DEFAULT CURRENT_TIMESTAMP
  read_at?: Date; // TIMESTAMP, NULL
}