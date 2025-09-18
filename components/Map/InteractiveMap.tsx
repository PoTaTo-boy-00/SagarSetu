'use client';

import { useEffect, useRef, useState } from 'react';
import { MapPin, Zap, Waves } from 'lucide-react';
import { HotspotLayer } from './HotspotLayer';
import { SocialMediaHeatmap } from './SocialMediaHeatmap';

interface MapProps {
  activeLayers: Record<string, boolean>;
  selectedHazard: string | null;
}

interface HazardReport {
  id: string;
  type: 'oil_spill' | 'high_waves' | 'coastal_erosion' | 'cyclone';
  lat: number;
  lng: number;
  severity: 'low' | 'medium' | 'high';
  verified: boolean;
  reports: number;
  timestamp: string;
}

const mockReports: HazardReport[] = [
  { id: '1', type: 'oil_spill', lat: 13.0827, lng: 80.2707, severity: 'high', verified: true, reports: 12, timestamp: '2 hours ago' },
  { id: '2', type: 'high_waves', lat: 15.2993, lng: 74.1240, severity: 'medium', verified: false, reports: 8, timestamp: '1 hour ago' },
  { id: '3', type: 'coastal_erosion', lat: 9.9312, lng: 76.2673, severity: 'high', verified: true, reports: 15, timestamp: '30 min ago' },
  { id: '4', type: 'cyclone', lat: 17.6868, lng: 83.2185, severity: 'high', verified: true, reports: 23, timestamp: '10 min ago' },
];

const hazardColors = {
  oil_spill: '#dc2626',
  high_waves: '#2563eb',
  coastal_erosion: '#ea580c',
  cyclone: '#7c3aed'
};

const hazardIcons = {
  oil_spill: '🛢️',
  high_waves: '🌊',
  coastal_erosion: '🏔️',
  cyclone: '🌪️'
};

export function InteractiveMap({ activeLayers, selectedHazard }: MapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const [selectedReport, setSelectedReport] = useState<HazardReport | null>(null);

  const filteredReports = selectedHazard 
    ? mockReports.filter(report => report.type === selectedHazard)
    : mockReports;

  return (
    <div className="h-full relative bg-blue-100">
      {/* Map Container - Simulated map background */}
      <div 
        ref={mapRef}
        className="h-full w-full relative bg-gradient-to-b from-blue-200 to-blue-300"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      >
        {/* Coastline simulation */}
        <div className="absolute inset-0 opacity-30">
          <svg className="w-full h-full">
            <path
              d="M 0,200 Q 200,180 400,220 T 800,200 L 800,600 L 0,600 Z"
              fill="#22c55e"
              opacity="0.3"
            />
            <path
              d="M 0,180 Q 200,160 400,200 T 800,180"
              stroke="#16a34a"
              strokeWidth="2"
              fill="none"
            />
          </svg>
        </div>

        {/* Hazard Reports */}
        {activeLayers.citizenReports && filteredReports.map((report) => (
          <div
            key={report.id}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
            style={{
              left: `${(report.lng - 68) * 8 + 200}px`,
              top: `${(20 - report.lat) * 15 + 100}px`,
            }}
            onClick={() => setSelectedReport(report)}
          >
            <div
              className={`w-6 h-6 rounded-full border-2 border-white shadow-lg flex items-center justify-center text-xs transition-transform group-hover:scale-125`}
              style={{ backgroundColor: hazardColors[report.type] }}
            >
              {hazardIcons[report.type]}
            </div>
            <div
              className={`absolute top-0 left-0 w-6 h-6 rounded-full animate-ping`}
              style={{ backgroundColor: hazardColors[report.type] }}
              opacity={0.3}
            />
            <div className="absolute top-8 left-1/2 transform -translate-x-1/2 bg-black bg-opacity-75 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
              {report.type.replace('_', ' ')} - {report.reports} reports
            </div>
          </div>
        ))}

        {/* Dynamic Hotspots */}
        <HotspotLayer isVisible={activeLayers.hotspots} />
        
        {/* Social Media Heatmap */}
        <SocialMediaHeatmap isVisible={activeLayers.socialMedia} />

        {/* INCOIS Sensors */}
        {activeLayers.sensors && (
          <>
            <Waves className="absolute w-5 h-5 text-blue-600" style={{ left: '250px', top: '200px' }} />
            <Waves className="absolute w-5 h-5 text-blue-600" style={{ left: '450px', top: '180px' }} />
            <Waves className="absolute w-5 h-5 text-blue-600" style={{ left: '350px', top: '300px' }} />
          </>
        )}

        {/* Selected Report Details */}
        {selectedReport && (
          <div className="absolute top-4 right-4 bg-white p-4 rounded-lg shadow-lg w-80">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold text-lg capitalize">
                {selectedReport.type.replace('_', ' ')} Report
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
                <span className={selectedReport.verified ? 'text-green-600' : 'text-yellow-600'}>
                  {selectedReport.verified ? 'Verified' : 'Pending'}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Reports:</span>
                <span>{selectedReport.reports} citizens</span>
              </div>
              <div className="flex justify-between">
                <span>Severity:</span>
                <span className={`capitalize ${
                  selectedReport.severity === 'high' ? 'text-red-600' : 
                  selectedReport.severity === 'medium' ? 'text-yellow-600' : 'text-green-600'
                }`}>
                  {selectedReport.severity}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Last Update:</span>
                <span>{selectedReport.timestamp}</span>
              </div>
            </div>
            <div className="mt-4 flex space-x-2">
              <button className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700">
                View Details
              </button>
              <button className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700">
                Verify
              </button>
            </div>
          </div>
        )}

        {/* Data Reliability Indicator */}
        <div className="absolute bottom-4 left-4 bg-white p-3 rounded-lg shadow-lg">
          <h4 className="font-semibold text-sm mb-2">Data Reliability</h4>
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