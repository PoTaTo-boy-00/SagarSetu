"use client";

import { Card } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import type { Dispatch, SetStateAction } from "react";

// 1. Define a specific type for the active layers object.
// This ensures that only valid layer IDs can be used.
export type ActiveLayers = {
  satellite: boolean;
  citizenReports: boolean;
  hotspots: boolean;
  socialMedia: boolean;
  incoisWarnings: boolean;
  sensors: boolean;
};

// Define the props for the LayerPanel component using the new type
interface LayerPanelProps {
  activeLayers: ActiveLayers;
  // 2. Update the setter's type to be specific.
  // Dispatch<SetStateAction<...>> is the correct type for a state setter function from useState.
  setActiveLayers: Dispatch<SetStateAction<ActiveLayers>>;
  selectedHazard: string | null;
  setSelectedHazard: (hazard: string | null) => void;
}

const layers = [
  { id: "satellite", name: "Satellite Imagery", color: "bg-gray-500" },
  { id: "citizenReports", name: "Citizen Reports", color: "bg-red-500" },
  { id: "hotspots", name: "Dynamic Hotspots", color: "bg-orange-500" },
  { id: "socialMedia", name: "Social Media Heatmap", color: "bg-purple-500" },
  { id: "incoisWarnings", name: "INCOIS Warnings", color: "bg-yellow-500" },
  { id: "sensors", name: "INCOIS Sensors", color: "bg-blue-500" },
] as const; // Using "as const" helps TypeScript infer the exact IDs

const hazardTypes = [
  { id: "oil_spill", name: "Oil Spill", color: "bg-red-600" },
  { id: "high_waves", name: "High Waves", color: "bg-blue-600" },
  { id: "coastal_erosion", name: "Coastal Erosion", color: "bg-orange-600" },
  { id: "cyclone", name: "Cyclone", color: "bg-purple-600" },
];

export function LayerPanel({
  activeLayers,
  setActiveLayers,
  selectedHazard,
  setSelectedHazard,
}: LayerPanelProps) {
  // 3. The 'layerId' parameter is now strongly typed.
  // It can only be one of the keys from the ActiveLayers type.
  const toggleLayer = (layerId: keyof ActiveLayers) => {
    // We use a functional update to ensure we have the latest state
    setActiveLayers((prevLayers) => ({
      ...prevLayers,
      [layerId]: !prevLayers[layerId],
    }));
  };

  return (
    <div className="w-80 bg-white border-l border-gray-200 p-4 overflow-y-auto">
      <div className="space-y-6">
        <Card className="p-4">
          <h3 className="font-semibold mb-3">Map Layers</h3>
          <div className="space-y-3">
            {layers.map((layer) => (
              <div key={layer.id} className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className={`w-3 h-3 rounded ${layer.color}`} />
                  <span className="text-sm">{layer.name}</span>
                </div>
                <Switch
                  checked={activeLayers[layer.id]}
                  onCheckedChange={() => toggleLayer(layer.id)}
                />
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-4">
          <h3 className="font-semibold mb-3">Hazard Filter</h3>
          <div className="space-y-2">
            <Button
              variant={selectedHazard === null ? "default" : "outline"}
              size="sm"
              className="w-full justify-start"
              onClick={() => setSelectedHazard(null)}
            >
              Show All Hazards
            </Button>
            {hazardTypes.map((hazard) => (
              <Button
                key={hazard.id}
                variant={selectedHazard === hazard.id ? "default" : "outline"}
                size="sm"
                className="w-full justify-start"
                onClick={() => setSelectedHazard(hazard.id)}
              >
                <div className={`w-3 h-3 rounded-full ${hazard.color} mr-2`} />
                {hazard.name}
              </Button>
            ))}
          </div>
        </Card>

        <Card className="p-4">
          <h3 className="font-semibold mb-3">Legend</h3>
          <div className="space-y-2 text-sm">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <span>High Severity</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <span>Medium Severity</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span>Low Severity</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full border-2 border-gray-400" />
              <span>Unverified</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
