import { useState } from "react";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Bot,
  MapPin,
  Sparkles,
  BarChart3,
  Bell,
  Wrench,
  FileText,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  Building2,
} from "lucide-react";

interface NavItem {
  icon: React.ElementType;
  label: string;
  id: string;
}

const navItems: NavItem[] = [
  { icon: LayoutDashboard, label: "Dashboard", id: "dashboard" },
  { icon: Bot, label: "Robots", id: "robots" },
  { icon: MapPin, label: "Sites & Locations", id: "sites" },
  { icon: Sparkles, label: "Cleaning Operations", id: "operations" },
  { icon: BarChart3, label: "KPIs & Performance", id: "kpis" },
  { icon: Bell, label: "Alerts & Incidents", id: "alerts" },
  { icon: Wrench, label: "Maintenance", id: "maintenance" },
  { icon: FileText, label: "Reports", id: "reports" },
  { icon: ShieldCheck, label: "Compliance & Safety", id: "compliance" },
  { icon: Building2, label: "Add Organization", id: "organization" },
];

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function Sidebar({ activeTab, onTabChange }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 h-full bg-sidebar border-r border-sidebar-border transition-all duration-300 z-50 flex flex-col",
        collapsed ? "w-16" : "w-64"
      )}
    >
      {/* Logo */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-sidebar-border">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center animate-logo-glow p-1.5">
              <img src="/logo.png" alt="Logo" className="w-full h-full object-contain" />
            </div>  
            <span className="font-semibold text-sidebar-foreground">ALIX</span>
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1.5 rounded-md hover:bg-sidebar-accent transition-colors text-sidebar-foreground/70 hover:text-sidebar-foreground"
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-2 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group",
                isActive
                  ? "bg-sidebar-primary/20 text-sidebar-primary glow-primary"
                  : "text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent"
              )}
            >
              <Icon
                className={cn(
                  "w-5 h-5 flex-shrink-0 transition-colors",
                  isActive ? "text-sidebar-primary" : "group-hover:text-sidebar-foreground"
                )}
              />
              {!collapsed && (
                <span className="text-sm font-medium truncate">{item.label}</span>
              )}
              {isActive && !collapsed && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-sidebar-primary animate-pulse-glow" />
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      {!collapsed && (
        <div className="p-4 border-t border-sidebar-border">
          <div className="text-xs text-muted-foreground">
            Fleet Management v1.0
          </div>
        </div>
      )}
    </aside>
  );
}
