'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { UserManagement } from './UserManagement';
import { SystemSettings } from './SystemSettings';
import { Users, Settings, Shield, BarChart3, Database, Activity } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

type AdminView = 'overview' | 'users' | 'settings' | 'logs' | 'backup';

const systemStats = [
  { name: 'Total Users', value: '2,847', change: '+12%', color: 'text-blue-600' },
  { name: 'Active Sessions', value: '834', change: '+5%', color: 'text-green-600' },
  { name: 'System Uptime', value: '99.8%', change: '0%', color: 'text-green-600' },
  { name: 'Data Storage', value: '2.4 TB', change: '+8%', color: 'text-purple-600' },
];

const recentLogs = [
  { timestamp: '2025-01-15 14:30:22', level: 'INFO', message: 'New user registration: analyst@kerala.gov.in' },
  { timestamp: '2025-01-15 14:28:15', level: 'WARNING', message: 'API rate limit reached for social media service' },
  { timestamp: '2025-01-15 14:25:03', level: 'INFO', message: 'System backup completed successfully' },
  { timestamp: '2025-01-15 14:20:45', level: 'ERROR', message: 'Failed to process satellite data feed' },
  { timestamp: '2025-01-15 14:15:30', level: 'INFO', message: 'INCOIS alert sent successfully (ID: ALT-2025-0115-003)' },
];

export function AdminPanel() {
  const [activeView, setActiveView] = useState<AdminView>('overview');
  const { hasPermission } = useAuth();

  if (!hasPermission('admin')) {
    return (
      <div className="p-6">
        <Card className="p-8 text-center">
          <Shield className="w-12 h-12 mx-auto mb-4 text-gray-400" />
          <h3 className="text-lg font-medium text-gray-800 mb-2">Access Denied</h3>
          <p className="text-gray-600">You don't have permission to access the administration panel.</p>
        </Card>
      </div>
    );
  }

  const views = [
    { id: 'overview', name: 'System Overview', icon: BarChart3 },
    { id: 'users', name: 'User Management', icon: Users },
    { id: 'settings', name: 'System Settings', icon: Settings },
    { id: 'logs', name: 'System Logs', icon: Activity },
    { id: 'backup', name: 'Backup & Recovery', icon: Database },
  ];

  const renderActiveView = () => {
    switch (activeView) {
      case 'users':
        return <UserManagement />;
      case 'settings':
        return <SystemSettings />;
      case 'logs':
        return (
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">System Logs</h3>
            <div className="space-y-2">
              {recentLogs.map((log, index) => (
                <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                  <Badge variant="outline" className={
                    log.level === 'ERROR' ? 'text-red-600' :
                    log.level === 'WARNING' ? 'text-yellow-600' :
                    'text-blue-600'
                  }>
                    {log.level}
                  </Badge>
                  <div className="flex-1">
                    <div className="text-sm text-gray-800">{log.message}</div>
                    <div className="text-xs text-gray-500">{log.timestamp}</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        );
      case 'backup':
        return (
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Backup & Recovery</h3>
            <div className="space-y-4">
              <div className="bg-green-50 p-4 rounded-lg">
                <h4 className="font-medium text-green-800">Last Backup</h4>
                <p className="text-sm text-green-600">January 15, 2025 at 02:00 AM</p>
                <p className="text-xs text-green-500">Size: 2.4 GB • Status: Completed</p>
              </div>
              <div className="flex space-x-2">
                <Button>Create Backup Now</Button>
                <Button variant="outline">Schedule Backup</Button>
                <Button variant="outline">Restore from Backup</Button>
              </div>
            </div>
          </Card>
        );
      default:
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {systemStats.map((stat, index) => (
                <Card key={index} className="p-4">
                  <div className="text-center">
                    <div className={`text-3xl font-bold ${stat.color}`}>{stat.value}</div>
                    <div className="text-sm text-gray-600">{stat.name}</div>
                    <div className="text-xs text-green-600">{stat.change} this month</div>
                  </div>
                </Card>
              ))}
            </div>
            
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Recent System Activity</h3>
              <div className="space-y-2">
                {recentLogs.slice(0, 3).map((log, index) => (
                  <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                    <Badge variant="outline" className={
                      log.level === 'ERROR' ? 'text-red-600' :
                      log.level === 'WARNING' ? 'text-yellow-600' :
                      'text-blue-600'
                    }>
                      {log.level}
                    </Badge>
                    <div className="flex-1">
                      <div className="text-sm text-gray-800">{log.message}</div>
                      <div className="text-xs text-gray-500">{log.timestamp}</div>
                    </div>
                  </div>
                ))}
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
          <h2 className="text-2xl font-bold text-gray-800">Administration Panel</h2>
          <p className="text-gray-600">System management and configuration</p>
        </div>
        <Badge className="bg-red-100 text-red-800">
          Admin Access
        </Badge>
      </div>

      {/* View Selector */}
      <Card className="p-4">
        <div className="flex space-x-2">
          {views.map((view) => (
            <Button
              key={view.id}
              variant={activeView === view.id ? 'default' : 'outline'}
              onClick={() => setActiveView(view.id as AdminView)}
              className="flex items-center space-x-2"
            >
              <view.icon className="w-4 h-4" />
              <span>{view.name}</span>
            </Button>
          ))}
        </div>
      </Card>

      {/* Active View */}
      {renderActiveView()}
    </div>
  );
}