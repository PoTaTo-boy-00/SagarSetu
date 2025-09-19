"use client";

import { Circle, Popup, useMap } from "react-leaflet";
import { useEffect, useState } from "react";

// Type for heatmap data points
interface HeatmapPoint {
  id: string;
  lat: number;
  lng: number;
  intensity: number;
  topic: string;
}

// Mock data for social media activity
const mockHeatmapData: HeatmapPoint[] = [
  { id: "sm1", lat: 13.0, lng: 80.2, intensity: 0.8, topic: "High Waves" },
  { id: "sm2", lat: 13.1, lng: 80.25, intensity: 0.6, topic: "Cyclone Fear" },
  { id: "sm3", lat: 12.9, lng: 80.15, intensity: 0.9, topic: "Oil Spill" },
  { id: "sm4", lat: 17.7, lng: 83.2, intensity: 0.7, topic: "Erosion Concern" },
  { id: "sm5", lat: 17.65, lng: 83.25, intensity: 0.5, topic: "Unusual Waves" },
];

export function SocialMediaHeatmap(): JSX.Element {
  const map = useMap();
  const [zoom, setZoom] = useState<number>(map.getZoom());

  // Update zoom state when map zoom changes
  useEffect(() => {
    const handleZoom = (): void => {
      setZoom(map.getZoom());
    };

    map.on("zoom", handleZoom);
    return () => {
      map.off("zoom", handleZoom);
    };
  }, [map]);

  // Calculate radius based on zoom level to maintain consistent visual size
  const getRadiusForZoom = (intensity: number, currentZoom: number): number => {
    // Base radius in meters at zoom level 10
    const baseRadius: number = 2000 * intensity;
    const baseZoom: number = 10;

    // Scale factor: each zoom level doubles the scale
    const scaleFactor: number = Math.pow(2, baseZoom - currentZoom);

    return baseRadius * scaleFactor;
  };

  return (
    <>
      {mockHeatmapData.map((point) => (
        <Circle
          key={point.id}
          center={[point.lat, point.lng]}
          pathOptions={{
            stroke: false, // No border
            fillColor: "#c026d3", // fuchsia-700
            fillOpacity: point.intensity * 0.6, // Intensity drives opacity
          }}
          radius={getRadiusForZoom(point.intensity, zoom)}
        >
          <Popup>
            <div className="font-sans">
              <strong className="text-base">Social Media Alert</strong>
              <br />
              Trending Topic: "{point.topic}"<br />
              Activity Intensity: {Math.round(point.intensity * 100)}%
            </div>
          </Popup>
        </Circle>
      ))}
    </>
  );
}
