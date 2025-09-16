"use client";

import { useState } from "react";
import { Activity, TrendingUp, Database, Users, BarChart3, PieChart, LineChart } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { LineChart as RechartsLineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";

// Mock analytics data
const systemMetrics = [
  { metric: "System Uptime", value: "99.9%", change: "+0.1%", trend: "up" },
  { metric: "Active Sessions", value: "1,247", change: "+12%", trend: "up" },
  { metric: "Database Performance", value: "95%", change: "-2%", trend: "down" },
  { metric: "Response Time", value: "120ms", change: "+5ms", trend: "down" },
];

const adminActivityData = [
  { month: "Jan", logins: 450, actions: 320 },
  { month: "Feb", logins: 520, actions: 380 },
  { month: "Mar", logins: 480, actions: 340 },
  { month: "Apr", logins: 600, actions: 420 },
  { month: "May", logins: 580, actions: 390 },
  { month: "Jun", logins: 650, actions: 480 },
];

const systemPerformanceData = [
  { time: "00:00", cpu: 45, memory: 62, disk: 35 },
  { time: "04:00", cpu: 32, memory: 58, disk: 33 },
  { time: "08:00", cpu: 67, memory: 71, disk: 42 },
  { time: "12:00", cpu: 89, memory: 85, disk: 67 },
  { time: "16:00", cpu: 78, memory: 79, disk: 58 },
  { time: "20:00", cpu: 56, memory: 65, disk: 45 },
];

const topAdminActions = [
  { action: "User Management", count: 156, percentage: 35 },
  { action: "Report Generation", count: 98, percentage: 22 },
  { action: "System Settings", count: 67, percentage: 15 },
  { action: "Data Export", count: 54, percentage: 12 },
  { action: "Security Config", count: 45, percentage: 10 },
  { action: "Other Actions", count: 26, percentage: 6 },
];

export function AdvancedAnalytics() {
  const [selectedPeriod, setSelectedPeriod] = useState("last30days");
  const [selectedMetric, setSelectedMetric] = useState("performance");

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-foreground">Advanced Analytics</h2>
          <p className="text-muted-foreground">Deep insights into system performance and admin activities</p>
        </div>
        <div className="flex gap-2">
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-40">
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
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {systemMetrics.map((metric, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-blue-500/10">
                    <Activity className="h-4 w-4 text-blue-500" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{metric.metric}</p>
                    <p className="text-2xl font-bold">{metric.value}</p>
                  </div>
                </div>
                <div className={`text-sm ${metric.trend === 'up' ? 'text-green-500' : 'text-red-500'}`}>
                  {metric.change}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
        {/* Admin Activity Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Admin Activity Trends
            </CardTitle>
            <CardDescription>
              Monthly admin logins and actions performed
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={adminActivityData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="logins" fill="#3b82f6" name="Logins" />
                <Bar dataKey="actions" fill="#10b981" name="Actions" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* System Performance Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              System Performance
            </CardTitle>
            <CardDescription>
              Real-time system resource utilization
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <RechartsLineChart data={systemPerformanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="cpu" stroke="#3b82f6" name="CPU %" />
                <Line type="monotone" dataKey="memory" stroke="#10b981" name="Memory %" />
                <Line type="monotone" dataKey="disk" stroke="#f59e0b" name="Disk %" />
              </RechartsLineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Admin Actions Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <PieChart className="h-5 w-5" />
            Top Admin Actions
          </CardTitle>
          <CardDescription>
            Most frequently performed administrative actions
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {topAdminActions.map((action, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-4 flex-1">
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-foreground truncate">
                      {action.action}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {action.count} times
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-32 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div
                        className="bg-blue-500 h-2 rounded-full"
                        style={{ width: `${action.percentage}%` }}
                      />
                    </div>
                    <span className="text-sm font-medium w-12 text-right">
                      {action.percentage}%
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Additional Insights */}
      <div className="grid gap-4 grid-cols-1 md:grid-cols-3">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-green-500/10">
                <TrendingUp className="h-5 w-5 text-green-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Peak Usage Time</p>
                <p className="text-lg font-semibold">2:00 PM - 4:00 PM</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-blue-500/10">
                <Database className="h-5 w-5 text-blue-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Database Size</p>
                <p className="text-lg font-semibold">2.4 GB</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-purple-500/10">
                <Activity className="h-5 w-5 text-purple-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Avg Response Time</p>
                <p className="text-lg font-semibold">120ms</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}