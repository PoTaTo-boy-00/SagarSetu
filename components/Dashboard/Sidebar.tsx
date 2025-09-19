"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";
import {
  Map,
  FileText,
  AlertTriangle,
  BarChart3,
  Activity,
  Settings,
  Waves,
  Shield,
  MessageCircle,
  ChevronLeft, // ADDED: Icon for the toggle button
} from "lucide-react";

// For better organization, you could move this array to a separate file.
const navigationItems = [
  {
    id: "map",
    label: "Live Map Dashboard",
    icon: Map,
    requiredRole: "analyst",
  },
  {
    id: "reports",
    label: "Report Management",
    icon: FileText,
    requiredRole: "analyst",
  },
  {
    id: "alerts",
    label: "Alert Triage",
    icon: AlertTriangle,
    requiredRole: "manager",
  },
  {
    id: "analytics",
    label: "Analytics & Intelligence",
    icon: BarChart3,
    requiredRole: "analyst",
  },
  // {
  //   id: "ai-assistant",
  //   label: "AI Assistant",
  //   icon: MessageCircle,
  //   requiredRole: "analyst",
  // },
  {
    id: "health",
    label: "System Health",
    icon: Activity,
    requiredRole: "analyst",
  },
  {
    id: "admin",
    label: "Administration",
    icon: Settings,
    requiredRole: "admin",
  },
];

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const { hasPermission } = useAuth();
  // CHANGED: Default state is now false (expanded) for better initial view.
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    // REMOVED: onMouseEnter and onMouseLeave events are no longer needed.
    <div
      className={cn(
        "relative bg-slate-900 text-white flex flex-col transition-all duration-300 ease-in-out",
        isCollapsed ? "w-20" : "w-64" // Adjusted width for better spacing
      )}
    >
      {/* ADDED: Manual toggle button for accessibility and user control */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute -right-3 top-8 z-10 p-1 bg-slate-800 hover:bg-slate-700 rounded-full text-white"
        aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
      >
        <ChevronLeft
          className={cn(
            "w-4 h-4 transition-transform duration-300",
            isCollapsed && "rotate-180"
          )}
        />
      </button>

      {/* This header is now uncommented and active */}
      <div className="p-4 border-b border-slate-700 flex items-center h-20">
        <div
          className={cn("p-2 bg-blue-600 rounded-lg", isCollapsed && "mx-auto")}
        >
          <Waves className="w-6 h-6" />
        </div>
        {!isCollapsed && (
          <div className="ml-3">
            <h1 className="text-lg font-bold whitespace-nowrap">Sagar Setu</h1>
          </div>
        )}
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {navigationItems.map((item) => {
          if (!hasPermission(item.requiredRole)) return null;

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "w-full flex items-center py-2.5 rounded-lg text-left transition-colors group relative",
                isCollapsed ? "justify-center" : "px-3 space-x-3",
                activeTab === item.id
                  ? "bg-blue-600 text-white"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              )}
              title={isCollapsed ? item.label : undefined}
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              {!isCollapsed && (
                <span className="text-sm font-medium">{item.label}</span>
              )}
              {isCollapsed && (
                <div className="absolute left-full ml-2 px-2 py-1 bg-slate-800 text-white text-sm rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap z-50">
                  {item.label}
                </div>
              )}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-700">
        <div
          className={cn(
            "flex items-center text-xs text-slate-400",
            isCollapsed ? "justify-center" : "space-x-2"
          )}
        >
          <Shield className="w-4 h-4 text-green-500 flex-shrink-0" />
          {!isCollapsed && <span>System Active</span>}
        </div>
      </div>
    </div>
  );
}
