import { Customer } from "@/data/models/User";

// Mock customer data extracted from CustomersPage.tsx
export const mockCustomers: Customer[] = [
  {
    id: 1,
    name: "Alice Johnson",
    email: "alice@example.com",
    phone: "+1 (555) 123-4567",
    location: "New York, NY",
    joinDate: "2024-01-15",
    status: "active",
    totalOrders: 12,
    totalSpent: 2450.00,
    lastOrder: "2024-01-10",
    created: "2024-01-15",
    lastLogin: "2024-01-14"
  },
  {
    id: 2,
    name: "Bob Smith",
    email: "bob@example.com",
    phone: "+1 (555) 234-5678",
    location: "Los Angeles, CA",
    joinDate: "2024-02-20",
    status: "active",
    totalOrders: 8,
    totalSpent: 1890.50,
    lastOrder: "2024-01-08",
    created: "2024-02-20",
    lastLogin: "2024-01-13"
  },
  {
    id: 3,
    name: "Carol Williams",
    email: "carol@example.com",
    phone: "+1 (555) 345-6789",
    location: "Chicago, IL",
    joinDate: "2024-01-05",
    status: "inactive",
    totalOrders: 15,
    totalSpent: 3200.75,
    lastOrder: "2023-12-20",
    created: "2024-01-05",
    lastLogin: "2023-12-15"
  },
  {
    id: 4,
    name: "David Brown",
    email: "david@example.com",
    phone: "+1 (555) 456-7890",
    location: "Houston, TX",
    joinDate: "2024-03-10",
    status: "active",
    totalOrders: 6,
    totalSpent: 1245.25,
    lastOrder: "2024-01-12",
    created: "2024-03-10",
    lastLogin: "2024-01-15"
  },
  {
    id: 5,
    name: "Emma Davis",
    email: "emma@example.com",
    phone: "+1 (555) 567-8901",
    location: "Phoenix, AZ",
    joinDate: "2024-02-14",
    status: "active",
    totalOrders: 9,
    totalSpent: 2100.00,
    lastOrder: "2024-01-09",
    created: "2024-02-14",
    lastLogin: "2024-01-12"
  },
  {
    id: 6,
    name: "Frank Miller",
    email: "frank@example.com",
    phone: "+1 (555) 678-9012",
    location: "Philadelphia, PA",
    joinDate: "2023-11-20",
    status: "inactive",
    totalOrders: 22,
    totalSpent: 4567.89,
    lastOrder: "2023-12-18",
    created: "2023-11-20",
    lastLogin: "2023-12-10"
  },
  {
    id: 7,
    name: "Grace Wilson",
    email: "grace@example.com",
    phone: "+1 (555) 789-0123",
    location: "San Antonio, TX",
    joinDate: "2024-01-28",
    status: "active",
    totalOrders: 4,
    totalSpent: 890.50,
    lastOrder: "2024-01-11",
    created: "2024-01-28",
    lastLogin: "2024-01-14"
  },
  {
    id: 8,
    name: "Henry Taylor",
    email: "henry@example.com",
    phone: "+1 (555) 890-1234",
    location: "San Diego, CA",
    joinDate: "2024-03-05",
    status: "active",
    totalOrders: 7,
    totalSpent: 1650.75,
    lastOrder: "2024-01-13",
    created: "2024-03-05",
    lastLogin: "2024-01-15"
  }
];

// Customer statistics summary
export const customerStats = {
  total: mockCustomers.length,
  active: mockCustomers.filter(c => c.status === "active").length,
  inactive: mockCustomers.filter(c => c.status === "inactive").length,
  totalRevenue: mockCustomers.reduce((sum, c) => sum + c.totalSpent, 0),
  averageOrderValue: mockCustomers.reduce((sum, c) => sum + c.totalSpent, 0) /
                    mockCustomers.reduce((sum, c) => sum + c.totalOrders, 0),
  totalOrders: mockCustomers.reduce((sum, c) => sum + c.totalOrders, 0)
};

// Get customers with pagination and filtering
export const getCustomers = (filters?: {
  search?: string;
  status?: "active" | "inactive";
  page?: number;
  limit?: number;
}) => {
  let filteredCustomers = [...mockCustomers];

  // Apply search filter
  if (filters?.search) {
    const searchLower = filters.search.toLowerCase();
    filteredCustomers = filteredCustomers.filter(customer =>
      customer.name.toLowerCase().includes(searchLower) ||
      customer.email.toLowerCase().includes(searchLower) ||
      customer.location?.toLowerCase().includes(searchLower)
    );
  }

  // Apply status filter
  if (filters?.status) {
    filteredCustomers = filteredCustomers.filter(customer =>
      customer.status === filters.status
    );
  }

  // Apply pagination
  const page = filters?.page || 1;
  const limit = filters?.limit || 10;
  const startIndex = (page - 1) * limit;
  const paginatedCustomers = filteredCustomers.slice(startIndex, startIndex + limit);

  return {
    customers: paginatedCustomers,
    pagination: {
      page,
      limit,
      total: filteredCustomers.length,
      totalPages: Math.ceil(filteredCustomers.length / limit),
      hasNext: startIndex + limit < filteredCustomers.length,
      hasPrev: page > 1
    }
  };
};

// Get customer by ID
export const getCustomerById = (id: number | string): Customer | undefined => {
  return mockCustomers.find(customer => customer.id === id);
};