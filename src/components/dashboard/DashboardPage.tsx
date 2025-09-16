"use client";

import { StatsCards } from "./StatsCards";
import { RevenueChart } from "./RevenueChart";
import { RecentActivity } from "./RecentActivity";
import { QuickActions } from "./QuickActions";

export function DashboardPage() {
  return (
    <div className="space-y-4 lg:space-y-8">
      {/* Stats Cards */}
      <StatsCards />
      
      {/* Charts and Tables */}
      <div className="grid gap-4 lg:gap-6 grid-cols-1 lg:grid-cols-7">
        <RevenueChart />
        <QuickActions />
      </div>
      
      {/* Recent Activity */}
      <div className="grid gap-4 lg:gap-6 grid-cols-1">
        <RecentActivity />
      </div>
    </div>
  );
}