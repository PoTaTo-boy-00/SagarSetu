"use client";

import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import { useEffect, useMemo } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-defaulticon-compatibility/dist/leaflet-defaulticon-compatibility.css";
import "leaflet-defaulticon-compatibility";
import { SensorLayer } from "./SensorLayer";
import { HotspotLayer } from "./HotspotLayer";
import { SocialMediaHeatmap } from "./SocialMediaHeatmap";

// Types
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

interface MapComponentProps {
  position: [number, number];
  zoom: number;
  reports: HazardReport[];
  onReportClick: (report: HazardReport) => void;
  activeLayers: Record<string, boolean>;
}

// Constants
const HAZARD_COLORS = {
  oil_spill: "#dc2626",
  high_waves: "#2563eb",
  coastal_erosion: "#ea580c",
  cyclone: "#7c3aed",
};

const HAZARD_ICONS = {
  oil_spill: "🛢️",
  high_waves: "🌊",
  coastal_erosion: "🏔️",
  cyclone: "🌪️",
};

// Custom icon creator
const createHazardIcon = (report: HazardReport) => {
  const color = HAZARD_COLORS[report.type];
  return L.divIcon({
    html: `
      <div class="relative flex items-center justify-center group">
        <div class="absolute top-0 left-0 w-6 h-6 rounded-full animate-ping"
             style="background-color: ${color}; opacity: 0.75;"></div>
        <div class="relative w-6 h-6 rounded-full border-2 border-white shadow-lg
                    flex items-center justify-center text-sm transition-transform
                    group-hover:scale-125"
             style="background-color: ${color};">
          ${HAZARD_ICONS[report.type]}
        </div>
      </div>
    `,
    className: "bg-transparent border-0",
    iconSize: [24, 24],
    iconAnchor: [12, 12],
  });
};

// Auto-fly component
const MapFlyTo = ({ reports }: { reports: HazardReport[] }) => {
  const map = useMap();

  useEffect(() => {
    if (reports.length > 0) {
      const { lat, lng } = reports[0];
      map.flyTo([lat, lng], 8, {
        animate: true,
        duration: 1.5,
      });
    }
  }, [reports, map]);

  return null;
};

// Simple error boundary component
const MapErrorBoundary = ({
  children,
  fallback,
}: {
  children: React.ReactNode;
  fallback: React.ReactNode;
}) => {
  try {
    return <>{children}</>;
  } catch (error) {
    console.error("Map error:", error);
    return <>{fallback}</>;
  }
};

// Main Maps component
export function Maps({
  position,
  zoom,
  reports,
  onReportClick,
  activeLayers,
}: MapComponentProps) {
  const mapElement = useMemo(
    () => (
      <MapErrorBoundary
        fallback={
          <div className="flex items-center justify-center h-full text-red-600">
            Map failed to load. Please refresh.
          </div>
        }
      >
        <MapContainer
          center={position}
          zoom={zoom}
          scrollWheelZoom={true}
          style={{ height: "100%", width: "100%", zIndex: 0 }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {/* Citizen Reports Markers */}
          {reports.map((report) => (
            <Marker
              key={report.id}
              position={[report.lat, report.lng]}
              icon={createHazardIcon(report)}
              eventHandlers={{
                click: () => onReportClick(report),
              }}
            >
              <Popup>
                <div className="font-sans min-w-[200px]">
                  <h3 className="font-bold text-base capitalize mb-2">
                    {report.type.replace("_", " ")}
                  </h3>
                  <div className="space-y-1 text-sm">
                    <p>
                      <strong>Severity:</strong>{" "}
                      <span
                        className={`capitalize ${
                          report.severity === "high"
                            ? "text-red-600"
                            : report.severity === "medium"
                            ? "text-yellow-600"
                            : "text-green-600"
                        }`}
                      >
                        {report.severity}
                      </span>
                    </p>
                    <p>
                      <strong>Reports:</strong> {report.reports} citizens
                    </p>
                    <p>
                      <strong>Status:</strong>{" "}
                      <span
                        className={
                          report.verified ? "text-green-600" : "text-yellow-600"
                        }
                      >
                        {report.verified ? "Verified" : "Pending"}
                      </span>
                    </p>
                    <p>
                      <strong>Last update:</strong> {report.timestamp}
                    </p>
                  </div>
                </div>
              </Popup>
            </Marker>
          ))}

          {/* Conditional Layers - Add your layer components here */}
          {activeLayers.sensors && <SensorLayer />}
          {activeLayers.hotspots && <HotspotLayer />}
          {activeLayers.socialMedia && <SocialMediaHeatmap />}

          {/* <MapFlyTo reports={reports} /> */}
        </MapContainer>
      </MapErrorBoundary>
    ),
    [position, zoom, reports, onReportClick, activeLayers]
  );

  return mapElement;
}

export default Maps;
