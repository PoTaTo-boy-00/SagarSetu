'use client';

import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { TrendingUp, TrendingDown, Users, Shield, AlertTriangle } from 'lucide-react';

const trustTrendData = [
  { date: '2025-01-10', trust: 78, engagement: 85, satisfaction: 72 },
  { date: '2025-01-11', trust: 80, engagement: 87, satisfaction: 74 },
  { date: '2025-01-12', trust: 75, engagement: 82, satisfaction: 70 },
  { date: '2025-01-13', trust: 82, engagement: 90, satisfaction: 78 },
  { date: '2025-01-14', trust: 85, engagement: 92, satisfaction: 81 },
  { date: '2025-01-15', trust: 83, engagement: 88, satisfaction: 79 },
];

const regionalTrust = [
  { region: 'Tamil Nadu', trust: 87, reports: 156, verification: 91 },
  { region: 'Kerala', trust: 82, reports: 134, verification: 88 },
  { region: 'Goa', trust: 79, reports: 89, verification: 85 },
  { region: 'Gujarat', trust: 85, reports: 67, verification: 89 },
  { region: 'Odisha', trust: 74, reports: 45, verification: 82 },
];

const feedbackCategories = [
  { category: 'System Responsiveness', score: 4.3, feedback: 142, trend: '+0.2' },
  { category: 'Data Accuracy', score: 4.1, feedback: 98, trend: '+0.1' },
  { category: 'Alert Timeliness', score: 3.9, feedback: 167, trend: '-0.1' },
  { category: 'User Experience', score: 4.2, feedback: 203, trend: '+0.3' },
];

export function PublicTrustMetrics() {
  const getTrustColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getTrustBg = (score: number) => {
    if (score >= 80) return 'bg-green-100';
    if (score >= 70) return 'bg-yellow-100';
    return 'bg-red-100';
  };

  return (
    <div className="space-y-6">
      {/* Trust Score Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <Shield className="w-5 h-5 text-green-600 mr-2" />
              <span className="text-sm font-medium">Overall Trust</span>
            </div>
            <div className="text-3xl font-bold text-green-600">83%</div>
            <div className="text-xs text-green-600 flex items-center justify-center">
              <TrendingUp className="w-3 h-3 mr-1" />
              +5% this week
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <Users className="w-5 h-5 text-blue-600 mr-2" />
              <span className="text-sm font-medium">User Engagement</span>
            </div>
            <div className="text-3xl font-bold text-blue-600">88%</div>
            <div className="text-xs text-blue-600 flex items-center justify-center">
              <TrendingUp className="w-3 h-3 mr-1" />
              +3% this week
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <AlertTriangle className="w-5 h-5 text-purple-600 mr-2" />
              <span className="text-sm font-medium">Satisfaction</span>
            </div>
            <div className="text-3xl font-bold text-purple-600">79%</div>
            <div className="text-xs text-red-600 flex items-center justify-center">
              <TrendingDown className="w-3 h-3 mr-1" />
              -2% this week
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="text-center">
            <div className="text-3xl font-bold text-orange-600">4.2</div>
            <div className="text-sm text-gray-600">Avg Rating</div>
            <div className="text-xs text-orange-600">From 567 reviews</div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Trust Trends */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Trust & Engagement Trends</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={trustTrendData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="trust" stroke="#22c55e" strokeWidth={2} name="Trust Score" />
              <Line type="monotone" dataKey="engagement" stroke="#3b82f6" strokeWidth={2} name="Engagement" />
              <Line type="monotone" dataKey="satisfaction" stroke="#8b5cf6" strokeWidth={2} name="Satisfaction" />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Regional Trust Analysis */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Regional Trust Scores</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={regionalTrust}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="region" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="trust" fill="#22c55e" name="Trust Score" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Detailed Regional Breakdown */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Regional Performance Details</h3>
          <div className="space-y-3">
            {regionalTrust.map((region, index) => (
              <div key={index} className={`p-4 rounded-lg ${getTrustBg(region.trust)}`}>
                <div className="flex justify-between items-center">
                  <div>
                    <h4 className="font-medium">{region.region}</h4>
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <span>{region.reports} reports</span>
                      <span>{region.verification}% verification rate</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`text-2xl font-bold ${getTrustColor(region.trust)}`}>
                      {region.trust}%
                    </div>
                    <div className="text-xs text-gray-500">trust score</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Feedback Analysis */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">User Feedback Categories</h3>
          <div className="space-y-4">
            {feedbackCategories.map((category, index) => (
              <div key={index} className="border-b pb-3 last:border-b-0">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-medium">{category.category}</h4>
                  <div className="flex items-center space-x-2">
                    <span className="text-lg font-bold text-blue-600">{category.score}</span>
                    <Badge variant="outline" className={
                      category.trend.startsWith('+') ? 'text-green-600' : 'text-red-600'
                    }>
                      {category.trend}
                    </Badge>
                  </div>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>{category.feedback} feedback responses</span>
                  <div className="flex">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <span key={star} className={`text-lg ${
                        star <= Math.floor(category.score) ? 'text-yellow-500' : 'text-gray-300'
                      }`}>
                        ★
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Trust Building Initiatives */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Trust Building Initiatives & Impact</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-green-50 p-4 rounded-lg">
            <h4 className="font-medium text-green-800 mb-2">Transparency Measures</h4>
            <div className="text-sm text-green-700 space-y-1">
              <div>• Open data verification process</div>
              <div>• Public alert decision explanations</div>
              <div>• Real-time system status updates</div>
            </div>
            <div className="mt-3 text-lg font-bold text-green-600">+8%</div>
            <div className="text-xs text-green-600">Trust improvement</div>
          </div>
          
          <div className="bg-blue-50 p-4 rounded-lg">
            <h4 className="font-medium text-blue-800 mb-2">Community Engagement</h4>
            <div className="text-sm text-blue-700 space-y-1">
              <div>• Citizen reporter recognition</div>
              <div>• Regular feedback collection</div>
              <div>• Community advisory panels</div>
            </div>
            <div className="mt-3 text-lg font-bold text-blue-600">+12%</div>
            <div className="text-xs text-blue-600">Engagement increase</div>
          </div>
          
          <div className="bg-purple-50 p-4 rounded-lg">
            <h4 className="font-medium text-purple-800 mb-2">Response Quality</h4>
            <div className="text-sm text-purple-700 space-y-1">
              <div>• Faster alert processing</div>
              <div>• Improved accuracy rates</div>
              <div>• Follow-up communications</div>
            </div>
            <div className="mt-3 text-lg font-bold text-purple-600">+15%</div>
            <div className="text-xs text-purple-600">Satisfaction boost</div>
          </div>
        </div>
      </Card>
    </div>
  );
}