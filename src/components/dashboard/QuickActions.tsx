"use client";

import { UserPlus, Download, Upload, Settings, FileText, Users } from "lucide-react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const actions = [
  {
    title: "Add New Customer",
    description: "Register a new electricity consumer",
    icon: UserPlus,
    color: "bg-blue-500",
    action: "add-customer",
  },
  {
    title: "Export Data",
    description: "Download your reports",
    icon: Download,
    color: "bg-green-500",
  },
  {
    title: "Import Data",
    description: "Upload customer data",
    icon: Upload,
    color: "bg-purple-500",
  },
  {
    title: "Generate Report",
    description: "Create monthly report",
    icon: FileText,
    color: "bg-orange-500",
  },
  {
    title: "Manage Users",
    description: "Add or edit team members",
    icon: Users,
    color: "bg-pink-500",
  },
  {
    title: "Settings",
    description: "Configure your dashboard",
    icon: Settings,
    color: "bg-gray-500",
  },
];

export function QuickActions() {
  const router = useRouter();

  const handleActionClick = (action: any) => {
    if (action.action === "add-customer") {
      router.push("/admin/add-customer");
    }
    // Add other action handlers here as needed
  };

  return (
    <Card className="lg:col-span-3">
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
        <CardDescription>
          Common tasks and shortcuts
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-3">
          {actions.map((action, index) => (
            <Button
              key={index}
              variant="ghost"
              className="h-auto p-3 justify-start gap-3"
              onClick={() => handleActionClick(action)}
            >
              <div className={`w-8 h-8 rounded-lg ${action.color} flex items-center justify-center`}>
                <action.icon className="w-4 h-4 text-white" />
              </div>
              <div className="text-left">
                <div className="text-sm">{action.title}</div>
                <div className="text-xs text-muted-foreground">{action.description}</div>
              </div>
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}