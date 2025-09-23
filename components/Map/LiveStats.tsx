"use client";

import { Card } from "@/components/ui/card";

export function LiveStats() {
  return (
    <div className="absolute top-4 left-1/2 transform -translate-x-1/2">
      <div className="flex space-x-4">
        <Card className="bg-white/90 backdrop-blur-sm p-3">
          <div className="text-center">
            <div className="text-2xl font-bold text-red-600">24</div>
            <div className="text-xs text-gray-600">Active Reports</div>
          </div>
        </Card>
        <Card className="bg-white/90 backdrop-blur-sm p-3">
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">18</div>
            <div className="text-xs text-gray-600">Verified</div>
          </div>
        </Card>
        <Card className="bg-white/90 backdrop-blur-sm p-3">
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-600">3</div>
            <div className="text-xs text-gray-600">High Priority</div>
          </div>
        </Card>
        <Card className="bg-white/90 backdrop-blur-sm p-3">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">98%</div>
            <div className="text-xs text-gray-600">System Health</div>
          </div>
        </Card>
      </div>
    </div>
  );
}
