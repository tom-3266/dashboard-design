import { useState, useEffect } from "react";
import { Search, X, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { fetchMenuItems } from "@/data/services/navigationService";
import { MenuItem } from "@/data/models/Navigation";

interface DashboardSidebarProps {
  activePage: string;
  onPageChange: (page: string) => void;
  userMode: "admin" | "customer" | "superadmin";
  isOpen: boolean;
  onClose: () => void;
}

export function DashboardSidebar({ activePage, onPageChange, userMode, isOpen, onClose }: DashboardSidebarProps) {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadMenuItems = async () => {
      try {
        setLoading(true);
        const response = await fetchMenuItems(userMode);
        if (response.success) {
          setMenuItems(response.data);
        }
      } catch (error) {
        console.error('Failed to load menu items:', error);
        setMenuItems([]); // Fallback to empty array
      } finally {
        setLoading(false);
      }
    };

    loadMenuItems();
  }, [userMode]);
  
  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={onClose} />
      )}
      
      {/* Sidebar */}
      <div className={`
        fixed lg:static inset-y-0 left-0 z-50 w-64 bg-card border-r border-border h-full flex flex-col
        transform transition-transform duration-200 ease-in-out lg:transform-none
        ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
      `}>
      {/* Logo */}
      <div className="p-4 lg:p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl text-foreground">
              {userMode === "admin" ? "Admin Panel" : "My Dashboard"}
            </span>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={onClose}
          >
            <X className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Search - Hide on mobile to save space */}
      <div className="p-4 border-b border-border hidden md:block">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
          <Input 
            placeholder="Search..." 
            className="pl-10 bg-input-background border-0"
          />
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {menuItems.map((item, index) => (
            <li key={index}>
              <Button
                variant={activePage === item.id ? "default" : "ghost"}
                className="w-full justify-start gap-3 h-11"
                onClick={() => onPageChange(item.id)}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </Button>
            </li>
          ))}
        </ul>
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
            <span className="text-primary-foreground">
              {userMode === "admin" ? "AD" : "JD"}
            </span>
          </div>
          <div className="flex-1">
            <p className="text-sm text-foreground">
              {userMode === "admin" ? "Admin User" : "John Doe"}
            </p>
            <p className="text-xs text-muted-foreground capitalize">{userMode}</p>
          </div>
        </div>
      </div>
    </div>
    </>
  );
}