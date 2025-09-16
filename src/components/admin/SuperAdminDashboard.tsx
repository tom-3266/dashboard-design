"use client";

import { Activity, Users, Database, Shield, TrendingUp, TrendingDown } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type ChangeType = "increase" | "decrease" | "stable";

const systemStats = [
  {
    title: "Total Admin Users",
    value: "12",
    change: "+2",
    changeType: "increase" as ChangeType,
    icon: Users,
  },
  {
    title: "System Uptime",
    value: "99.9%",
    change: "+0.1%",
    changeType: "increase" as ChangeType,
    icon: Activity,
  },
  {
    title: "Database Health",
    value: "Optimal",
    change: "Stable",
    changeType: "stable" as ChangeType,
    icon: Database,
  },
  {
    title: "Security Score",
    value: "98/100",
    change: "+3",
    changeType: "increase" as ChangeType,
    icon: Shield,
  },
];

const recentAdminActivity = [
  {
    admin: "John Smith",
    action: "Created new admin user",
    target: "Alice Johnson",
    timestamp: "2024-01-15 14:30",
    status: "completed"
  },
  {
    admin: "Sarah Wilson",
    action: "Generated monthly report",
    target: "Revenue Analysis",
    timestamp: "2024-01-15 13:45",
    status: "completed"
  },
  {
    admin: "Mike Brown",
    action: "Updated system settings",
    target: "Email Configuration",
    timestamp: "2024-01-15 12:20",
    status: "completed"
  },
  {
    admin: "Lisa Davis",
    action: "Exported user data",
    target: "Customer Analytics",
    timestamp: "2024-01-15 11:15",
    status: "completed"
  },
];

export function SuperAdminDashboard() {
  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-foreground">System Overview</h2>
        <p className="text-muted-foreground mt-2">
          Monitor system health, admin activity, and manage platform administration.
        </p>
      </div>

      {/* System Stats Cards */}
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {systemStats.map((stat, index) => (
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
                {stat.changeType === "increase" ? (
                  <TrendingUp className="h-3 w-3 text-green-500" />
                ) : stat.changeType === "decrease" ? (
                  <TrendingDown className="h-3 w-3 text-red-500" />
                ) : stat.changeType === "stable" ? (
                  <Activity className="h-3 w-3 text-blue-500" />
                ) : null}
                <span
                  className={
                    stat.changeType === "increase"
                      ? "text-green-500"
                      : stat.changeType === "decrease"
                      ? "text-red-500"
                      : "text-blue-500"
                  }
                >
                  {stat.change}
                </span>
                <span>
                  {stat.changeType === "stable" ? "status" : "from last month"}
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Admin Activity */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Recent Admin Activity</CardTitle>
          <p className="text-sm text-muted-foreground">
            Latest actions performed by admin users
          </p>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentAdminActivity.map((activity, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 rounded-lg border bg-card/50"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-foreground">
                      {activity.admin}
                    </span>
                    <span className="text-muted-foreground">
                      {activity.action}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-sm text-muted-foreground">
                      Target: {activity.target}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      • {activity.timestamp}
                    </span>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 rounded-full bg-green-500"></div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-2 rounded-lg bg-blue-500/10">
                <Users className="h-6 w-6 text-blue-500" />
              </div>
              <div>
                <h3 className="font-semibold">Manage Admins</h3>
                <p className="text-sm text-muted-foreground">
                  Add, edit, or remove admin users
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-2 rounded-lg bg-green-500/10">
                <Activity className="h-6 w-6 text-green-500" />
              </div>
              <div>
                <h3 className="font-semibold">System Analytics</h3>
                <p className="text-sm text-muted-foreground">
                  View detailed system metrics
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-2 rounded-lg bg-purple-500/10">
                <Database className="h-6 w-6 text-purple-500" />
              </div>
              <div>
                <h3 className="font-semibold">Generate Reports</h3>
                <p className="text-sm text-muted-foreground">
                  Create system and business reports
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}