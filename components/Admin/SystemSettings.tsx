'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';

export function SystemSettings() {
  const [settings, setSettings] = useState({
    // AI & Processing
    aiProcessingEnabled: true,
    confidenceThreshold: '75',
    autoVerificationEnabled: true,
    maxProcessingQueue: '100',
    
    // Alerts & Notifications
    alertingEnabled: true,
    incoisIntegration: true,
    autoEscalation: false,
    alertRetentionDays: '90',
    
    // Data & Storage
    dataRetentionDays: '365',
    backupFrequency: 'daily',
    maxFileSize: '10',
    compressionEnabled: true,
    
    // Security
    sessionTimeout: '30',
    maxFailedLogins: '5',
    requireMFA: false,
    passwordComplexity: 'medium',
    
    // API & Integration
    rateLimit: '1000',
    apiTimeout: '30',
    retryAttempts: '3',
    webhookEnabled: true,
    
    // Monitoring
    healthCheckInterval: '5',
    alertThreshold: '80',
    logLevel: 'info',
    metricsRetention: '30'
  });

  const handleSave = () => {
    // Simulate saving settings
    toast.success('Settings saved successfully');
  };

  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset all settings to defaults?')) {
      // Reset to defaults
      toast.success('Settings reset to defaults');
    }
  };

  const updateSetting = (key: string, value: string | boolean) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* AI & Processing Settings */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">AI & Processing</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label htmlFor="aiProcessing">AI Processing Enabled</Label>
              <Switch
                id="aiProcessing"
                checked={settings.aiProcessingEnabled}
                onCheckedChange={(checked) => updateSetting('aiProcessingEnabled', checked)}
              />
            </div>
            
            <div>
              <Label htmlFor="confidenceThreshold">Confidence Threshold (%)</Label>
              <Input
                id="confidenceThreshold"
                type="number"
                value={settings.confidenceThreshold}
                onChange={(e) => updateSetting('confidenceThreshold', e.target.value)}
                min="1"
                max="100"
              />
            </div>
            
            <div className="flex items-center justify-between">
              <Label htmlFor="autoVerification">Auto-verification Enabled</Label>
              <Switch
                id="autoVerification"
                checked={settings.autoVerificationEnabled}
                onCheckedChange={(checked) => updateSetting('autoVerificationEnabled', checked)}
              />
            </div>
            
            <div>
              <Label htmlFor="maxQueue">Max Processing Queue Size</Label>
              <Input
                id="maxQueue"
                type="number"
                value={settings.maxProcessingQueue}
                onChange={(e) => updateSetting('maxProcessingQueue', e.target.value)}
              />
            </div>
          </div>
        </Card>

        {/* Alerts & Notifications */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Alerts & Notifications</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label htmlFor="alerting">Alerting System Enabled</Label>
              <Switch
                id="alerting"
                checked={settings.alertingEnabled}
                onCheckedChange={(checked) => updateSetting('alertingEnabled', checked)}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <Label htmlFor="incois">INCOIS Integration</Label>
              <Switch
                id="incois"
                checked={settings.incoisIntegration}
                onCheckedChange={(checked) => updateSetting('incoisIntegration', checked)}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <Label htmlFor="autoEscalation">Auto-escalation</Label>
              <Switch
                id="autoEscalation"
                checked={settings.autoEscalation}
                onCheckedChange={(checked) => updateSetting('autoEscalation', checked)}
              />
            </div>
            
            <div>
              <Label htmlFor="alertRetention">Alert Retention (Days)</Label>
              <Input
                id="alertRetention"
                type="number"
                value={settings.alertRetentionDays}
                onChange={(e) => updateSetting('alertRetentionDays', e.target.value)}
              />
            </div>
          </div>
        </Card>

        {/* Data & Storage */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Data & Storage</h3>
          <div className="space-y-4">
            <div>
              <Label htmlFor="dataRetention">Data Retention (Days)</Label>
              <Input
                id="dataRetention"
                type="number"
                value={settings.dataRetentionDays}
                onChange={(e) => updateSetting('dataRetentionDays', e.target.value)}
              />
            </div>
            
            <div>
              <Label htmlFor="backupFreq">Backup Frequency</Label>
              <Select 
                value={settings.backupFrequency} 
                onValueChange={(value) => updateSetting('backupFrequency', value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="hourly">Hourly</SelectItem>
                  <SelectItem value="daily">Daily</SelectItem>
                  <SelectItem value="weekly">Weekly</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label htmlFor="maxFileSize">Max File Size (MB)</Label>
              <Input
                id="maxFileSize"
                type="number"
                value={settings.maxFileSize}
                onChange={(e) => updateSetting('maxFileSize', e.target.value)}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <Label htmlFor="compression">Data Compression</Label>
              <Switch
                id="compression"
                checked={settings.compressionEnabled}
                onCheckedChange={(checked) => updateSetting('compressionEnabled', checked)}
              />
            </div>
          </div>
        </Card>

        {/* Security Settings */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Security</h3>
          <div className="space-y-4">
            <div>
              <Label htmlFor="sessionTimeout">Session Timeout (Minutes)</Label>
              <Input
                id="sessionTimeout"
                type="number"
                value={settings.sessionTimeout}
                onChange={(e) => updateSetting('sessionTimeout', e.target.value)}
              />
            </div>
            
            <div>
              <Label htmlFor="maxFailedLogins">Max Failed Login Attempts</Label>
              <Input
                id="maxFailedLogins"
                type="number"
                value={settings.maxFailedLogins}
                onChange={(e) => updateSetting('maxFailedLogins', e.target.value)}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <Label htmlFor="mfa">Require Multi-Factor Authentication</Label>
              <Switch
                id="mfa"
                checked={settings.requireMFA}
                onCheckedChange={(checked) => updateSetting('requireMFA', checked)}
              />
            </div>
            
            <div>
              <Label htmlFor="passwordComplexity">Password Complexity</Label>
              <Select 
                value={settings.passwordComplexity} 
                onValueChange={(value) => updateSetting('passwordComplexity', value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </Card>

        {/* API & Integration */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">API & Integration</h3>
          <div className="space-y-4">
            <div>
              <Label htmlFor="rateLimit">API Rate Limit (requests/hour)</Label>
              <Input
                id="rateLimit"
                type="number"
                value={settings.rateLimit}
                onChange={(e) => updateSetting('rateLimit', e.target.value)}
              />
            </div>
            
            <div>
              <Label htmlFor="apiTimeout">API Timeout (seconds)</Label>
              <Input
                id="apiTimeout"
                type="number"
                value={settings.apiTimeout}
                onChange={(e) => updateSetting('apiTimeout', e.target.value)}
              />
            </div>
            
            <div>
              <Label htmlFor="retryAttempts">Retry Attempts</Label>
              <Input
                id="retryAttempts"
                type="number"
                value={settings.retryAttempts}
                onChange={(e) => updateSetting('retryAttempts', e.target.value)}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <Label htmlFor="webhook">Webhook Notifications</Label>
              <Switch
                id="webhook"
                checked={settings.webhookEnabled}
                onCheckedChange={(checked) => updateSetting('webhookEnabled', checked)}
              />
            </div>
          </div>
        </Card>

        {/* Monitoring */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Monitoring</h3>
          <div className="space-y-4">
            <div>
              <Label htmlFor="healthCheck">Health Check Interval (minutes)</Label>
              <Input
                id="healthCheck"
                type="number"
                value={settings.healthCheckInterval}
                onChange={(e) => updateSetting('healthCheckInterval', e.target.value)}
              />
            </div>
            
            <div>
              <Label htmlFor="alertThreshold">System Alert Threshold (%)</Label>
              <Input
                id="alertThreshold"
                type="number"
                value={settings.alertThreshold}
                onChange={(e) => updateSetting('alertThreshold', e.target.value)}
              />
            </div>
            
            <div>
              <Label htmlFor="logLevel">Log Level</Label>
              <Select 
                value={settings.logLevel} 
                onValueChange={(value) => updateSetting('logLevel', value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="debug">Debug</SelectItem>
                  <SelectItem value="info">Info</SelectItem>
                  <SelectItem value="warning">Warning</SelectItem>
                  <SelectItem value="error">Error</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label htmlFor="metricsRetention">Metrics Retention (Days)</Label>
              <Input
                id="metricsRetention"
                type="number"
                value={settings.metricsRetention}
                onChange={(e) => updateSetting('metricsRetention', e.target.value)}
              />
            </div>
          </div>
        </Card>
      </div>

      {/* Save/Reset Actions */}
      <Card className="p-6">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="text-lg font-semibold">Save Changes</h3>
            <p className="text-sm text-gray-600">
              Review your settings and save changes to apply them system-wide.
            </p>
          </div>
          <div className="flex space-x-2">
            <Button variant="outline" onClick={handleReset}>
              Reset to Defaults
            </Button>
            <Button onClick={handleSave}>
              Save All Settings
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}