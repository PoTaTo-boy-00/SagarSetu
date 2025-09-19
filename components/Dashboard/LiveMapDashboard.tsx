"use client";

import { useState } from "react";
import { InteractiveMap } from "../Map/InteractiveMap";
import { MapControls } from "../Map/MapControls";
import { LiveStats } from "../Map/LiveStats";
import { LayerPanel } from "../Map/LayerPanel";

export function LiveMapDashboard() {
  const [activeLayers, setActiveLayers] = useState({
    satellite: true,
    citizenReports: true,
    hotspots: true,
    socialMedia: false,
    incoisWarnings: true,
    sensors: true,
  });

  const [selectedHazard, setSelectedHazard] = useState<string | null>(null);

  return (
    <div className="h-full flex">
      <div className="flex-1 relative">
        <InteractiveMap
          activeLayers={activeLayers}
          selectedHazard={selectedHazard}
        />
        {/* <MapControls /> */}
        <LiveStats />
      </div>
      <LayerPanel
        activeLayers={activeLayers}
        setActiveLayers={setActiveLayers}
        selectedHazard={selectedHazard}
        setSelectedHazard={setSelectedHazard}
      />
    </div>
  );
}
