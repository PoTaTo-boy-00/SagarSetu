"use client";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
  useMapEvents,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-defaulticon-compatibility/dist/leaflet-defaulticon-compatibility.css";
import "leaflet-defaulticon-compatibility";
import L from "leaflet";
import { useEffect, useRef, useState } from "react";
import { SensorLayer } from "./SensorLayer";
import { HotspotLayer } from "./HotspotLayer";
import { SocialMediaHeatmap } from "./SocialMediaHeatmap";
import { MapErrorBoundary } from "./MapErrorBoundary";
import { useMapInstance } from "@/hooks/useMapInstance";

// Define the shape of a report again for type safety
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

// Define the props our map will accept
interface MapComponentProps {
  position: [number, number];
  zoom: number;
  reports: HazardReport[];
  onReportClick: (report: HazardReport) => void;
  activeLayers: Record<string, boolean>;
}

const hazardColors = {
  oil_spill: "#dc2626",
  high_waves: "#2563eb",
  coastal_erosion: "#ea580c",
  cyclone: "#7c3aed",
};

const hazardIcons = {
  oil_spill: "🛢️",
  high_waves: "🌊",
  coastal_erosion: "🏔️",
  cyclone: "🌪️",
};

// Helper function to create our custom pulsing icons
const createHazardIcon = (report: HazardReport) => {
  const color = hazardColors[report.type];
  const iconHtml = `
    <div class="relative flex items-center justify-center group">
      <div class="absolute top-0 left-0 w-6 h-6 rounded-full animate-ping" style="background-color: ${color}; opacity: 0.75;"></div>
      <div class="relative w-6 h-6 rounded-full border-2 border-white shadow-lg flex items-center justify-center text-sm transition-transform group-hover:scale-125" style="background-color: ${color};">
        ${hazardIcons[report.type]}
      </div>
    </div>
  `;
  return L.divIcon({
    html: iconHtml,
    className: "bg-transparent border-0", // Important to override default Leaflet styles
    iconSize: [24, 24],
    iconAnchor: [12, 12],
  });
};

// A helper component to smoothly fly to new locations when the selected hazard changes
const MapFlyTo = ({ reports }: { reports: HazardReport[] }) => {
  const map = useMap();
  useEffect(() => {
    if (reports.length > 0) {
      // Fly to the first report in the filtered list
      const { lat, lng } = reports[0];
      map.flyTo([lat, lng], 8, {
        // Zoom to level 8
        animate: true,
        duration: 1.5,
      });
    }
  }, [reports, map]); // Re-run when reports change
  return null;
};

// Safe Map Container that prevents re-initialization
function SafeMapContainer({
  center,
  zoom,
  children,
}: {
  center: [number, number];
  zoom: number;
  children: React.ReactNode;
}) {
  const mapRef = useRef<any>(null);

  const MapInitializer = () => {
    const map = useMapEvents({
      load: () => {
        console.log("Map initialized successfully");
      },
    });

    useEffect(() => {
      mapRef.current = map;
    }, [map]);

    return null;
  };

  return (
    <MapContainer
      center={center}
      zoom={zoom}
      scrollWheelZoom={true}
      style={{ height: "100%", width: "100%", zIndex: 0 }}
      whenReady={() => console.log("Map container ready")}
    >
      <MapInitializer />
      {children}
    </MapContainer>
  );
}

function MapController({ onMapReady }: { onMapReady: (map: L.Map) => void }) {
  const map = useMap();
  const hasInitialized = useRef(false);

  useEffect(() => {
    if (!hasInitialized.current && map) {
      hasInitialized.current = true;
      onMapReady(map);
    }
  }, [map, onMapReady]);

  return null;
}

export function Maps({
  position,
  zoom,
  reports,
  onReportClick,
  activeLayers,
}: MapComponentProps) {
  const [mapReady, setMapReady] = useState(false);
  const { isInitialized, setIsInitialized, mapInstanceRef } = useMapInstance();

  const handleMapReady = (map: L.Map) => {
    if (mapInstanceRef.current) {
      // Map already exists, remove it first
      try {
        mapInstanceRef.current.remove();
      } catch (error) {
        console.warn("Error removing existing map:", error);
      }
    }

    mapInstanceRef.current = map;
    setIsInitialized(true);
    setMapReady(true);
  };

  // If we're in the middle of re-initialization, show loading
  if (isInitialized && !mapReady) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-lg">Reinitializing map...</div>
      </div>
    );
  }

  return (
    <MapErrorBoundary
      fallback={
        <div className="flex items-center justify-center h-full">
          <div className="text-red-600">
            Map failed to load. Please refresh.
          </div>
        </div>
      }
    >
      <div style={{ height: "100%", width: "100%", position: "relative" }}>
        <MapContainer
          center={position}
          zoom={zoom}
          scrollWheelZoom={true}
          style={{ height: "100%", width: "100%", zIndex: 0 }}
          // Important: prevent React from reusing the DOM node
          key={`map-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`}
        >
          <MapController onMapReady={handleMapReady} />

          {mapReady && (
            <>
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              {/* Citizen Reports Layer */}
              {reports.map((report) => (
                <Marker
                  key={report.id}
                  position={[report.lat, report.lng]}
                  icon={createHazardIcon(report)}
                  eventHandlers={{
                    click: () => {
                      onReportClick(report);
                    },
                  }}
                >
                  <Popup>
                    <div className="font-sans">
                      <h3 className="font-bold text-base capitalize m-0 mb-1">
                        {report.type.replace("_", " ")}
                      </h3>
                      <p className="m-0">
                        Severity: <strong>{report.severity}</strong>
                      </p>
                      <p className="m-0">
                        Reports: <strong>{report.reports}</strong>
                      </p>
                    </div>
                  </Popup>
                </Marker>
              ))}

              {/* Conditionally Render Other Layers */}
              {activeLayers.sensors && <SensorLayer />}
              {activeLayers.hotspots && <HotspotLayer />}
              {activeLayers.socialMedia && <SocialMediaHeatmap />}

              <MapFlyTo reports={reports} />
            </>
          )}
        </MapContainer>
      </div>
    </MapErrorBoundary>
  );
}

export default Maps;
