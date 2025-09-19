"use client";

import { Marker, Popup } from "react-leaflet";
import L from "leaflet";
import { Waves } from "lucide-react";
import ReactDOMServer from "react-dom/server";

// Mock data for INCOIS sensors
const mockSensors = [
  {
    id: "s1",
    lat: 14.2,
    lng: 75.5,
    name: "INCOIS Buoy #A45",
    status: "active",
    reading: "1.2m waves",
  },
  {
    id: "s2",
    lat: 16.5,
    lng: 81.0,
    name: "INCOIS Buoy #B12",
    status: "active",
    reading: "0.8m waves",
  },
  {
    id: "s3",
    lat: 11.0,
    lng: 78.2,
    name: "INCOIS Buoy #C78",
    status: "inactive",
    reading: "N/A",
  },
];

type SensorStatus = "active" | "inactive";

// Function to create a custom icon using a Lucide SVG
const createSensorIcon = (status: SensorStatus) => {
  const iconSvgString = ReactDOMServer.renderToString(
    <Waves
      className={`w-5 h-5 ${
        status === "active" ? "text-blue-600" : "text-gray-500"
      }`}
    />
  );

  return L.divIcon({
    html: `<div class="p-1 bg-white/80 backdrop-blur-sm rounded-full shadow-lg">${iconSvgString}</div>`,
    className: "bg-transparent border-0",
    iconSize: [30, 30],
    iconAnchor: [15, 15], // Center of the icon
  });
};

export function SensorLayer() {
  return (
    <>
      {mockSensors.map((sensor) => (
        <Marker
          key={sensor.id}
          position={[sensor.lat, sensor.lng]}
          icon={createSensorIcon(sensor.status as SensorStatus)}
        >
          <Popup>
            <div className="font-sans">
              <strong className="text-base">INCOIS Sensor</strong>
              <br />
              ID: {sensor.name}
              <br />
              Status:{" "}
              <span className="capitalize font-bold">{sensor.status}</span>
              <br />
              Last Reading: {sensor.reading}
            </div>
          </Popup>
        </Marker>
      ))}
    </>
  );
}
