import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-defaulticon-compatibility/dist/leaflet-defaulticon-compatibility.css";
import "leaflet-defaulticon-compatibility";
import L from "leaflet";
import { useEffect } from "react";
import { SensorLayer } from "./SensorLayer";
import { HotspotLayer } from "./HotspotLayer";
import { SocialMediaHeatmap } from "./SocialMediaHeatmap";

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

export function Maps({
  position,
  zoom,
  reports,
  onReportClick,
  activeLayers,
}: MapComponentProps) {
  return (
    <MapContainer
      center={position}
      zoom={zoom}
      scrollWheelZoom={true} // Enable scroll wheel zoom for better interaction
      style={{ height: "100%", width: "100%", zIndex: 0 }}
    >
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
    </MapContainer>
  );
}

export default Maps;
