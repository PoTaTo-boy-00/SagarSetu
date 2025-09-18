'use client';

import { useEffect, useState } from 'react';

interface Hotspot {
  id: string;
  lat: number;
  lng: number;
  radius: number;
  intensity: number;
  hazardType: string;
  confidenceScore: number;
  reportCount: number;
}

interface HotspotLayerProps {
  isVisible: boolean;
}

// Mock hotspot data - in production, this would come from Supabase
const mockHotspots: Hotspot[] = [
  {
    id: 'hs1',
    lat: 13.0827,
    lng: 80.2707,
    radius: 25,
    intensity: 0.9,
    hazardType: 'oil_spill',
    confidenceScore: 94,
    reportCount: 27
  },
  {
    id: 'hs2',
    lat: 15.2993,
    lng: 74.1240,
    radius: 35,
    intensity: 0.7,
    hazardType: 'high_waves',
    confidenceScore: 87,
    reportCount: 18
  },
  {
    id: 'hs3',
    lat: 9.9312,
    lng: 76.2673,
    radius: 20,
    intensity: 0.8,
    hazardType: 'coastal_erosion',
    confidenceScore: 91,
    reportCount: 12
  },
  {
    id: 'hs4',
    lat: 17.6868,
    lng: 83.2185,
    radius: 45,
    intensity: 0.95,
    hazardType: 'cyclone',
    confidenceScore: 96,
    reportCount: 34
  },
  {
    id: 'hs5',
    lat: 11.9416,
    lng: 79.8083,
    radius: 15,
    intensity: 0.6,
    hazardType: 'oil_spill',
    confidenceScore: 78,
    reportCount: 8
  }
];

const hazardColors = {
  oil_spill: '#dc2626',
  high_waves: '#2563eb',
  coastal_erosion: '#ea580c',
  cyclone: '#7c3aed'
};

export function HotspotLayer({ isVisible }: HotspotLayerProps) {
  const [hotspots, setHotspots] = useState<Hotspot[]>([]);
  const [selectedHotspot, setSelectedHotspot] = useState<Hotspot | null>(null);

  useEffect(() => {
    // In production, fetch from Supabase
    setHotspots(mockHotspots);
  }, []);

  if (!isVisible) return null;

  return (
    <>
      {hotspots.map((hotspot) => {
        const mapX = (hotspot.lng - 68) * 8 + 200;
        const mapY = (20 - hotspot.lat) * 15 + 100;
        
        return (
          <div key={hotspot.id}>
            {/* Pulsating hotspot circle */}
            <div
              className="absolute rounded-full animate-pulse cursor-pointer"
              style={{
                left: `${mapX - hotspot.radius}px`,
                top: `${mapY - hotspot.radius}px`,
                width: `${hotspot.radius * 2}px`,
                height: `${hotspot.radius * 2}px`,
                backgroundColor: hazardColors[hotspot.hazardType],
                opacity: hotspot.intensity * 0.3,
                border: `2px solid ${hazardColors[hotspot.hazardType]}`,
              }}
              onClick={() => setSelectedHotspot(hotspot)}
            />
            
            {/* Animated ripple effect */}
            <div
              className="absolute rounded-full animate-ping"
              style={{
                left: `${mapX - hotspot.radius * 0.7}px`,
                top: `${mapY - hotspot.radius * 0.7}px`,
                width: `${hotspot.radius * 1.4}px`,
                height: `${hotspot.radius * 1.4}px`,
                backgroundColor: hazardColors[hotspot.hazardType],
                opacity: 0.2,
              }}
            />
            
            {/* Center dot */}
            <div
              className="absolute rounded-full"
              style={{
                left: `${mapX - 4}px`,
                top: `${mapY - 4}px`,
                width: '8px',
                height: '8px',
                backgroundColor: hazardColors[hotspot.hazardType],
                border: '2px solid white',
                boxShadow: '0 2px 4px rgba(0,0,0,0.3)',
              }}
            />
          </div>
        );
      })}
      
      {/* Hotspot Details Modal */}
      {selectedHotspot && (
        <div className="absolute top-4 right-4 bg-white p-4 rounded-lg shadow-xl w-80 z-50">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-lg">Dynamic Hotspot</h3>
            <button
              onClick={() => setSelectedHotspot(null)}
              className="text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
          </div>
          
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <div
                className="w-4 h-4 rounded-full"
                style={{ backgroundColor: hazardColors[selectedHotspot.hazardType] }}
              />
              <span className="font-medium capitalize">
                {selectedHotspot.hazardType.replace('_', ' ')}
              </span>
            </div>
            
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-600">AI Confidence:</span>
                <div className="font-bold text-green-600">
                  {selectedHotspot.confidenceScore}%
                </div>
              </div>
              <div>
                <span className="text-gray-600">Report Count:</span>
                <div className="font-bold">{selectedHotspot.reportCount}</div>
              </div>
              <div>
                <span className="text-gray-600">Intensity:</span>
                <div className="font-bold text-orange-600">
                  {(selectedHotspot.intensity * 100).toFixed(0)}%
                </div>
              </div>
              <div>
                <span className="text-gray-600">Coverage:</span>
                <div className="font-bold">{selectedHotspot.radius * 2}km</div>
              </div>
            </div>
            
            <div className="bg-blue-50 p-3 rounded">
              <h4 className="font-medium text-blue-800 mb-1">AI Analysis</h4>
              <p className="text-sm text-blue-700">
                High-confidence cluster detected based on {selectedHotspot.reportCount} citizen reports 
                and satellite data correlation. Recommended for INCOIS alert consideration.
              </p>
            </div>
            
            <div className="flex space-x-2">
              <button className="bg-orange-600 text-white px-3 py-1 rounded text-sm hover:bg-orange-700">
                Generate Alert
              </button>
              <button className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700">
                View Reports
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}