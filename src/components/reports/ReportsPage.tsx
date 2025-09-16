"use client";

import { useState } from "react";
import { FileText, Download, Calendar, Filter, BarChart3, PieChart, TrendingUp, Clock } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

// Mock reports data
const availableReports = [
  {
    id: 1,
    name: "System Performance Report",
    description: "Comprehensive system metrics and performance indicators",
    category: "system",
    icon: BarChart3,
    lastGenerated: "2024-01-15",
    format: "PDF",
    status: "ready"
  },
  {
    id: 2,
    name: "Admin Activity Summary",
    description: "Summary of all admin user activities and actions",
    category: "admin",
    icon: FileText,
    lastGenerated: "2024-01-14",
    format: "Excel",
    status: "ready"
  },
  {
    id: 3,
    name: "Security Audit Report",
    description: "Security assessment and audit findings",
    category: "security",
    icon: PieChart,
    lastGenerated: "2024-01-13",
    format: "PDF",
    status: "ready"
  },
  {
    id: 4,
    name: "Financial Analytics Report",
    description: "Revenue, expenses and financial KPIs analysis",
    category: "financial",
    icon: TrendingUp,
    lastGenerated: "2024-01-15",
    format: "Excel",
    status: "generating"
  },
  {
    id: 5,
    name: "User Management Report",
    description: "Admin user statistics and permission analysis",
    category: "admin",
    icon: FileText,
    lastGenerated: "2024-01-12",
    format: "PDF",
    status: "ready"
  },
];

const reportCategories = [
  { value: "all", label: "All Categories" },
  { value: "system", label: "System" },
  { value: "admin", label: "Administration" },
  { value: "security", label: "Security" },
  { value: "financial", label: "Financial" },
];

const getStatusBadge = (status: string) => {
  switch (status) {
    case "ready":
      return <Badge className="bg-green-500/10 text-green-500">Ready</Badge>;
    case "generating":
      return <Badge className="bg-yellow-500/10 text-yellow-500">Generating</Badge>;
    case "failed":
      return <Badge className="bg-red-500/10 text-red-500">Failed</Badge>;
    default:
      return <Badge variant="outline">{status}</Badge>;
  }
};

const getCategoryColor = (category: string) => {
  switch (category) {
    case "system":
      return "bg-blue-500/10 text-blue-500";
    case "admin":
      return "bg-purple-500/10 text-purple-500";
    case "security":
      return "bg-red-500/10 text-red-500";
    case "financial":
      return "bg-green-500/10 text-green-500";
    default:
      return "bg-gray-500/10 text-gray-500";
  }
};

export function ReportsPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedPeriod, setSelectedPeriod] = useState("last30days");

  const filteredReports = availableReports.filter(report =>
    selectedCategory === "all" || report.category === selectedCategory
  );

  const handleGenerateReport = (reportId: number) => {
    console.log(`Generating report ${reportId}`);
    // Here you would implement the actual report generation logic
  };

  const handleDownloadReport = (reportId: number) => {
    console.log(`Downloading report ${reportId}`);
    // Here you would implement the actual download logic
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-foreground">Reports & Analytics</h2>
          <p className="text-muted-foreground">Generate and manage system reports</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Calendar className="w-4 h-4 mr-2" />
            Schedule Report
          </Button>
          <Button>
            <FileText className="w-4 h-4 mr-2" />
            Custom Report
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {reportCategories.map((category) => (
                  <SelectItem key={category.value} value={category.value}>
                    {category.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="last7days">Last 7 Days</SelectItem>
                <SelectItem value="last30days">Last 30 Days</SelectItem>
                <SelectItem value="last90days">Last 90 Days</SelectItem>
                <SelectItem value="lastyear">Last Year</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Reports Grid */}
      <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
        {filteredReports.map((report) => (
          <Card key={report.id} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${getCategoryColor(report.category)}`}>
                    <report.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{report.name}</CardTitle>
                    <CardDescription className="mt-1">
                      {report.description}
                    </CardDescription>
                  </div>
                </div>
                {getStatusBadge(report.status)}
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    <span>Last generated: {new Date(report.lastGenerated).toLocaleDateString()}</span>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {report.format}
                  </Badge>
                </div>
              </div>

              <div className="flex gap-2">
                <Button
                  onClick={() => handleGenerateReport(report.id)}
                  disabled={report.status === "generating"}
                  className="flex-1"
                >
                  <FileText className="w-4 h-4 mr-2" />
                  {report.status === "generating" ? "Generating..." : "Generate"}
                </Button>
                <Button
                  variant="outline"
                  onClick={() => handleDownloadReport(report.id)}
                  disabled={report.status !== "ready"}
                >
                  <Download className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Report Summary Stats */}
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-blue-500/10">
                <FileText className="h-5 w-5 text-blue-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Reports</p>
                <p className="text-xl font-semibold">{availableReports.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-green-500/10">
                <Download className="h-5 w-5 text-green-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Ready to Download</p>
                <p className="text-xl font-semibold">
                  {availableReports.filter(r => r.status === 'ready').length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-yellow-500/10">
                <Clock className="h-5 w-5 text-yellow-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Generating</p>
                <p className="text-xl font-semibold">
                  {availableReports.filter(r => r.status === 'generating').length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-purple-500/10">
                <BarChart3 className="h-5 w-5 text-purple-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">This Month</p>
                <p className="text-xl font-semibold">24</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}