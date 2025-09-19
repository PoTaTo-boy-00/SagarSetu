"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Download, FileText, Database, Map, BarChart3 } from "lucide-react";
import { toast } from "sonner";

const exportOptions = [
  {
    id: "reports",
    label: "Citizen Reports",
    description: "All verified and pending reports",
    icon: FileText,
  },
  {
    id: "alerts",
    label: "INCOIS Alerts",
    description: "Generated alerts and responses",
    icon: Database,
  },
  {
    id: "geo",
    label: "Geographic Data",
    description: "Coordinate-based hazard locations",
    icon: Map,
  },
  {
    id: "analytics",
    label: "Analytics Data",
    description: "Processed insights and trends",
    icon: BarChart3,
  },
];

const formats = [
  { value: "geojson", label: "GeoJSON", description: "Geographic data format" },
  { value: "csv", label: "CSV", description: "Comma-separated values" },
  { value: "json", label: "JSON", description: "JavaScript Object Notation" },
  { value: "xlsx", label: "Excel", description: "Microsoft Excel format" },
];

interface DataExportProps {
  timeRange: string;
  region: string;
}

export function DataExport({ timeRange, region }: DataExportProps) {
  const [selectedData, setSelectedData] = useState<string[]>([]);
  const [exportFormat, setExportFormat] = useState("");
  const [customFilename, setCustomFilename] = useState("");
  const [includeMetadata, setIncludeMetadata] = useState(true);

  const handleDataToggle = (dataId: string) => {
    setSelectedData((prev) =>
      prev.includes(dataId)
        ? prev.filter((id) => id !== dataId)
        : [...prev, dataId]
    );
  };

  const handleExport = () => {
    if (selectedData.length === 0) {
      toast.error("Please select at least one data type to export");
      return;
    }
    if (!exportFormat) {
      toast.error("Please select an export format");
      return;
    }

    // Simulate export process
    toast.success(
      `Export started for ${
        selectedData.length
      } data types in ${exportFormat.toUpperCase()} format`
    );
  };

  const getEstimatedSize = () => {
    const baseSizes = {
      reports: 2.5,
      alerts: 0.8,
      geo: 1.2,
      analytics: 3.1,
    };

    return selectedData
      .reduce(
        (total, dataId) =>
          total + (baseSizes[dataId as keyof typeof baseSizes] || 0),
        0
      )
      .toFixed(1);
  };

  return (
    <div className="space-y-6">
      {/* Export Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600">12,847</div>
            <div className="text-sm text-gray-600">Total Records</div>
            <div className="text-xs text-blue-600">Available for export</div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600">247</div>
            <div className="text-sm text-gray-600">Reports</div>
            <div className="text-xs text-green-600">Last 7 days</div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="text-center">
            <div className="text-3xl font-bold text-orange-600">15</div>
            <div className="text-sm text-gray-600">Alerts</div>
            <div className="text-xs text-orange-600">Generated</div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-600">
              {getEstimatedSize()} MB
            </div>
            <div className="text-sm text-gray-600">Estimated Size</div>
            <div className="text-xs text-purple-600">Selected data</div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Data Selection */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Select Data Types</h3>
          <div className="space-y-4">
            {exportOptions.map((option) => (
              <div
                key={option.id}
                className="flex items-start space-x-3 p-3 border rounded-lg hover:bg-gray-50"
              >
                <Checkbox
                  checked={selectedData.includes(option.id)}
                  onCheckedChange={() => handleDataToggle(option.id)}
                />
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <option.icon className="w-4 h-4 text-blue-600" />
                    <span className="font-medium">{option.label}</span>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">
                    {option.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-4 border-t">
            <div className="flex items-center space-x-3">
              <Checkbox
                checked={includeMetadata}
                onCheckedChange={(checked) =>
                  setIncludeMetadata(checked === true)
                }
              />
              <Label>Include metadata and system information</Label>
            </div>
          </div>
        </Card>

        {/* Export Configuration */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Export Configuration</h3>

          <div className="space-y-4">
            <div>
              <Label htmlFor="format">Export Format</Label>
              <Select value={exportFormat} onValueChange={setExportFormat}>
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Choose format..." />
                </SelectTrigger>
                <SelectContent>
                  {formats.map((format) => (
                    <SelectItem key={format.value} value={format.value}>
                      <div>
                        <div className="font-medium">{format.label}</div>
                        <div className="text-xs text-gray-500">
                          {format.description}
                        </div>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="filename">Custom Filename (optional)</Label>
              <Input
                id="filename"
                value={customFilename}
                onChange={(e) => setCustomFilename(e.target.value)}
                placeholder="marine_hazard_export"
                className="mt-1"
              />
              <p className="text-xs text-gray-500 mt-1">
                If empty, auto-generated filename will be used
              </p>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-medium mb-2">Applied Filters</h4>
              <div className="text-sm space-y-1">
                <div>
                  Time Range: <span className="font-medium">{timeRange}</span>
                </div>
                <div>
                  Region: <span className="font-medium">{region}</span>
                </div>
                <div>
                  Data Types:{" "}
                  <span className="font-medium">
                    {selectedData.length} selected
                  </span>
                </div>
                <div>
                  Format:{" "}
                  <span className="font-medium">
                    {exportFormat || "Not selected"}
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <Button
                className="w-full"
                onClick={handleExport}
                disabled={selectedData.length === 0 || !exportFormat}
              >
                <Download className="w-4 h-4 mr-2" />
                Export Data ({getEstimatedSize()} MB)
              </Button>
            </div>
          </div>
        </Card>
      </div>

      {/* Recent Exports */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Recent Exports</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="text-left p-2">Filename</th>
                <th className="text-left p-2">Data Types</th>
                <th className="text-left p-2">Format</th>
                <th className="text-left p-2">Size</th>
                <th className="text-left p-2">Created</th>
                <th className="text-left p-2">Status</th>
                <th className="text-left p-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-2 font-medium">
                  marine_hazard_2025_01_15.geojson
                </td>
                <td className="p-2">Reports, Geographic</td>
                <td className="p-2">GeoJSON</td>
                <td className="p-2">3.2 MB</td>
                <td className="p-2">2 hours ago</td>
                <td className="p-2">
                  <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs">
                    Ready
                  </span>
                </td>
                <td className="p-2">
                  <Button size="sm" variant="outline">
                    <Download className="w-3 h-3 mr-1" />
                    Download
                  </Button>
                </td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-2 font-medium">
                  analytics_report_weekly.xlsx
                </td>
                <td className="p-2">Analytics, Alerts</td>
                <td className="p-2">Excel</td>
                <td className="p-2">1.8 MB</td>
                <td className="p-2">1 day ago</td>
                <td className="p-2">
                  <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs">
                    Ready
                  </span>
                </td>
                <td className="p-2">
                  <Button size="sm" variant="outline">
                    <Download className="w-3 h-3 mr-1" />
                    Download
                  </Button>
                </td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-2 font-medium">citizen_reports_january.csv</td>
                <td className="p-2">Reports</td>
                <td className="p-2">CSV</td>
                <td className="p-2">2.1 MB</td>
                <td className="p-2">3 days ago</td>
                <td className="p-2">
                  <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs">
                    Processing
                  </span>
                </td>
                <td className="p-2">
                  <span className="text-gray-400 text-sm">Processing...</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
