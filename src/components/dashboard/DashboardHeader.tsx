import { Bell, Search, Settings, ChevronDown, Menu, LogOut, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface DashboardHeaderProps {
  onMenuClick: () => void;
  userMode: "admin" | "customer" | "superadmin";
  onUserModeChange: (mode: "admin" | "customer" | "superadmin") => void;
}

export function DashboardHeader({ onMenuClick, userMode, onUserModeChange }: DashboardHeaderProps) {
  return (
    <header className="h-16 border-b border-border bg-card flex items-center justify-between px-4 lg:px-6">
      <div className="flex items-center gap-4">
        {/* Mobile Menu Button */}
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          onClick={onMenuClick}
        >
          <Menu className="w-5 h-5" />
        </Button>
        
        <div className="hidden sm:block">
          <h1 className="text-xl lg:text-2xl text-foreground">
            {userMode === "admin"
              ? "Admin Dashboard"
              : userMode === "customer"
              ? "My Dashboard"
              : "Super Admin Dashboard"}
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-2 lg:gap-4">
        {/* Search - Hidden on mobile */}
        <div className="relative hidden lg:block">
          <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
          <Input 
            placeholder="Search anything..." 
            className="pl-10 w-60 xl:w-80 bg-input-background border-0"
          />
        </div>

        {/* User Mode Switcher */}
        <Select value={userMode} onValueChange={onUserModeChange}>
          <SelectTrigger className="w-32 hidden sm:flex">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="admin">Admin</SelectItem>
            <SelectItem value="customer">Customer</SelectItem>
            <SelectItem value="superadmin">Super Admin</SelectItem>
          </SelectContent>
        </Select>

        {/* Notifications */}
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="w-5 h-5" />
          <Badge className="absolute -top-1 -right-1 w-5 h-5 rounded-full p-0 flex items-center justify-center text-xs">
            3
          </Badge>
        </Button>

        {/* Settings - Hidden on small screens */}
        <Button variant="ghost" size="icon" className="hidden md:flex">
          <Settings className="w-5 h-5" />
        </Button>

        {/* User Menu */}
        <div className="flex items-center gap-2">
          <Avatar className="w-8 h-8">
            <AvatarImage src="/avatar.jpg" />
            <AvatarFallback>{userMode === "admin" ? "AD" : "JD"}</AvatarFallback>
          </Avatar>
          <Button variant="ghost" size="sm" className="gap-1 hidden sm:flex">
            <span className="hidden lg:block">
              {userMode === "admin" ? "Admin User" : "John Doe"}
            </span>
            <ChevronDown className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </header>
  );
}