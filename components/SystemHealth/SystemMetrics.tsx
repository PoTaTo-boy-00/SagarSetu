'use client';

import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Server, Database, Cpu, HardDrive, Wifi, Clock } from 'lucide-react';

const performanceData = [
  { time: '00:00', cpu: 45, memory: 62, disk: 23, network: 78 },
  { time: '06:00', cpu: 52, memory: 68, disk: 25, network: 85 },
  { time: '12:00', cpu: 78, memory: 85, disk: 32, network: 92 },
  { time: '18:00', cpu: 65, memory: 72, disk: 28, network: 88 },
];

const throughputData = [
  { time: '00:00', requests: 450, reports: 12, alerts: 2 },
  { time: '06:00', requests: 680, reports: 18, alerts: 3 },
  { time: '12:00', requests: 1240, reports: 35, alerts: 6 },
  { time: '18:00', requests: 920, reports: 28, alerts: 4 },
];

const systemComponents = [
  { name: 'Web Application', cpu: 35, memory: 45, status: 'healthy', uptime: 99.8 },
  { name: 'AI Processing Engine', cpu: 78, memory: 82, status: 'healthy', uptime: 98.5 },
  { name: 'Database Cluster', cpu: 42, memory: 67, status: 'healthy', uptime: 99.9 },
  { name: 'API Gateway', cpu: 28, memory: 34, status: 'healthy', uptime: 99.7 },
  { name: 'Mobile Backend', cpu: 65, memory: 71, status: 'warning', uptime: 97.2 },
  { name: 'Analytics Engine', cpu: 55, memory: 63, status: 'healthy', uptime: 98.8 },
];

export function SystemMetrics() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'healthy': return 'text-green-600';
      case 'warning': return 'text-yellow-600';
      case 'critical': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const getStatusBg = (status: string) => {
    switch (status) {
      case 'healthy': return 'bg-green-100';
      case 'warning': return 'bg-yellow-100';
      case 'critical': return 'bg-red-100';
      default: return 'bg-gray-100';
    }
  };

  const getResourceColor = (usage: number) => {
    if (usage >= 80) return 'text-red-600';
    if (usage >= 60) return 'text-yellow-600';
    return 'text-green-600';
  };

  return (
    <div className="space-y-6">
      {/* System Resource Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <Cpu className="w-8 h-8 text-blue-600" />
            <div>
              <div className="text-sm text-gray-600">CPU Usage</div>
              <div className="text-2xl font-bold text-blue-600">65%</div>
              <div className="text-xs text-gray-500">Average across nodes</div>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <Server className="w-8 h-8 text-green-600" />
            <div>
              <div className="text-sm text-gray-600">Memory</div>
              <div className="text-2xl font-bold text-green-600">72%</div>
              <div className="text-xs text-gray-500">8.7GB / 12GB used</div>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <HardDrive className="w-8 h-8 text-purple-600" />
            <div>
              <div className="text-sm text-gray-600">Storage</div>
              <div className="text-2xl font-bold text-purple-600">28%</div>
              <div className="text-xs text-gray-500">280GB / 1TB used</div>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <Wifi className="w-8 h-8 text-orange-600" />
            <div>
              <div className="text-sm text-gray-600">Network I/O</div>
              <div className="text-2xl font-bold text-orange-600">88%</div>
              <div className="text-xs text-gray-500">85Mbps throughput</div>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Performance Trends */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">System Performance Trends</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="cpu" stroke="#3b82f6" strokeWidth={2} name="CPU %" />
              <Line type="monotone" dataKey="memory" stroke="#10b981" strokeWidth={2} name="Memory %" />
              <Line type="monotone" dataKey="disk" stroke="#8b5cf6" strokeWidth={2} name="Disk I/O %" />
              <Line type="monotone" dataKey="network" stroke="#f59e0b" strokeWidth={2} name="Network %" />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Throughput Analysis */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">System Throughput</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={throughputData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip />
              <Area type="monotone" dataKey="requests" stackId="1" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} />
              <Area type="monotone" dataKey="reports" stackId="2" stroke="#10b981" fill="#10b981" fillOpacity={0.6} />
              <Area type="monotone" dataKey="alerts" stackId="3" stroke="#ef4444" fill="#ef4444" fillOpacity={0.6} />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        {/* Component Details */}
        <Card className="p-6 lg:col-span-2">
          <h3 className="text-lg font-semibold mb-4">Component Resource Usage</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {systemComponents.map((component, index) => (
              <div key={index} className={`p-4 rounded-lg border ${getStatusBg(component.status)}`}>
                <div className="flex justify-between items-center mb-3">
                  <h4 className="font-medium">{component.name}</h4>
                  <span className={`text-xs px-2 py-1 rounded-full ${getStatusBg(component.status)} ${getStatusColor(component.status)} font-medium`}>
                    {component.status.toUpperCase()}
                  </span>
                </div>
                
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>CPU</span>
                      <span className={`font-medium ${getResourceColor(component.cpu)}`}>
                        {component.cpu}%
                      </span>
                    </div>
                    <Progress value={component.cpu} className="h-2" />
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Memory</span>
                      <span className={`font-medium ${getResourceColor(component.memory)}`}>
                        {component.memory}%
                      </span>
                    </div>
                    <Progress value={component.memory} className="h-2" />
                  </div>
                  
                  <div className="flex justify-between items-center text-xs text-gray-500">
                    <div className="flex items-center space-x-1">
                      <Clock className="w-3 h-3" />
                      <span>Uptime: {component.uptime}%</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Detailed Metrics */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Detailed System Metrics</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <h4 className="font-medium mb-3 flex items-center">
              <Database className="w-4 h-4 mr-2" />
              Database Performance
            </h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Query Response Time:</span>
                <span className="font-medium text-green-600">12ms</span>
              </div>
              <div className="flex justify-between">
                <span>Connection Pool:</span>
                <span className="font-medium text-blue-600">78% used</span>
              </div>
              <div className="flex justify-between">
                <span>Cache Hit Rate:</span>
                <span className="font-medium text-green-600">94.2%</span>
              </div>
              <div className="flex justify-between">
                <span>Active Queries:</span>
                <span className="font-medium">23</span>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="font-medium mb-3 flex items-center">
              <Server className="w-4 h-4 mr-2" />
              API Performance
            </h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Avg Response Time:</span>
                <span className="font-medium text-green-600">245ms</span>
              </div>
              <div className="flex justify-between">
                <span>Error Rate:</span>
                <span className="font-medium text-green-600">0.12%</span>
              </div>
              <div className="flex justify-between">
                <span>Rate Limit Usage:</span>
                <span className="font-medium text-yellow-600">67%</span>
              </div>
              <div className="flex justify-between">
                <span>Active Connections:</span>
                <span className="font-medium">1,247</span>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="font-medium mb-3 flex items-center">
              <Cpu className="w-4 h-4 mr-2" />
              Processing Stats
            </h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Reports Processed:</span>
                <span className="font-medium text-blue-600">2,847</span>
              </div>
              <div className="flex justify-between">
                <span>AI Analysis Queue:</span>
                <span className="font-medium text-green-600">0</span>
              </div>
              <div className="flex justify-between">
                <span>Processing Rate:</span>
                <span className="font-medium text-green-600">98.7/min</span>
              </div>
              <div className="flex justify-between">
                <span>Failed Processes:</span>
                <span className="font-medium text-red-600">3</span>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="font-medium mb-3 flex items-center">
              <Wifi className="w-4 h-4 mr-2" />
              Network Stats
            </h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Bandwidth Usage:</span>
                <span className="font-medium text-blue-600">85 Mbps</span>
              </div>
              <div className="flex justify-between">
                <span>Latency (Avg):</span>
                <span className="font-medium text-green-600">23ms</span>
              </div>
              <div className="flex justify-between">
                <span>Packet Loss:</span>
                <span className="font-medium text-green-600">0.01%</span>
              </div>
              <div className="flex justify-between">
                <span>CDN Hit Rate:</span>
                <span className="font-medium text-green-600">89.3%</span>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}