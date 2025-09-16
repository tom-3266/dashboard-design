import { notFound } from "next/navigation";
import { DashboardPage } from "@/components/dashboard/DashboardPage";
import { CustomersPage } from "@/components/customers/CustomersPage";
import { CustomerDashboard } from "@/components/customers/CustomerDashboard";
import { SuperAdminDashboard } from "@/components/admin/SuperAdminDashboard";
import { UserManagementPage } from "@/components/admin/UserManagementPage";
import { TariffManagementPage } from "@/components/admin/TariffManagementPage";
import { AddCustomerPage } from "@/components/admin/AddCustomerPage";
import { ReportsPage } from "@/components/reports/ReportsPage";
import { AdvancedAnalytics } from "@/components/admin/AdvancedAnalytics";
import { BillsAndReadingsPage } from "@/components/consumer/BillsAndReadingsPage";
import { CustomerProfilePage } from "@/components/customer/CustomerProfilePage";
import { ComingSoonPage } from "@/components/ui/ComingSoonPage";

interface PageProps {
  params: Promise<{
    mode: string;
    page: string;
  }>;
}

const adminPages = {
  dashboard: DashboardPage,
  consumers: CustomersPage,
  "add-customer": AddCustomerPage,
  payments: () => <ComingSoonPage title="Payment Processing" description="Advanced payment management and processing tools for administrators" estimatedTime="Q1 2025" />,
  analytics: () => <ComingSoonPage title="Admin Analytics" description="Comprehensive analytics and insights for electricity billing management" estimatedTime="Coming Soon" />,
  reports: () => <ComingSoonPage title="Reports & Export" description="Generate detailed billing reports and export data in various formats" estimatedTime="Coming Soon" />,
  settings: () => <ComingSoonPage title="Admin Settings" description="System configuration and administrative settings panel" estimatedTime="Coming Soon" />,
};

const customerPages = {
  dashboard: CustomerDashboard,
  consumption: () => <ComingSoonPage title="My Consumption" description="Detailed analysis of your electricity consumption patterns and usage trends" estimatedTime="Coming Soon" />,
  "bills-readings": BillsAndReadingsPage,
  payments: () => <ComingSoonPage title="Payment History" description="View your payment history, download receipts, and manage payment methods" estimatedTime="Coming Soon" />,
  profile: CustomerProfilePage,
  settings: () => <ComingSoonPage title="Account Settings" description="Manage your account settings, notifications, and privacy preferences" estimatedTime="Coming Soon" />,
};

const superAdminPages = {
  dashboard: SuperAdminDashboard,
  analytics: AdvancedAnalytics,
  tariffs: TariffManagementPage,
  reports: ReportsPage,
  users: UserManagementPage,
  settings: () => <ComingSoonPage title="System Settings" description="Advanced system configuration, security settings, and platform management" estimatedTime="Coming Soon" />,
};

export default async function DynamicPage({ params }: PageProps) {
  const { mode, page } = await params;

  // Validate mode
  if (mode !== "admin" && mode !== "customer" && mode !== "superadmin") {
    notFound();
  }

  // Get the appropriate page component
  const pages = mode === "admin"
    ? adminPages
    : mode === "customer"
    ? customerPages
    : superAdminPages;
  const PageComponent = pages[page as keyof typeof pages];

  if (!PageComponent) {
    notFound();
  }

  return <PageComponent />;
}