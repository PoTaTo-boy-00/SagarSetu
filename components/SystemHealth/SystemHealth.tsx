'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { NetworkMap } from './NetworkMap';
import { PublicTrustMetrics } from './PublicTrustMetrics';
import { SystemMetrics } from './SystemMetrics';
import { Activity, Wifi, Database, AlertTriangle, CheckCircle, Clock } from 'lucide-react';

const systemComponents = [
  { name: 'Report Processing Engine', status: 'healthy', uptime: 99.8, lastCheck: '2 minutes ago' },
  { name: 'AI Analysis Module', status: 'healthy', uptime: 98.5, lastCheck: '1 minute ago' },
  { name: 'INCOIS API Integration', status: 'warning', uptime: 95.2, lastCheck: '5 minutes ago' },
  { name: 'Social Media Monitor', status: 'healthy', uptime: 97.9, lastCheck: '3 minutes ago' },
  { name: 'Satellite Data Feed', status: 'healthy', uptime: 99.1, lastCheck: '1 minute ago' },
  { name: 'Mobile App Backend', status: 'degraded', uptime: 92.3, lastCheck: '8 minutes ago' },
];

export function SystemHealth() {
  const [activeView, setActiveView] = useState<'overview' | 'network' | 'trust' | 'metrics'>('overview');

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'healthy': return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'warning': return <AlertTriangle className="w-4 h-4 text-yellow-500" />;
      case 'degraded': return <AlertTriangle className="w-4 h-4 text-red-500" />;
      default: return <Activity className="w-4 h-4 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'healthy': return 'bg-green-100 text-green-800';
      case 'warning': return 'bg-yellow-100 text-yellow-800';
      case 'degraded': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const renderActiveView = () => {
    switch (activeView) {
      case 'network':
        return <NetworkMap />;
      case 'trust':
        return <PublicTrustMetrics />;
      case 'metrics':
        return <SystemMetrics />;
      default:
        return (
          <div className="space-y-6">
            {/* Live System Status */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">System Component Status</h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {systemComponents.map((component, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-2">
                        {getStatusIcon(component.status)}
                        <span className="font-medium">{component.name}</span>
                      </div>
                      <Badge className={getStatusColor(component.status)}>
                        {component.status.toUpperCase()}
                      </Badge>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Uptime:</span>
                        <span className="font-medium">{component.uptime}%</span>
                      </div>
                      <Progress value={component.uptime} className="h-2" />
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <div className="flex items-center space-x-1">
                          <Clock className="w-3 h-3" />
                          <span>Last check: {component.lastCheck}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Live Counters */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card className="p-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-1">247</div>
                  <div className="text-sm text-gray-600">Reports Today</div>
                  <div className="text-xs text-green-600">+15% vs yesterday</div>
                </div>
              </Card>
              <Card className="p-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">189</div>
                  <div className="text-sm text-gray-600">AI Verified</div>
                  <div className="text-xs text-green-600">76.5% accuracy</div>
                </div>
              </Card>
              <Card className="p-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-600">58</div>
                  <div className="text-sm text-gray-600">Manual Reviews</div>
                  <div className="text-xs text-blue-600">23.5% of total</div>
                </div>
              </Card>
              <Card className="p-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600">15</div>
                  <div className="text-sm text-gray-600">INCOIS Alerts</div>
                  <div className="text-xs text-green-600">98% delivery rate</div>
                </div>
              </Card>
            </div>

            {/* API Health */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">API & Integration Health</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="flex items-center justify-center mb-2">
                    <div className="w-4 h-4 rounded-full bg-green-500 mr-2"></div>
                    <span className="font-medium">INCOIS API</span>
                  </div>
                  <div className="text-2xl font-bold text-green-600 mb-1">2.3s</div>
                  <div className="text-sm text-gray-600">Average Response</div>
                  <div className="text-xs text-green-600">Within SLA</div>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center mb-2">
                    <div className="w-4 h-4 rounded-full bg-green-500 mr-2"></div>
                    <span className="font-medium">Mobile App API</span>
                  </div>
                  <div className="text-2xl font-bold text-green-600">1.8s</div>
                  <div className="text-sm text-gray-600">Average Response</div>
                  <div className="text-xs text-green-600">Optimal</div>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center mb-2">
                    <div className="w-4 h-4 rounded-full bg-yellow-500 mr-2"></div>
                    <span className="font-medium">Social Media API</span>
                  </div>
                  <div className="text-2xl font-bold text-yellow-600">4.7s</div>
                  <div className="text-sm text-gray-600">Average Response</div>
                  <div className="text-xs text-yellow-600">Rate limited</div>
                </div>
              </div>
            </Card>

            {/* Recent Alerts */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">System Alerts & Notifications</h3>
              <div className="space-y-3">
                <div className="bg-yellow-50 p-3 rounded-lg border-l-4 border-yellow-400">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium text-yellow-800">INCOIS API Slow Response</div>
                      <div className="text-sm text-yellow-600">Response times above 4s threshold</div>
                    </div>
                    <div className="text-xs text-yellow-500">5 minutes ago</div>
                  </div>
                </div>
                <div className="bg-red-50 p-3 rounded-lg border-l-4 border-red-400">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium text-red-800">Mobile App Backend Degraded</div>
                      <div className="text-sm text-red-600">Increased error rate (3.2%)</div>
                    </div>
                    <div className="text-xs text-red-500">8 minutes ago</div>
                  </div>
                </div>
                <div className="bg-green-50 p-3 rounded-lg border-l-4 border-green-400">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium text-green-800">High Report Volume Handled</div>
                      <div className="text-sm text-green-600">Successfully processed 340% spike</div>
                    </div>
                    <div className="text-xs text-green-500">15 minutes ago</div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        );
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">System Health & Public Trust Dashboard</h2>
          <p className="text-gray-600">Real-time monitoring of system performance and data reliability</p>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
          <span className="text-sm text-gray-600">All Systems Operational</span>
        </div>
      </div>

      {/* View Selector */}
      <Card className="p-4">
        <div className="flex space-x-2">
          <Button
            variant={activeView === 'overview' ? 'default' : 'outline'}
            onClick={() => setActiveView('overview')}
            className="flex items-center space-x-2"
          >
            <Activity className="w-4 h-4" />
            <span>System Overview</span>
          </Button>
          <Button
            variant={activeView === 'network' ? 'default' : 'outline'}
            onClick={() => setActiveView('network')}
            className="flex items-center space-x-2"
          >
            <Wifi className="w-4 h-4" />
            <span>Network Health</span>
          </Button>
          <Button
            variant={activeView === 'trust' ? 'default' : 'outline'}
            onClick={() => setActiveView('trust')}
            className="flex items-center space-x-2"
          >
            <CheckCircle className="w-4 h-4" />
            <span>Public Trust</span>
          </Button>
          <Button
            variant={activeView === 'metrics' ? 'default' : 'outline'}
            onClick={() => setActiveView('metrics')}
            className="flex items-center space-x-2"
          >
            <Database className="w-4 h-4" />
            <span>Detailed Metrics</span>
          </Button>
        </div>
      </Card>

      {/* Active View */}
      {renderActiveView()}
    </div>
  );
}