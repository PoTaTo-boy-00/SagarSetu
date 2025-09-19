"use client";

import { CircleMarker, Popup } from "react-leaflet";

// Mock data for potential hazard hotspots
const mockHotspots = [
  {
    id: "h1",
    lat: 10.8505,
    lng: 76.2711,
    risk: "high",
    name: "Ponnani Port Area",
  },
  {
    id: "h2",
    lat: 12.9141,
    lng: 74.856,
    risk: "medium",
    name: "Mangalore Coastline",
  },
  {
    id: "h3",
    lat: 18.9647,
    lng: 72.8258,
    risk: "low",
    name: "Mumbai Offshore Rig Zone",
  },
];

const riskColors: Record<string, string> = {
  high: "#ef4444", // red-500
  medium: "#f97316", // orange-500
  low: "#eab308", // yellow-500
};

export function HotspotLayer() {
  return (
    <>
      {mockHotspots.map((spot) => (
        <CircleMarker
          key={spot.id}
          center={[spot.lat, spot.lng]}
          pathOptions={{
            color: riskColors[spot.risk],
            fillColor: riskColors[spot.risk],
            fillOpacity: 0.4,
          }}
          radius={15}
        >
          <Popup>
            <div className="font-sans">
              <strong className="text-base">Hotspot: {spot.name}</strong> <br />
              Risk Level:{" "}
              <span
                style={{ color: riskColors[spot.risk] }}
                className="font-bold capitalize"
              >
                {spot.risk}
              </span>
            </div>
          </Popup>
        </CircleMarker>
      ))}
    </>
  );
}
