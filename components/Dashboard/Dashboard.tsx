'use client';

import { useState } from 'react';
import { DashboardLayout } from './DashboardLayout';
import { LiveMapDashboard } from './LiveMapDashboard';
import { ReportConsole } from '../Reports/ReportConsole';
import { AlertTriage } from '../Alerts/AlertTriage';
import { Analytics } from '../Analytics/Analytics';
import { AIAssistant } from '../AI/AIAssistant';
import { SystemHealth } from '../SystemHealth/SystemHealth';
import { AdminPanel } from '../Admin/AdminPanel';

export function Dashboard() {
  const [activeTab, setActiveTab] = useState('map');

  const renderActiveComponent = () => {
    switch (activeTab) {
      case 'map':
        return <LiveMapDashboard />;
      case 'reports':
        return <ReportConsole />;
      case 'alerts':
        return <AlertTriage />;
      case 'analytics':
        return <Analytics />;
      case 'ai-assistant':
        return <AIAssistant />;
      case 'health':
        return <SystemHealth />;
      case 'admin':
        return <AdminPanel />;
      default:
        return <LiveMapDashboard />;
    }
  };

  return (
    <DashboardLayout activeTab={activeTab} setActiveTab={setActiveTab}>
      {renderActiveComponent()}
    </DashboardLayout>
  );
}