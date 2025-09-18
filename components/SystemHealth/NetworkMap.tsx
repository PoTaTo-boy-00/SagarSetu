'use client';

import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Wifi, WifiOff, Signal, AlertTriangle } from 'lucide-react';

const regions = [
  { name: 'East Coast', coverage: 92, status: 'good', activeNodes: 45, reports: 127 },
  { name: 'West Coast', coverage: 88, status: 'good', activeNodes: 38, reports: 89 },
  { name: 'South Coast', coverage: 76, status: 'moderate', activeNodes: 23, reports: 31 },
  { name: 'Andaman & Nicobar', coverage: 45, status: 'poor', activeNodes: 8, reports: 4 },
];

const dataNodes = [
  { location: 'Chennai Port', type: 'primary', status: 'online', connectivity: 98, reports: 45 },
  { location: 'Mumbai Harbor', type: 'primary', status: 'online', connectivity: 95, reports: 32 },
  { location: 'Kochi Fisheries', type: 'secondary', status: 'online', connectivity: 87, reports: 23 },
  { location: 'Visakhapatnam', type: 'primary', status: 'degraded', connectivity: 72, reports: 18 },
  { location: 'Goa Tourism Belt', type: 'secondary', status: 'online', connectivity: 89, reports: 28 },
  { location: 'Mangalore Coast', type: 'secondary', status: 'offline', connectivity: 0, reports: 0 },
];

export function NetworkMap() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'good': return 'bg-green-100 text-green-800';
      case 'moderate': return 'bg-yellow-100 text-yellow-800';
      case 'poor': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getNodeStatusIcon = (status: string) => {
    switch (status) {
      case 'online': return <Wifi className="w-4 h-4 text-green-500" />;
      case 'degraded': return <Signal className="w-4 h-4 text-yellow-500" />;
      case 'offline': return <WifiOff className="w-4 h-4 text-red-500" />;
      default: return <AlertTriangle className="w-4 h-4 text-gray-500" />;
    }
  };

  const getNodeStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'bg-green-100 text-green-800';
      case 'degraded': return 'bg-yellow-100 text-yellow-800';
      case 'offline': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Regional Coverage Overview */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Regional Data Coverage</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {regions.map((region, index) => (
            <div key={index} className="bg-gray-50 p-4 rounded-lg">
              <div className="flex justify-between items-center mb-3">
                <h4 className="font-medium">{region.name}</h4>
                <Badge className={getStatusColor(region.status)}>
                  {region.status.toUpperCase()}
                </Badge>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Coverage:</span>
                  <span className="font-medium">{region.coverage}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${
                      region.coverage >= 80 ? 'bg-green-500' : 
                      region.coverage >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${region.coverage}%` }}
                  ></div>
                </div>
                <div className="flex justify-between text-xs text-gray-500">
                  <span>{region.activeNodes} nodes</span>
                  <span>{region.reports} reports</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Data Collection Nodes */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Data Collection Nodes Status</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {dataNodes.map((node, index) => (
            <div key={index} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center space-x-2">
                  {getNodeStatusIcon(node.status)}
                  <div>
                    <h4 className="font-medium">{node.location}</h4>
                    <p className="text-sm text-gray-600 capitalize">{node.type} node</p>
                  </div>
                </div>
                <Badge className={getNodeStatusColor(node.status)}>
                  {node.status.toUpperCase()}
                </Badge>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Connectivity:</span>
                  <span className="font-medium">{node.connectivity}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${
                      node.connectivity >= 90 ? 'bg-green-500' : 
                      node.connectivity >= 70 ? 'bg-yellow-500' : 
                      node.connectivity > 0 ? 'bg-red-500' : 'bg-gray-400'
                    }`}
                    style={{ width: `${node.connectivity}%` }}
                  ></div>
                </div>
                <div className="flex justify-between text-xs text-gray-500">
                  <span>Reports today: {node.reports}</span>
                  <span>
                    {node.status === 'offline' ? 'Offline since 2h ago' :
                     node.status === 'degraded' ? 'Issues detected' : 'Operational'}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Network Health Map Visualization */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Network Health Visualization</h3>
        <div className="relative bg-blue-50 rounded-lg h-96 overflow-hidden">
          {/* Simplified India Coastline */}
          <svg className="w-full h-full" viewBox="0 0 400 300">
            {/* India coastline outline */}
            <path
              d="M 50,50 Q 100,40 150,60 T 250,50 Q 300,60 350,80 L 350,150 Q 340,200 320,220 Q 280,250 240,240 Q 200,230 180,200 Q 160,180 140,200 Q 120,220 100,200 Q 80,180 70,150 L 50,50 Z"
              fill="none"
              stroke="#16a34a"
              strokeWidth="2"
              opacity="0.5"
            />
            
            {/* Data nodes */}
            <circle cx="120" cy="180" r="8" fill="#22c55e" opacity="0.8" />
            <circle cx="180" cy="160" r="8" fill="#22c55e" opacity="0.8" />
            <circle cx="220" cy="140" r="8" fill="#eab308" opacity="0.8" />
            <circle cx="280" cy="120" r="8" fill="#22c55e" opacity="0.8" />
            <circle cx="320" cy="140" r="8" fill="#ef4444" opacity="0.8" />
            <circle cx="300" cy="180" r="8" fill="#22c55e" opacity="0.8" />
            
            {/* Connection lines */}
            <line x1="120" y1="180" x2="180" y2="160" stroke="#22c55e" strokeWidth="2" opacity="0.6" />
            <line x1="180" y1="160" x2="220" y2="140" stroke="#eab308" strokeWidth="2" opacity="0.6" />
            <line x1="220" y1="140" x2="280" y2="120" stroke="#22c55e" strokeWidth="2" opacity="0.6" />
            <line x1="280" y1="120" x2="300" y2="180" stroke="#22c55e" strokeWidth="2" opacity="0.6" />
            
            {/* Coverage areas */}
            <circle cx="120" cy="180" r="25" fill="#22c55e" opacity="0.2" />
            <circle cx="180" cy="160" r="30" fill="#22c55e" opacity="0.2" />
            <circle cx="220" cy="140" r="20" fill="#eab308" opacity="0.2" />
            <circle cx="280" cy="120" r="35" fill="#22c55e" opacity="0.2" />
            <circle cx="300" cy="180" r="25" fill="#22c55e" opacity="0.2" />
          </svg>
          
          {/* Legend */}
          <div className="absolute bottom-4 right-4 bg-white p-3 rounded-lg shadow-sm">
            <h4 className="text-sm font-medium mb-2">Network Status</h4>
            <div className="space-y-1 text-xs">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <span>Online (Good)</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <span>Degraded</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <span>Offline</span>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}