"use client";

import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  CheckCircle,
  XCircle,
  AlertTriangle,
  Eye,
  MapPin,
  Clock,
} from "lucide-react";
import { ReportDetails } from "./ReportDetails";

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

const mockReports: Report[] = [
  {
    id: "R001",
    type: "Oil Spill",
    location: "Marina Beach, Chennai",
    reporter: "Fisherman Kumar",
    trustScore: 85,
    timestamp: "2 hours ago",
    status: "pending",
    severity: "high",
    description:
      "Large oil slick observed near the shore, affecting marine life",
    hasPhoto: true,
    coordinates: [13.0827, 80.2707],
  },
  {
    id: "R002",
    type: "High Waves",
    location: "Calangute Beach, Goa",
    reporter: "Tourist Priya",
    trustScore: 72,
    timestamp: "1 hour ago",
    status: "verified",
    severity: "medium",
    description: "Waves reaching 4-5 meters, dangerous for swimming",
    hasPhoto: true,
    coordinates: [15.5474, 73.7529],
  },
  {
    id: "R003",
    type: "Coastal Erosion",
    location: "Kovalam, Kerala",
    reporter: "Local Resident",
    trustScore: 91,
    timestamp: "30 minutes ago",
    status: "pending",
    severity: "high",
    description: "Significant erosion observed, houses at risk",
    hasPhoto: false,
    coordinates: [8.4004, 76.979],
  },
];

// ✅ Auto-verification rules
const autoVerifyReport = (report: Report) => {
  if (report.trustScore >= 80 && report.hasPhoto) return "verified";
  if (report.trustScore < 50) return "rejected";
  return "pending";
};

export function ReportConsole() {
  const [reports, setReports] = useState(mockReports);
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const [filters, setFilters] = useState({
    status: "all",
    type: "all",
    severity: "all",
  });
  const [searchQuery, setSearchQuery] = useState("");

  // ✅ Auto-verify reports on load
  useEffect(() => {
    setReports((prev) =>
      prev.map((r) => ({
        ...r,
        status: autoVerifyReport(r), // apply rules
      }))
    );
  }, []);

  const filteredReports = reports.filter((report) => {
    const matchesSearch =
      report.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      report.type.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus =
      filters.status === "all" || report.status === filters.status;
    const matchesType =
      filters.type === "all" ||
      report.type.toLowerCase().includes(filters.type.toLowerCase());
    const matchesSeverity =
      filters.severity === "all" || report.severity === filters.severity;

    return matchesSearch && matchesStatus && matchesType && matchesSeverity;
  });

  const updateReportStatus = (
    reportId: string,
    status: "verified" | "rejected"
  ) => {
    setReports((prev) =>
      prev.map((report) =>
        report.id === reportId ? { ...report, status } : report
      )
    );
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "verified":
        return "text-green-600 bg-green-50";
      case "rejected":
        return "text-red-600 bg-red-50";
      default:
        return "text-yellow-600 bg-yellow-50";
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "text-red-600 bg-red-50";
      case "medium":
        return "text-yellow-600 bg-yellow-50";
      default:
        return "text-green-600 bg-green-50";
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            Report Management Console
          </h2>
          <p className="text-gray-600">
            Triage and verify incoming citizen reports
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <Badge variant="outline" className="px-3 py-1">
            {filteredReports.length} Reports
          </Badge>
          <Badge variant="outline" className="px-3 py-1 text-yellow-600">
            {filteredReports.filter((r) => r.status === "pending").length}{" "}
            Pending
          </Badge>
        </div>
      </div>

      {/* Filters */}
      <Card className="p-4">
        <div className="flex flex-wrap gap-4">
          <div className="flex-1 min-w-[200px]">
            <Input
              placeholder="Search by location or hazard type..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Select
            value={filters.status}
            onValueChange={(value) =>
              setFilters((prev) => ({ ...prev, status: value }))
            }
          >
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="verified">Verified</SelectItem>
              <SelectItem value="rejected">Rejected</SelectItem>
            </SelectContent>
          </Select>
          <Select
            value={filters.type}
            onValueChange={(value) =>
              setFilters((prev) => ({ ...prev, type: value }))
            }
          >
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Hazard Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="oil">Oil Spill</SelectItem>
              <SelectItem value="waves">High Waves</SelectItem>
              <SelectItem value="erosion">Coastal Erosion</SelectItem>
              <SelectItem value="cyclone">Cyclone</SelectItem>
            </SelectContent>
          </Select>
          <Select
            value={filters.severity}
            onValueChange={(value) =>
              setFilters((prev) => ({ ...prev, severity: value }))
            }
          >
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Severity" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Severity</SelectItem>
              <SelectItem value="high">High</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="low">Low</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </Card>

      {/* Reports List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          {filteredReports.map(
            (report) =>
              report.status === "pending" && (
                <Card
                  key={report.id}
                  className="p-4 hover:shadow-lg transition-shadow"
                >
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="font-semibold text-lg">{report.type}</h3>
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <MapPin className="w-4 h-4" />
                        <span>{report.location}</span>
                      </div>
                    </div>
                    <div className="flex flex-col items-end space-y-1">
                      <Badge className={getSeverityColor(report.severity)}>
                        {report.severity.toUpperCase()}
                      </Badge>
                      <Badge className={getStatusColor(report.status)}>
                        {report.status.toUpperCase()}
                      </Badge>
                    </div>
                  </div>

                  <p className="text-sm text-gray-600 mb-3">
                    {report.description}
                  </p>

                  <div className="flex justify-between items-center mb-3">
                    <div className="flex items-center space-x-4 text-sm">
                      <span>Reporter: {report.reporter}</span>
                      <span>Trust: {report.trustScore}%</span>
                      {report.hasPhoto && (
                        <span className="text-blue-600">📷 Photo</span>
                      )}
                    </div>
                    <div className="flex items-center space-x-1 text-sm text-gray-500">
                      <Clock className="w-4 h-4" />
                      <span>{report.timestamp}</span>
                    </div>
                  </div>

                  <div className="flex space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setSelectedReport(report)}
                    >
                      <Eye className="w-4 h-4 mr-1" />
                      View Details
                    </Button>
                    {report.status === "pending" && (
                      <>
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-green-600 border-green-600 hover:bg-green-50"
                          onClick={() =>
                            updateReportStatus(report.id, "verified")
                          }
                        >
                          <CheckCircle className="w-4 h-4 mr-1" />
                          Verify
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-red-600 border-red-600 hover:bg-red-50"
                          onClick={() =>
                            updateReportStatus(report.id, "rejected")
                          }
                        >
                          <XCircle className="w-4 h-4 mr-1" />
                          Reject
                        </Button>
                      </>
                    )}
                  </div>
                </Card>
              )
          )}
        </div>

        {/* Report Details Panel */}
        <div className="lg:sticky lg:top-6">
          {selectedReport ? (
            <ReportDetails
              report={selectedReport}
              onClose={() => setSelectedReport(null)}
            />
          ) : (
            <Card className="p-8 text-center">
              <div className="text-gray-400 mb-4">
                <Eye className="w-12 h-12 mx-auto mb-2" />
                <p>Select a report to view details</p>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
