"use client";

import { useState } from "react";
import { IndianRupee, TrendingUp, Zap, Calendar, Receipt, Activity, CreditCard, AlertCircle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";
import { formatDate } from "@/lib/date-utils";
import {
  getMonthlyBillAmountsChart,
  getMonthlyConsumptionChart,
  getRecentBillsForDashboard,
  getCustomerBillingStats,
  mockConsumerBillingHistory
} from "@/data/mock/consumerBillingHistory";
import { getCurrentActiveTariff, calculateBillFromTariff } from "@/data/mock/tariffs";

// Get billing data (defaulting to 2024)
const monthlyBillAmounts = getMonthlyBillAmountsChart(2024);
const monthlyConsumption = getMonthlyConsumptionChart(2024);
const recentBills = getRecentBillsForDashboard();
const billingStats = getCustomerBillingStats(2024);

// Helper function to get the latest meter reading from billing history
const getLatestMeterReading = () => {
  const sortedBills = [...mockConsumerBillingHistory].sort((a, b) => {
    const dateA = new Date(a.billDate);
    const dateB = new Date(b.billDate);
    return dateB.getTime() - dateA.getTime();
  });

  if (sortedBills.length > 0) {
    const latestBill = sortedBills[0];
    return {
      reading: latestBill.currentReading,
      date: latestBill.billingPeriod.month,
      billNumber: latestBill.billNumber
    };
  }

  return {
    reading: 5630,
    date: "December 2024",
    billNumber: "N/A"
  };
};

const customerStats = [
  {
    title: "Total Bills Paid",
    value: `₹${billingStats.totalPaid.toLocaleString()}`,
    change: "+8.2%",
    changeType: "increase" as const,
    icon: IndianRupee,
    period: "this year"
  },
  {
    title: "Bills This Month",
    value: billingStats.billsThisMonth.toString(),
    change: "On time",
    changeType: "neutral" as const,
    icon: Receipt,
    period: "current month"
  },
  {
    title: "Average Bill",
    value: `₹${Math.round(billingStats.averageBill).toLocaleString()}`,
    change: "-3.5%",
    changeType: "decrease" as const,
    icon: TrendingUp,
    period: "vs last year"
  },
  {
    title: "Total Consumption",
    value: `${billingStats.totalConsumption.toLocaleString()} kWh`,
    change: "+5.8%",
    changeType: "increase" as const,
    icon: Zap,
    period: "this year"
  },
];

const getStatusBadge = (status: string) => {
  switch (status) {
    case "paid":
      return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">Paid</Badge>;
    case "pending":
      return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300">Pending</Badge>;
    case "overdue":
      return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300">Overdue</Badge>;
    case "partial_paid":
      return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300">Partial</Badge>;
    default:
      return <Badge>{status}</Badge>;
  }
};

export function CustomerDashboard() {
  const [showPaymentDialog, setShowPaymentDialog] = useState(false);
  const [currentMeterReading, setCurrentMeterReading] = useState("");
  const [isCalculating, setIsCalculating] = useState(false);
  const [calculatedBill, setCalculatedBill] = useState<any>(null);

  // Get the latest meter reading data
  const latestMeterData = getLatestMeterReading();

  // Dynamic function to calculate bill based on current active tariffs
  const calculateBillFromReading = async () => {
    if (!currentMeterReading || isNaN(Number(currentMeterReading))) {
      alert("Please enter a valid meter reading");
      return;
    }

    setIsCalculating(true);

    // Simulate calculation delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    const reading = Number(currentMeterReading);
    const lastReading = latestMeterData.reading;
    const unitsConsumed = Math.max(0, reading - lastReading);

    if (unitsConsumed <= 0) {
      alert(`Current reading must be greater than last reading (${lastReading.toLocaleString()} kWh)`);
      setIsCalculating(false);
      return;
    }

    // Use dynamic tariff calculation
    const billCalculation = calculateBillFromTariff(unitsConsumed, "domestic");

    if (!billCalculation) {
      alert("Unable to calculate bill. Please try again.");
      setIsCalculating(false);
      return;
    }

    setCalculatedBill({
      unitsConsumed: billCalculation.unitsConsumed,
      energyCharges: billCalculation.energyCharges,
      fixedCharges: billCalculation.fixedCharges,
      meterRent: billCalculation.meterRent,
      electricityDuty: billCalculation.electricityDuty,
      serviceTax: billCalculation.serviceTax,
      totalAmount: billCalculation.totalAmount,
      currentReading: reading,
      previousReading: lastReading,
      tariffUsed: billCalculation.tariffUsed,
      previousReadingDate: latestMeterData.date
    });

    setIsCalculating(false);
  };

  return (
    <div className="space-y-4 lg:space-y-6">
      {/* Welcome Section */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl text-foreground">Welcome back, John!</h1>
          <p className="text-muted-foreground">
            Here's an overview of your electricity bills and consumption
          </p>
        </div>
      </div>

      {/* Pay Current Month Bill Section */}
      <Card className="border-l-4 border-l-blue-500">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="h-5 w-5 text-blue-600" />
            Pay Current Month Bill
          </CardTitle>
          <CardDescription>
            Enter your current meter reading to calculate and pay your bill
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
              <div className="lg:col-span-3 space-y-2">
                <Label htmlFor="meter-reading" className="text-sm font-medium">
                  Current Meter Reading (kWh)
                </Label>
                <Input
                  id="meter-reading"
                  type="number"
                  placeholder="Enter current reading"
                  value={currentMeterReading}
                  min={latestMeterData.reading + 1}
                  onChange={(e) => {
                    const value = e.target.value;
                    const numValue = Number(value);

                    // Allow empty input for user convenience
                    if (value === '') {
                      setCurrentMeterReading('');
                      return;
                    }

                    // Only allow numbers greater than last reading
                    if (!isNaN(numValue) && numValue > latestMeterData.reading) {
                      setCurrentMeterReading(value);
                    }
                  }}
                  className="w-full h-10"
                />
                <p className="text-xs text-muted-foreground">
                  Last reading: {latestMeterData.reading.toLocaleString()} kWh ({latestMeterData.date})
                </p>
              </div>
              <div className="flex items-start pt-6">
                <Button
                  onClick={calculateBillFromReading}
                  disabled={isCalculating || !currentMeterReading}
                  className="w-full h-10"
                  size="default"
                >
                  {isCalculating ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                      Calculating...
                    </>
                  ) : (
                    "Calculate Bill"
                  )}
                </Button>
              </div>
            </div>
          </div>

          {calculatedBill && (
            <div className="mt-6 p-4 bg-muted/50 rounded-lg">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-semibold flex items-center gap-2">
                  <Receipt className="h-4 w-4" />
                  Bill Calculation
                </h4>
                {calculatedBill.tariffUsed && (
                  <div className="text-xs text-muted-foreground">
                    Using {calculatedBill.tariffUsed.category} tariff {calculatedBill.tariffUsed.year}
                  </div>
                )}
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Units Consumed:</span>
                  <span className="float-right font-medium">{calculatedBill.unitsConsumed} kWh</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Energy Charges:</span>
                  <span className="float-right font-medium">₹{calculatedBill.energyCharges.toLocaleString()}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Fixed Charges:</span>
                  <span className="float-right font-medium">₹{calculatedBill.fixedCharges.toLocaleString()}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Meter Rent:</span>
                  <span className="float-right font-medium">₹{calculatedBill.meterRent.toLocaleString()}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Electricity Duty:</span>
                  <span className="float-right font-medium">₹{calculatedBill.electricityDuty.toLocaleString()}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Service Tax:</span>
                  <span className="float-right font-medium">₹{calculatedBill.serviceTax.toLocaleString()}</span>
                </div>
                <div className="col-span-2 border-t pt-2 mt-2">
                  <span className="text-lg font-semibold">Total Amount:</span>
                  <span className="float-right text-lg font-bold text-green-600">
                    ₹{calculatedBill.totalAmount.toLocaleString()}
                  </span>
                </div>
              </div>
              <div className="mt-4 flex gap-2">
                <Button onClick={() => setShowPaymentDialog(true)} className="flex-1">
                  <CreditCard className="h-4 w-4 mr-2" />
                  Pay Now
                </Button>
                <Button variant="outline" onClick={() => setCalculatedBill(null)}>
                  Clear
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Stats Cards */}
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {customerStats.map((stat, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm text-muted-foreground">
                {stat.title}
              </CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-xl lg:text-2xl text-foreground">{stat.value}</div>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                {stat.changeType === "increase" && (
                  <TrendingUp className="h-3 w-3 text-green-500" />
                )}
                {stat.changeType === "decrease" && (
                  <TrendingUp className="h-3 w-3 text-red-500 rotate-180" />
                )}
                <span
                  className={
                    stat.changeType === "increase" 
                      ? "text-green-500" 
                      : stat.changeType === "decrease"
                      ? "text-red-500"
                      : "text-muted-foreground"
                  }
                >
                  {stat.change}
                </span>
                <span>{stat.period}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid gap-4 lg:gap-6 grid-cols-1 lg:grid-cols-2">
        {/* Bill Amounts Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Monthly Bill Amounts</CardTitle>
            <CardDescription>
              Your electricity bill amounts over the last 12 months
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyBillAmounts}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis
                  dataKey="month"
                  className="text-muted-foreground"
                  tick={{ fontSize: 12 }}
                />
                <YAxis
                  className="text-muted-foreground"
                  tick={{ fontSize: 12 }}
                  tickFormatter={(value) => `₹${(value/1000).toFixed(1)}k`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '6px'
                  }}
                  formatter={(value: number) => [`₹${value.toLocaleString()}`, 'Bill Amount']}
                />
                <Line
                  type="monotone"
                  dataKey="amount"
                  stroke="hsl(var(--chart-1))"
                  strokeWidth={2}
                  dot={{ fill: 'hsl(var(--chart-1))' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Consumption Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Monthly Consumption</CardTitle>
            <CardDescription>
              Electricity consumption in kWh each month
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyConsumption}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis
                  dataKey="month"
                  className="text-muted-foreground"
                  tick={{ fontSize: 12 }}
                />
                <YAxis
                  className="text-muted-foreground"
                  tick={{ fontSize: 12 }}
                  tickFormatter={(value) => `${value} kWh`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '6px'
                  }}
                  formatter={(value: number) => [`${value} kWh`, 'Consumption']}
                />
                <Bar
                  dataKey="consumption"
                  fill="hsl(var(--chart-2))"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Bills */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Bills</CardTitle>
          <CardDescription>
            Your latest electricity bills and their status
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Bill Number</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead className="hidden sm:table-cell">Period</TableHead>
                  <TableHead className="hidden md:table-cell">Units</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentBills.map((bill) => (
                  <TableRow key={bill.id}>
                    <TableCell className="text-sm text-muted-foreground">{bill.id}</TableCell>
                    <TableCell className="text-sm">
                      {formatDate(bill.date)}
                    </TableCell>
                    <TableCell className="hidden sm:table-cell text-sm text-muted-foreground">
                      {bill.period}
                    </TableCell>
                    <TableCell className="hidden md:table-cell text-sm">
                      {bill.units} kWh
                    </TableCell>
                    <TableCell className="text-sm">₹{bill.amount.toLocaleString()}</TableCell>
                    <TableCell>{getStatusBadge(bill.status)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Payment Dialog */}
      <Dialog open={showPaymentDialog} onOpenChange={setShowPaymentDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Pay Electricity Bill</DialogTitle>
            <DialogDescription>
              Complete your payment for the calculated bill amount
            </DialogDescription>
          </DialogHeader>
          {calculatedBill && (
            <div className="space-y-4">
              <div className="p-4 bg-muted/50 rounded-lg">
                <div className="flex justify-between items-center">
                  <span className="font-medium">Total Amount:</span>
                  <span className="text-xl font-bold text-green-600">
                    ₹{calculatedBill.totalAmount.toLocaleString()}
                  </span>
                </div>
                <div className="text-sm text-muted-foreground mt-1">
                  {calculatedBill.unitsConsumed} kWh consumed
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="payment-method">Payment Method</Label>
                <Select defaultValue="upi">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="upi">UPI</SelectItem>
                    <SelectItem value="card">Credit/Debit Card</SelectItem>
                    <SelectItem value="netbanking">Net Banking</SelectItem>
                    <SelectItem value="wallet">Digital Wallet</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-start space-x-2">
                <AlertCircle className="h-4 w-4 text-amber-500 mt-0.5" />
                <div className="text-sm text-muted-foreground">
                  This is a demo payment. No actual transaction will be processed.
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowPaymentDialog(false)}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                alert("Payment successful! (Demo mode)");
                setShowPaymentDialog(false);
                setCalculatedBill(null);
                setCurrentMeterReading("");
              }}
            >
              <CreditCard className="h-4 w-4 mr-2" />
              Pay Now
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}