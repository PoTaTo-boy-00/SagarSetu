'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { AlertTriangle, Send, Clock, MapPin, Users, TrendingUp } from 'lucide-react';
import { AlertDraftModal } from './AlertDraftModal';

interface AlertCluster {
  id: string;
  hazardType: string;
  location: string;
  confidence: number;
  reportCount: number;
  severity: 'low' | 'medium' | 'high';
  lastUpdate: string;
  affectedArea: string;
  population: number;
  evidence: {
    citizenReports: number;
    satelliteConfirmed: boolean;
    sensorData: boolean;
    socialMediaMentions: number;
  };
}

const mockClusters: AlertCluster[] = [
  {
    id: 'AC001',
    hazardType: 'Oil Spill',
    location: 'Chennai Port Area',
    confidence: 94,
    reportCount: 27,
    severity: 'high',
    lastUpdate: '15 minutes ago',
    affectedArea: '12.5 km²',
    population: 15000,
    evidence: {
      citizenReports: 27,
      satelliteConfirmed: true,
      sensorData: true,
      socialMediaMentions: 45
    }
  },
  {
    id: 'AC002',
    hazardType: 'High Waves',
    location: 'Goa Coastal Belt',
    confidence: 87,
    reportCount: 18,
    severity: 'medium',
    lastUpdate: '32 minutes ago',
    affectedArea: '25.3 km²',
    population: 8500,
    evidence: {
      citizenReports: 18,
      satelliteConfirmed: false,
      sensorData: true,
      socialMediaMentions: 23
    }
  },
  {
    id: 'AC003',
    hazardType: 'Coastal Erosion',
    location: 'Kovalam Beach',
    confidence: 91,
    reportCount: 12,
    severity: 'high',
    lastUpdate: '1 hour ago',
    affectedArea: '3.8 km²',
    population: 2200,
    evidence: {
      citizenReports: 12,
      satelliteConfirmed: true,
      sensorData: false,
      socialMediaMentions: 8
    }
  }
];

export function AlertTriage() {
  const [clusters] = useState(mockClusters);
  const [selectedCluster, setSelectedCluster] = useState<AlertCluster | null>(null);
  const [showDraftModal, setShowDraftModal] = useState(false);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default: return 'bg-green-100 text-green-800 border-green-200';
    }
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 90) return 'text-green-600';
    if (confidence >= 75) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Alert Triage & Integration Panel</h2>
          <p className="text-gray-600">AI-identified high-confidence clusters for INCOIS alert generation</p>
        </div>
        <div className="flex items-center space-x-4">
          <Badge variant="outline" className="px-3 py-1 text-red-600">
            {clusters.filter(c => c.severity === 'high').length} High Priority
          </Badge>
          <div className="flex items-center space-x-2 text-sm text-green-600">
            <div className="w-2 h-2 rounded-full bg-green-500"></div>
            <span>INCOIS API Connected</span>
          </div>
        </div>
      </div>

      {/* High-Confidence Clusters */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {clusters.map((cluster) => (
          <Card key={cluster.id} className="p-6 hover:shadow-lg transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-semibold flex items-center">
                  <AlertTriangle className="w-5 h-5 mr-2 text-red-500" />
                  {cluster.hazardType}
                </h3>
                <div className="flex items-center space-x-2 text-sm text-gray-600 mt-1">
                  <MapPin className="w-4 h-4" />
                  <span>{cluster.location}</span>
                </div>
              </div>
              <Badge className={getSeverityColor(cluster.severity)}>
                {cluster.severity.toUpperCase()}
              </Badge>
            </div>

            <div className="space-y-3 mb-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">AI Confidence:</span>
                <span className={`font-semibold ${getConfidenceColor(cluster.confidence)}`}>
                  {cluster.confidence}%
                </span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Citizen Reports:</span>
                <span className="font-medium">{cluster.reportCount}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Affected Area:</span>
                <span className="font-medium">{cluster.affectedArea}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Population at Risk:</span>
                <span className="font-medium">{cluster.population.toLocaleString()}</span>
              </div>
            </div>

            {/* Evidence Summary */}
            <div className="mb-4">
              <h4 className="text-sm font-medium mb-2">Evidence Trail</h4>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className={`flex items-center space-x-1 ${cluster.evidence.citizenReports > 0 ? 'text-green-600' : 'text-gray-400'}`}>
                  <Users className="w-3 h-3" />
                  <span>{cluster.evidence.citizenReports} Reports</span>
                </div>
                <div className={`flex items-center space-x-1 ${cluster.evidence.satelliteConfirmed ? 'text-green-600' : 'text-gray-400'}`}>
                  <span>🛰️</span>
                  <span>Satellite {cluster.evidence.satelliteConfirmed ? '✓' : '✗'}</span>
                </div>
                <div className={`flex items-center space-x-1 ${cluster.evidence.sensorData ? 'text-green-600' : 'text-gray-400'}`}>
                  <span>📡</span>
                  <span>Sensor {cluster.evidence.sensorData ? '✓' : '✗'}</span>
                </div>
                <div className={`flex items-center space-x-1 ${cluster.evidence.socialMediaMentions > 0 ? 'text-green-600' : 'text-gray-400'}`}>
                  <TrendingUp className="w-3 h-3" />
                  <span>{cluster.evidence.socialMediaMentions} Social</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
              <div className="flex items-center space-x-1">
                <Clock className="w-3 h-3" />
                <span>Updated {cluster.lastUpdate}</span>
              </div>
            </div>

            <div className="space-y-2">
              <Button
                className="w-full bg-orange-600 hover:bg-orange-700"
                onClick={() => {
                  setSelectedCluster(cluster);
                  setShowDraftModal(true);
                }}
              >
                <Send className="w-4 h-4 mr-2" />
                Generate INCOIS Alert
              </Button>
              <Button variant="outline" className="w-full" size="sm">
                View Detailed Analysis
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* API Status Panel */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">INCOIS Integration Status</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="w-3 h-3 rounded-full bg-green-500 mx-auto mb-2"></div>
            <div className="text-sm font-medium">API Connection</div>
            <div className="text-xs text-green-600">Active</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">12</div>
            <div className="text-sm font-medium">Alerts Sent Today</div>
            <div className="text-xs text-gray-500">98% Success Rate</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">2.3s</div>
            <div className="text-sm font-medium">Avg Response Time</div>
            <div className="text-xs text-gray-500">Last 24h</div>
          </div>
        </div>
      </Card>

      {/* Alert Draft Modal */}
      {showDraftModal && selectedCluster && (
        <AlertDraftModal
          cluster={selectedCluster}
          isOpen={showDraftModal}
          onClose={() => {
            setShowDraftModal(false);
            setSelectedCluster(null);
          }}
        />
      )}
    </div>
  );
}