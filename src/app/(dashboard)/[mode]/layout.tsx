"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { DashboardSidebar } from "@/components/dashboard/DashboardSidebar";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";

export default function ModeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const params = useParams();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const mode = params?.mode as "admin" | "customer" | "superadmin";
  const activePage = (params?.page as string) || "dashboard";

  // Validate mode
  if (mode !== "admin" && mode !== "customer" && mode !== "superadmin") {
    return null;
  }

  const handlePageChange = (page: string) => {
    router.push(`/${mode}/${page}`);
    setSidebarOpen(false);
  };

  const handleUserModeChange = (newMode: "admin" | "customer" | "superadmin") => {
    router.push(`/${newMode}/dashboard`);
  };

  return (
    <div className="flex h-screen bg-background text-foreground">
      {/* Sidebar */}
      <DashboardSidebar
        activePage={activePage}
        onPageChange={handlePageChange}
        userMode={mode}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <DashboardHeader
          onMenuClick={() => setSidebarOpen(true)}
          userMode={mode}
          onUserModeChange={handleUserModeChange}
        />

        {/* Page Content */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-muted/20">
          <div className="container mx-auto px-4 lg:px-6 py-4 lg:py-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}