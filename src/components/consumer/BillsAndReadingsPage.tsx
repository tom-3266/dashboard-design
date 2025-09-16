"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Receipt, Calendar, Zap, Filter, Search, FileText, IndianRupee } from "lucide-react";
import { mockConsumerBillingHistory, getFilteredBillingHistory, getAvailableYears, getMonthsData } from "@/data/mock/consumerBillingHistory";

interface BillDetailsModalProps {
  bill: any;
  isOpen: boolean;
  onClose: () => void;
}

function BillDetailsModal({ bill, isOpen, onClose }: BillDetailsModalProps) {
  if (!bill) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Receipt className="h-5 w-5" />
            Bill Details - {bill.billNumber}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Bill Header */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-lg">
            <div>
              <h3 className="font-semibold text-lg mb-3">Bill Information</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Bill Number:</span>
                  <span className="font-medium">{bill.billNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Consumer Number:</span>
                  <span className="font-medium">{bill.consumerNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Billing Period:</span>
                  <span className="font-medium">{bill.billingPeriod.month}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Bill Date:</span>
                  <span className="font-medium">{new Date(bill.billDate).toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Due Date:</span>
                  <span className="font-medium">{new Date(bill.dueDate).toLocaleDateString()}</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-3">Meter Reading</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Previous Reading:</span>
                  <span className="font-medium">{bill.previousReading.toLocaleString()} kWh</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Current Reading:</span>
                  <span className="font-medium">{bill.currentReading.toLocaleString()} kWh</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Units Consumed:</span>
                  <span className="font-medium text-blue-600">{bill.unitsConsumed} kWh</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Status:</span>
                  <Badge
                    variant={bill.status === "paid" ? "default" : bill.status === "pending" ? "secondary" : "destructive"}
                    className="ml-2"
                  >
                    {bill.status.charAt(0).toUpperCase() + bill.status.slice(1)}
                  </Badge>
                </div>
              </div>
            </div>
          </div>

          {/* Charges Breakdown */}
          <div>
            <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
              <IndianRupee className="h-5 w-5" />
              Charges Breakdown
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card>
                <CardContent className="p-4">
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span>Energy Charges:</span>
                      <span className="font-medium">₹{bill.energyCharges.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Fixed Charges:</span>
                      <span className="font-medium">₹{bill.fixedCharges.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Meter Rent:</span>
                      <span className="font-medium">₹{bill.meterRent.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Electricity Duty:</span>
                      <span className="font-medium">₹{bill.electricityDuty.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Service Tax:</span>
                      <span className="font-medium">₹{bill.serviceTax.toLocaleString()}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="space-y-3">
                    <div className="flex justify-between text-lg font-semibold">
                      <span>Total Amount:</span>
                      <span className="text-blue-600">₹{bill.totalAmount.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Paid Amount:</span>
                      <span className="font-medium text-green-600">₹{bill.paidAmount.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Balance Amount:</span>
                      <span className={`font-medium ${bill.balanceAmount > 0 ? 'text-red-600' : 'text-green-600'}`}>
                        ₹{bill.balanceAmount.toLocaleString()}
                      </span>
                    </div>
                    {bill.rebateAmount > 0 && (
                      <div className="flex justify-between">
                        <span>Rebate Amount:</span>
                        <span className="font-medium text-green-600">₹{bill.rebateAmount.toLocaleString()}</span>
                      </div>
                    )}
                    {bill.latePaymentCharges > 0 && (
                      <div className="flex justify-between">
                        <span>Late Payment Charges:</span>
                        <span className="font-medium text-red-600">₹{bill.latePaymentCharges.toLocaleString()}</span>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function BillsAndReadingsPage() {
  const [selectedYear, setSelectedYear] = useState<string>("2024");
  const [selectedMonth, setSelectedMonth] = useState<string>("all");
  const [selectedStatus, setSelectedStatus] = useState<string>("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBill, setSelectedBill] = useState<any>(null);
  const [showBillModal, setShowBillModal] = useState(false);

  const availableYears = getAvailableYears();
  const monthsData = getMonthsData();

  const filteredBills = getFilteredBillingHistory({
    year: selectedYear && selectedYear !== "all" ? parseInt(selectedYear) : undefined,
    month: selectedMonth && selectedMonth !== "all" ? parseInt(selectedMonth) : undefined,
    status: selectedStatus && selectedStatus !== "all" ? selectedStatus as any : undefined
  }).filter(bill =>
    searchTerm === "" ||
    bill.billNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    bill.month.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleBillClick = (bill: any) => {
    setSelectedBill(bill);
    setShowBillModal(true);
  };

  const clearFilters = () => {
    setSelectedYear("all");
    setSelectedMonth("all");
    setSelectedStatus("all");
    setSearchTerm("");
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "paid": return "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400";
      case "pending": return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400";
      case "overdue": return "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400";
      default: return "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400";
    }
  };

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Bills & Readings</h1>
        <p className="text-muted-foreground">
          View your electricity bills and meter readings history
        </p>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Filters
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search bills..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Year</label>
              <Select value={selectedYear} onValueChange={setSelectedYear}>
                <SelectTrigger>
                  <SelectValue placeholder="All Years" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Years</SelectItem>
                  {availableYears.map(year => (
                    <SelectItem key={year} value={year.toString()}>{year}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Month</label>
              <Select value={selectedMonth} onValueChange={setSelectedMonth}>
                <SelectTrigger>
                  <SelectValue placeholder="All Months" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Months</SelectItem>
                  {monthsData.map(month => (
                    <SelectItem key={month.value} value={month.value.toString()}>{month.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Status</label>
              <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                <SelectTrigger>
                  <SelectValue placeholder="All Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="paid">Paid</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="overdue">Overdue</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2 flex items-end">
              <Button variant="outline" onClick={clearFilters} className="w-full">
                Clear Filters
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Bills Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Receipt className="h-5 w-5" />
              Billing History ({filteredBills.length} bills)
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Bill Number</TableHead>
                  <TableHead>Period</TableHead>
                  <TableHead>Reading</TableHead>
                  <TableHead>Consumption</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Due Date</TableHead>
                  <TableHead>Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredBills.map((bill) => (
                  <TableRow
                    key={bill.id}
                    className="cursor-pointer hover:bg-muted/50"
                    onClick={() => handleBillClick(bill)}
                  >
                    <TableCell className="font-medium">{bill.billNumber}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        {bill.month} {bill.year}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <div>{bill.currentReading.toLocaleString()} kWh</div>
                        <div className="text-muted-foreground text-xs">
                          Prev: {bill.previousReading.toLocaleString()} kWh
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Zap className="h-4 w-4 text-blue-500" />
                        <span className="font-medium">{bill.unitsConsumed} kWh</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="font-medium">₹{bill.totalAmount.toLocaleString()}</div>
                      {bill.balanceAmount > 0 && (
                        <div className="text-xs text-red-600">
                          Due: ₹{bill.balanceAmount.toLocaleString()}
                        </div>
                      )}
                    </TableCell>
                    <TableCell>
                      <Badge className={getStatusColor(bill.status)}>
                        {bill.status.charAt(0).toUpperCase() + bill.status.slice(1)}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        {new Date(bill.dueDate).toLocaleDateString()}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Button variant="outline" size="sm" className="flex items-center gap-1">
                        <FileText className="h-3 w-3" />
                        View
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {filteredBills.length === 0 && (
            <div className="text-center py-8">
              <Receipt className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">No bills found</h3>
              <p className="text-muted-foreground">
                Try adjusting your filters or search terms.
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Bill Details Modal */}
      <BillDetailsModal
        bill={selectedBill}
        isOpen={showBillModal}
        onClose={() => setShowBillModal(false)}
      />
    </div>
  );
}