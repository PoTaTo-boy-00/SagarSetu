"use client";

import { useMemo, useState } from "react";
import dynamic from "next/dynamic";

interface MapProps {
  activeLayers: Record<string, boolean>;
  selectedHazard: string | null;
}

interface HazardReport {
  id: string;
  type: "oil_spill" | "high_waves" | "coastal_erosion" | "cyclone";
  lat: number;
  lng: number;
  severity: "low" | "medium" | "high";
  verified: boolean;
  reports: number;
  timestamp: string;
}

const mockReports: HazardReport[] = [
  {
    id: "1",
    type: "oil_spill",
    lat: 13.0827,
    lng: 80.2707,
    severity: "high",
    verified: true,
    reports: 12,
    timestamp: "2 hours ago",
  },
  {
    id: "2",
    type: "high_waves",
    lat: 15.2993,
    lng: 74.124,
    severity: "medium",
    verified: false,
    reports: 8,
    timestamp: "1 hour ago",
  },
  {
    id: "3",
    type: "coastal_erosion",
    lat: 9.9312,
    lng: 76.2673,
    severity: "high",
    verified: true,
    reports: 15,
    timestamp: "30 min ago",
  },
  {
    id: "4",
    type: "cyclone",
    lat: 17.6868,
    lng: 83.2185,
    severity: "high",
    verified: true,
    reports: 23,
    timestamp: "10 min ago",
  },
];

export function InteractiveMap({ activeLayers, selectedHazard }: MapProps) {
  const [selectedReport, setSelectedReport] = useState<HazardReport | null>(
    null
  );

  // Dynamically import the Maps component
  const Map = useMemo(
    () =>
      dynamic(() => import("@/components/Map/Maps"), {
        loading: () => (
          <div className="h-full w-full bg-gray-200 animate-pulse flex items-center justify-center">
            <p className="text-gray-500">Loading Map...</p>
          </div>
        ),
        ssr: false,
      }),
    []
  );

  const initialPosition: [number, number] = [15.9129, 79.74]; // Centered on India

  const filteredReports = selectedHazard
    ? mockReports.filter((report) => report.type === selectedHazard)
    : mockReports;

  return (
    <div className="h-full relative">
      <Map
        position={initialPosition}
        zoom={5}
        reports={activeLayers.citizenReports ? filteredReports : []} // Pass filtered reports to the map
        onReportClick={(report) => setSelectedReport(report)} // Handle click events from the map
        activeLayers={activeLayers} // Pass the active layers state down
      />

      {/* The rest of your UI overlays can stay here, as they are not tied to geographic coordinates */}

      {/* Selected Report Details Panel */}
      {selectedReport && (
        <div className="absolute top-4 right-4 bg-white p-4 rounded-lg shadow-lg w-80 z-[1000]">
          {/* This UI is correct and remains unchanged */}
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold text-lg capitalize">
              {selectedReport.type.replace("_", " ")} Report
            </h3>
            <button
              onClick={() => setSelectedReport(null)}
              className="text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span>Status:</span>
              <span
                className={
                  selectedReport.verified
                    ? "text-green-600 font-medium"
                    : "text-yellow-600 font-medium"
                }
              >
                {selectedReport.verified ? "Verified" : "Pending"}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Reports:</span>
              <span>{selectedReport.reports} citizens</span>
            </div>
            <div className="flex justify-between">
              <span>Severity:</span>
              <span
                className={`capitalize font-medium ${
                  selectedReport.severity === "high"
                    ? "text-red-600"
                    : selectedReport.severity === "medium"
                    ? "text-yellow-600"
                    : "text-green-600"
                }`}
              >
                {selectedReport.severity}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Last Update:</span>
              <span>{selectedReport.timestamp}</span>
            </div>
          </div>
          <div className="mt-4 flex space-x-2">
            <button className="flex-1 bg-blue-600 text-white px-3 py-2 rounded-md text-sm font-semibold hover:bg-blue-700 transition-colors">
              View Details
            </button>
            <button className="flex-1 bg-green-600 text-white px-3 py-2 rounded-md text-sm font-semibold hover:bg-green-700 transition-colors">
              Verify
            </button>
          </div>
        </div>
      )}

      {/* Data Reliability Indicator */}
      <div className="absolute bottom-4 left-4 bg-white p-3 rounded-lg shadow-lg z-[1000]">
        <h4 className="font-semibold text-sm mb-2">Data Reliability</h4>
        <div className="space-y-1">
          <div className="flex items-center space-x-2 text-xs">
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <span>High Coverage</span>
          </div>
          <div className="flex items-center space-x-2 text-xs">
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <span>Moderate Coverage</span>
          </div>
          <div className="flex items-center space-x-2 text-xs">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <span>Low Coverage</span>
          </div>
        </div>
      </div>
    </div>
  );
}
