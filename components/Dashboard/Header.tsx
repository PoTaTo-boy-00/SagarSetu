"use client";

import { useAuth } from "@/context/AuthContext";
import { Bell, User, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function Header() {
  const { user, logout } = useAuth();

  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6">
      <div>
        <h2 className="text-xl font-semibold text-slate-800">Sagar Setu</h2>
        <p className="text-sm text-slate-600">
          Real-time coastal disaster monitoring and alert management platform
        </p>
      </div>

      <div className="flex items-center space-x-4">
        <div className="relative">
          <Bell className="w-6 h-6 text-slate-600" />
          <Badge className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-1.5">
            3
          </Badge>
        </div>

        <div className="flex items-center space-x-2">
          <User className="w-6 h-6 text-slate-600" />
          <div className="text-sm">
            <div className="font-medium">{user?.name}</div>
            <div className="text-slate-500 capitalize">
              {user?.role} • {user?.organization}
            </div>
          </div>
        </div>

        <Button
          variant="ghost"
          size="sm"
          onClick={logout}
          className="text-slate-600 hover:text-slate-800"
        >
          <LogOut className="w-4 h-4" />
        </Button>
      </div>
    </header>
  );
}
