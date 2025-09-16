"use client";

import { useState, useMemo } from "react";
import { Calendar, Filter, Download, UserPlus, Search } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { formatDate, formatCurrency, calculateDaysAgo } from "@/lib/date-utils";

// Mock customer data
const customers = [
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
    lastOrder: "2024-01-10"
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
    lastOrder: "2024-01-08"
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
    lastOrder: "2023-12-20"
  },
  {
    id: 4,
    name: "David Brown",
    email: "david@example.com",
    phone: "+1 (555) 456-7890",
    location: "Houston, TX",
    joinDate: "2024-03-10",
    status: "active",
    totalOrders: 5,
    totalSpent: 890.25,
    lastOrder: "2024-01-12"
  },
  {
    id: 5,
    name: "Emma Davis",
    email: "emma@example.com",
    phone: "+1 (555) 567-8901",
    location: "Phoenix, AZ",
    joinDate: "2024-02-28",
    status: "active",
    totalOrders: 9,
    totalSpent: 1650.00,
    lastOrder: "2024-01-14"
  },
  {
    id: 6,
    name: "Frank Miller",
    email: "frank@example.com",
    phone: "+1 (555) 678-9012",
    location: "Philadelphia, PA",
    joinDate: "2023-12-15",
    status: "active",
    totalOrders: 22,
    totalSpent: 4100.90,
    lastOrder: "2024-01-11"
  },
  {
    id: 7,
    name: "Grace Wilson",
    email: "grace@example.com",
    phone: "+1 (555) 789-0123",
    location: "San Antonio, TX",
    joinDate: "2023-11-08",
    status: "inactive",
    totalOrders: 18,
    totalSpent: 3450.60,
    lastOrder: "2023-12-25"
  },
  {
    id: 8,
    name: "Henry Garcia",
    email: "henry@example.com",
    phone: "+1 (555) 890-1234",
    location: "San Diego, CA",
    joinDate: "2024-01-22",
    status: "active",
    totalOrders: 7,
    totalSpent: 1320.40,
    lastOrder: "2024-01-13"
  }
];

const getStatusBadge = (status: string) => {
  switch (status) {
    case "active":
      return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">Active</Badge>;
    case "inactive":
      return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300">Inactive</Badge>;
    default:
      return <Badge>{status}</Badge>;
  }
};

export function CustomersPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedYear, setSelectedYear] = useState("2024");
  const [selectedMonth, setSelectedMonth] = useState("all");
  const [selectedPeriod, setSelectedPeriod] = useState("all");

  const years = ["2023", "2024"];
  const months = [
    { value: "all", label: "All Months" },
    { value: "01", label: "January" },
    { value: "02", label: "February" },
    { value: "03", label: "March" },
    { value: "04", label: "April" },
    { value: "05", label: "May" },
    { value: "06", label: "June" },
    { value: "07", label: "July" },
    { value: "08", label: "August" },
    { value: "09", label: "September" },
    { value: "10", label: "October" },
    { value: "11", label: "November" },
    { value: "12", label: "December" },
  ];

  const periods = [
    { value: "all", label: "All Time" },
    { value: "last7days", label: "Last 7 Days" },
    { value: "last30days", label: "Last 30 Days" },
    { value: "last90days", label: "Last 90 Days" },
    { value: "thisyear", label: "This Year" },
    { value: "lastyear", label: "Last Year" },
  ];

  const filteredCustomers = useMemo(() => {
    return customers.filter(customer => {
      // Search filter
      const matchesSearch = customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          customer.location.toLowerCase().includes(searchTerm.toLowerCase());

      // Year filter
      const customerYear = new Date(customer.joinDate).getFullYear().toString();
      const matchesYear = selectedYear === "all" || customerYear === selectedYear;

      // Month filter
      const customerMonth = new Date(customer.joinDate).getMonth() + 1;
      const customerMonthStr = customerMonth.toString().padStart(2, '0');
      const matchesMonth = selectedMonth === "all" || customerMonthStr === selectedMonth;

      // Period filter (simplified logic)
      let matchesPeriod = true;
      if (selectedPeriod !== "all") {
        const diffDays = calculateDaysAgo(customer.joinDate);

        switch (selectedPeriod) {
          case "last7days":
            matchesPeriod = diffDays <= 7;
            break;
          case "last30days":
            matchesPeriod = diffDays <= 30;
            break;
          case "last90days":
            matchesPeriod = diffDays <= 90;
            break;
          case "thisyear":
            matchesPeriod = new Date(customer.joinDate).getFullYear() === new Date().getFullYear();
            break;
          case "lastyear":
            matchesPeriod = new Date(customer.joinDate).getFullYear() === new Date().getFullYear() - 1;
            break;
          default:
            matchesPeriod = true;
        }
      }

      return matchesSearch && matchesYear && matchesMonth && matchesPeriod;
    });
  }, [searchTerm, selectedYear, selectedMonth, selectedPeriod]);

  return (
    <div className="space-y-4 lg:space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl text-foreground">Customers</h1>
          <p className="text-muted-foreground">
            Manage and view your customer base
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2 text-sm">
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">Export</span>
          </Button>
          <Button className="gap-2 text-sm">
            <UserPlus className="w-4 h-4" />
            <span className="hidden sm:inline">Add Customer</span>
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="w-5 h-5" />
            Filters
          </CardTitle>
          <CardDescription>
            Filter customers by date range and search criteria
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-5">
            {/* Search */}
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search customers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Year */}
            <Select value={selectedYear} onValueChange={setSelectedYear}>
              <SelectTrigger>
                <SelectValue placeholder="Select year" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Years</SelectItem>
                {years.map((year) => (
                  <SelectItem key={year} value={year}>
                    {year}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Month */}
            <Select value={selectedMonth} onValueChange={setSelectedMonth}>
              <SelectTrigger>
                <SelectValue placeholder="Select month" />
              </SelectTrigger>
              <SelectContent>
                {months.map((month) => (
                  <SelectItem key={month.value} value={month.value}>
                    {month.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Period */}
            <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
              <SelectTrigger>
                <SelectValue placeholder="Select period" />
              </SelectTrigger>
              <SelectContent>
                {periods.map((period) => (
                  <SelectItem key={period.value} value={period.value}>
                    {period.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Clear Filters */}
            <Button 
              variant="outline" 
              onClick={() => {
                setSearchTerm("");
                setSelectedYear("2024");
                setSelectedMonth("all");
                setSelectedPeriod("all");
              }}
            >
              Clear Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Results Summary */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">
                Showing {filteredCustomers.length} customers
              </span>
            </div>
            <div className="text-sm text-muted-foreground">
              Total value: {formatCurrency(filteredCustomers.reduce((sum, customer) => sum + customer.totalSpent, 0))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Customer List */}
      <Card>
        <CardHeader>
          <CardTitle>Customer List</CardTitle>
          <CardDescription>
            Complete list of customers based on your filters
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Customer</TableHead>
                  <TableHead className="hidden sm:table-cell">Contact</TableHead>
                  <TableHead className="hidden md:table-cell">Join Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="hidden lg:table-cell">Orders</TableHead>
                  <TableHead>Total Spent</TableHead>
                  <TableHead className="hidden md:table-cell">Last Order</TableHead>
                </TableRow>
              </TableHeader>
            <TableBody>
              {filteredCustomers.map((customer) => (
                <TableRow key={customer.id}>
                  <TableCell className="flex items-center gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${customer.name}`} />
                      <AvatarFallback>
                        {customer.name.split(" ").map(n => n[0]).join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="text-sm">{customer.name}</div>
                      <div className="text-xs text-muted-foreground">{customer.location}</div>
                    </div>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <div className="text-sm">{customer.email}</div>
                    <div className="text-xs text-muted-foreground">{customer.phone}</div>
                  </TableCell>
                  <TableCell className="hidden md:table-cell text-sm text-muted-foreground">
                    {formatDate(customer.joinDate)}
                  </TableCell>
                  <TableCell>{getStatusBadge(customer.status)}</TableCell>
                  <TableCell className="hidden lg:table-cell text-sm">{customer.totalOrders}</TableCell>
                  <TableCell className="text-sm">{formatCurrency(customer.totalSpent)}</TableCell>
                  <TableCell className="hidden md:table-cell text-sm text-muted-foreground">
                    {formatDate(customer.lastOrder)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}