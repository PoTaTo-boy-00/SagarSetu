"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  X,
  MapPin,
  Clock,
  User,
  Camera,
  Satellite,
  BarChart3,
} from "lucide-react";

interface Report {
  id: string;
  type: string;
  location: string;
  reporter: string;
  trustScore: number;
  timestamp: string;
  status: "pending" | "verified" | "rejected";
  severity: "low" | "medium" | "high";
  description: string;
  hasPhoto: boolean;
  coordinates: [number, number];
}

interface ReportDetailsProps {
  report: Report;
  onClose: () => void;
}

export function ReportDetails({ report, onClose }: ReportDetailsProps) {
  return (
    <Card className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-semibold">Report Details</h3>
        <Button variant="ghost" size="sm" onClick={onClose}>
          <X className="w-4 h-4" />
        </Button>
      </div>

      <div className="space-y-6">
        {/* Basic Information */}
        <div>
          <h4 className="font-medium mb-3 flex items-center">
            <BarChart3 className="w-4 h-4 mr-2" />
            Basic Information
          </h4>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-gray-600">Report ID:</span>
              <div className="font-medium">{report.id}</div>
            </div>
            <div>
              <span className="text-gray-600">Hazard Type:</span>
              <div className="font-medium">{report.type}</div>
            </div>
            <div>
              <span className="text-gray-600">Severity:</span>
              <Badge
                className={
                  report.severity === "high"
                    ? "bg-red-50 text-red-600"
                    : report.severity === "medium"
                    ? "bg-yellow-50 text-yellow-600"
                    : "bg-green-50 text-green-600"
                }
              >
                {report.severity.toUpperCase()}
              </Badge>
            </div>
            <div>
              <span className="text-gray-600">Status:</span>
              <Badge
                className={
                  report.status === "verified"
                    ? "bg-green-50 text-green-600"
                    : report.status === "rejected"
                    ? "bg-red-50 text-red-600"
                    : "bg-yellow-50 text-yellow-600"
                }
              >
                {report.status.toUpperCase()}
              </Badge>
            </div>
          </div>
        </div>

        {/* Location & Time */}
        <div>
          <h4 className="font-medium mb-3 flex items-center">
            <MapPin className="w-4 h-4 mr-2" />
            Location & Time
          </h4>
          <div className="space-y-2 text-sm">
            <div>
              <span className="text-gray-600">Location:</span>
              <div className="font-medium">{report.location}</div>
            </div>
            <div>
              <span className="text-gray-600">Coordinates:</span>
              <div className="font-medium">
                {report.coordinates[0]}, {report.coordinates[1]}
              </div>
            </div>
            <div className="flex items-center space-x-1">
              <Clock className="w-4 h-4 text-gray-500" />
              <span className="text-gray-600">Reported:</span>
              <span className="font-medium">{report.timestamp}</span>
            </div>
          </div>
        </div>

        {/* Reporter Information */}
        <div>
          <h4 className="font-medium mb-3 flex items-center">
            <User className="w-4 h-4 mr-2" />
            Reporter Information
          </h4>
          <div className="space-y-2 text-sm">
            <div>
              <span className="text-gray-600">Name:</span>
              <div className="font-medium">{report.reporter}</div>
            </div>
            <div>
              <span className="text-gray-600">Trust Score:</span>
              <div className="font-medium">{report.trustScore}%</div>
            </div>
            <div className="flex items-center space-x-2">
              {report.hasPhoto && (
                <div className="flex items-center space-x-1 text-blue-600">
                  <Camera className="w-4 h-4" />
                  <span>Photo attached</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Description */}
        <div>
          <h4 className="font-medium mb-3">Description</h4>
          <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded">
            {report.description}
          </p>
        </div>

        {/* Photo Preview */}
        {report.hasPhoto && (
          <div>
            <h4 className="font-medium mb-3 flex items-center">
              <Camera className="w-4 h-4 mr-2" />
              Attached Photo
            </h4>
            <div className="bg-gray-100 rounded-lg h-48 flex items-center justify-center">
              <div className="text-center text-gray-500">
                <Camera className="w-8 h-8 mx-auto mb-2" />
                <p>Photo preview would appear here</p>
              </div>
            </div>
          </div>
        )}

        {/* Cross-validation Data */}
        <div>
          <h4 className="font-medium mb-3 flex items-center">
            <Satellite className="w-4 h-4 mr-2" />
            Cross-validation Data
          </h4>
          <div className="space-y-3 text-sm">
            <div className="bg-blue-50 p-3 rounded">
              <div className="font-medium text-blue-800">Satellite Data</div>
              <div className="text-blue-600">
                Anomaly detected in recent imagery - 78% confidence
              </div>
            </div>
            <div className="bg-green-50 p-3 rounded">
              <div className="font-medium text-green-800">Sensor Data</div>
              <div className="text-green-600">
                Nearby buoy confirms unusual water conditions
              </div>
            </div>
            <div className="bg-purple-50 p-3 rounded">
              <div className="font-medium text-purple-800">Social Media</div>
              <div className="text-purple-600">
                5 related posts found within 2km radius
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex space-x-3 pt-4 border-t">
          <Button className="flex-1" variant="outline">
            View on Map
          </Button>
          {report.status === "pending" && (
            <>
              <Button className="flex-1 bg-green-600 hover:bg-green-700">
                Verify Report
              </Button>
              <Button className="flex-1" variant="destructive">
                Reject Report
              </Button>
            </>
          )}
        </div>
      </div>
    </Card>
  );
}
