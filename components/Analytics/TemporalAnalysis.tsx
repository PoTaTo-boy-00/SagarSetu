"use client";

import { Card } from "@/components/ui/card";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const hourlyData = [
  { time: "00:00", reports: 12, verified: 8, alerts: 2 },
  { time: "06:00", reports: 18, verified: 14, alerts: 3 },
  { time: "12:00", reports: 35, verified: 25, alerts: 6 },
  { time: "18:00", reports: 28, verified: 20, alerts: 4 },
];

const hazardData = [
  { name: "Oil Spill", count: 45, trend: "+12%" },
  { name: "High Waves", count: 38, trend: "+8%" },
  { name: "Coastal Erosion", count: 23, trend: "-5%" },
  { name: "Cyclone", count: 15, trend: "+25%" },
];

const responseTimeData = [
  { type: "Verification", time: 23, target: 30 },
  { type: "Alert Generation", time: 8, target: 15 },
  { type: "INCOIS Integration", time: 12, target: 20 },
];

const COLORS = ["#0369a1", "#0d9488", "#ea580c", "#7c3aed"];

interface TemporalAnalysisProps {
  timeRange: string;
  region: string;
}

export function TemporalAnalysis({ timeRange, region }: TemporalAnalysisProps) {
  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600">247</div>
            <div className="text-sm text-gray-600">Total Reports</div>
            <div className="text-xs text-green-600">+12% vs last period</div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600">189</div>
            <div className="text-sm text-gray-600">Verified</div>
            <div className="text-xs text-green-600">76.5% accuracy</div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="text-center">
            <div className="text-3xl font-bold text-orange-600">15</div>
            <div className="text-sm text-gray-600">Alerts Issued</div>
            <div className="text-xs text-green-600">98% delivery rate</div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-600">14.2</div>
            <div className="text-sm text-gray-600">Avg Response (min)</div>
            <div className="text-xs text-green-600">-8% improvement</div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Report Volume Over Time */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">
            Report Volume & Verification Trends
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={hourlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="reports"
                stroke="#0369a1"
                strokeWidth={2}
                name="Total Reports"
              />
              <Line
                type="monotone"
                dataKey="verified"
                stroke="#0d9488"
                strokeWidth={2}
                name="Verified"
              />
              <Line
                type="monotone"
                dataKey="alerts"
                stroke="#ea580c"
                strokeWidth={2}
                name="Alerts"
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Hazard Type Distribution */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">
            Hazard Type Distribution
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={hazardData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) =>
                  `${name} ${(percent * 100).toFixed(0)}%`
                }
                outerRadius={80}
                fill="#8884d8"
                dataKey="count"
              >
                {hazardData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        {/* Response Time Analysis */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">
            Response Time Performance
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={responseTimeData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="type" />
              <YAxis
                label={{ value: "Minutes", angle: -90, position: "insideLeft" }}
              />
              <Tooltip />
              <Bar dataKey="time" fill="#0369a1" name="Actual Time" />
              <Bar dataKey="target" fill="#e5e7eb" name="Target Time" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Spike Detection */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">
            Activity Spikes & Anomalies
          </h3>
          <div className="space-y-4">
            <div className="bg-red-50 p-4 rounded-lg">
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="font-medium text-red-800">
                    High Activity Detected
                  </h4>
                  <p className="text-sm text-red-600">
                    Chennai Port Area - 340% increase
                  </p>
                </div>
                <div className="text-2xl font-bold text-red-600">27</div>
              </div>
              <p className="text-xs text-red-500 mt-2">
                Last 2 hours vs same period yesterday
              </p>
            </div>

            <div className="bg-yellow-50 p-4 rounded-lg">
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="font-medium text-yellow-800">
                    Unusual Pattern
                  </h4>
                  <p className="text-sm text-yellow-600">
                    Goa Coastal - High Wave reports surge
                  </p>
                </div>
                <div className="text-2xl font-bold text-yellow-600">18</div>
              </div>
              <p className="text-xs text-yellow-500 mt-2">
                Correlates with weather warning issuance
              </p>
            </div>

            <div className="bg-green-50 p-4 rounded-lg">
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="font-medium text-green-800">
                    Normal Activity
                  </h4>
                  <p className="text-sm text-green-600">
                    Kerala Coast - Stable reporting
                  </p>
                </div>
                <div className="text-2xl font-bold text-green-600">12</div>
              </div>
              <p className="text-xs text-green-500 mt-2">
                Within expected range
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
