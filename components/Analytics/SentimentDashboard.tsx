"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  Area,
  AreaChart,
} from "recharts";
import { TrendingUp, TrendingDown, AlertTriangle } from "lucide-react";

const sentimentData = [
  { time: "00:00", positive: 45, neutral: 35, negative: 20, panic: 5 },
  { time: "06:00", positive: 38, neutral: 32, negative: 25, panic: 8 },
  { time: "12:00", positive: 25, neutral: 28, negative: 35, panic: 15 },
  { time: "18:00", positive: 30, neutral: 30, negative: 30, panic: 12 },
];

const locationSentiment = [
  { location: "Chennai", positive: 35, negative: 45, panic: 20, volume: 127 },
  { location: "Goa", positive: 55, negative: 30, panic: 15, volume: 89 },
  { location: "Kerala", positive: 40, negative: 40, panic: 20, volume: 156 },
  { location: "Odisha", positive: 50, negative: 25, panic: 25, volume: 67 },
];

const keywordTrends = [
  { keyword: "oil spill", mentions: 245, sentiment: -0.8, trend: "+340%" },
  { keyword: "high waves", mentions: 189, sentiment: -0.6, trend: "+120%" },
  { keyword: "emergency", mentions: 156, sentiment: -0.9, trend: "+200%" },
  { keyword: "safe", mentions: 89, sentiment: 0.7, trend: "-15%" },
];

interface SentimentDashboardProps {
  timeRange: string;
  region: string;
}

export function SentimentDashboard({
  timeRange,
  region,
}: SentimentDashboardProps) {
  const getSentimentColor = (sentiment: number) => {
    if (sentiment > 0.3) return "text-green-600";
    if (sentiment > -0.3) return "text-yellow-600";
    return "text-red-600";
  };

  const getSentimentBg = (sentiment: number) => {
    if (sentiment > 0.3) return "bg-green-50";
    if (sentiment > -0.3) return "bg-yellow-50";
    return "bg-red-50";
  };

  return (
    <div className="space-y-6">
      {/* Overall Sentiment Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600">42%</div>
            <div className="text-sm text-gray-600">Positive Sentiment</div>
            <div className="text-xs text-red-600 flex items-center justify-center">
              <TrendingDown className="w-3 h-3 mr-1" />
              -8% vs last period
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="text-center">
            <div className="text-3xl font-bold text-red-600">38%</div>
            <div className="text-sm text-gray-600">Negative Sentiment</div>
            <div className="text-xs text-red-600 flex items-center justify-center">
              <TrendingUp className="w-3 h-3 mr-1" />
              +15% vs last period
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="text-center">
            <div className="text-3xl font-bold text-orange-600">12%</div>
            <div className="text-sm text-gray-600">Panic Indicators</div>
            <div className="text-xs text-red-600 flex items-center justify-center">
              <AlertTriangle className="w-3 h-3 mr-1" />
              High Alert
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600">2,847</div>
            <div className="text-sm text-gray-600">Social Mentions</div>
            <div className="text-xs text-green-600 flex items-center justify-center">
              <TrendingUp className="w-3 h-3 mr-1" />
              +23% vs last period
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sentiment Over Time */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">
            Sentiment Trends Over Time
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={sentimentData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip />
              <Area
                type="monotone"
                dataKey="positive"
                stackId="1"
                stroke="#22c55e"
                fill="#22c55e"
                fillOpacity={0.6}
              />
              <Area
                type="monotone"
                dataKey="neutral"
                stackId="1"
                stroke="#64748b"
                fill="#64748b"
                fillOpacity={0.6}
              />
              <Area
                type="monotone"
                dataKey="negative"
                stackId="1"
                stroke="#ef4444"
                fill="#ef4444"
                fillOpacity={0.6}
              />
              <Area
                type="monotone"
                dataKey="panic"
                stackId="1"
                stroke="#dc2626"
                fill="#dc2626"
                fillOpacity={0.8}
              />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        {/* Location-based Sentiment */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">
            Regional Sentiment Analysis
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={locationSentiment}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="location" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="positive" fill="#22c55e" name="Positive" />
              <Bar dataKey="negative" fill="#ef4444" name="Negative" />
              <Bar dataKey="panic" fill="#dc2626" name="Panic" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Keyword Analysis */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Trending Keywords</h3>
          <div className="space-y-3">
            {keywordTrends.map((keyword, index) => (
              <div
                key={index}
                className={`p-4 rounded-lg ${getSentimentBg(
                  keyword.sentiment
                )}`}
              >
                <div className="flex justify-between items-center">
                  <div>
                    <h4 className="font-medium text-gray-800">
                      #{keyword.keyword}
                    </h4>
                    <div className="flex items-center space-x-2 text-sm">
                      <span>{keyword.mentions} mentions</span>
                      <Badge
                        variant="outline"
                        className={
                          keyword.trend.startsWith("+")
                            ? "text-red-600"
                            : "text-green-600"
                        }
                      >
                        {keyword.trend}
                      </Badge>
                    </div>
                  </div>
                  <div className="text-right">
                    <div
                      className={`text-lg font-bold ${getSentimentColor(
                        keyword.sentiment
                      )}`}
                    >
                      {keyword.sentiment > 0 ? "+" : ""}
                      {keyword.sentiment.toFixed(1)}
                    </div>
                    <div className="text-xs text-gray-500">sentiment score</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Panic Indicators */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">
            Panic & Concern Indicators
          </h3>
          <div className="space-y-4">
            <div className="bg-red-50 p-4 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium text-red-800">
                    High Panic Level Detected
                  </h4>
                  <p className="text-sm text-red-600">Chennai Port Area</p>
                </div>
                <AlertTriangle className="w-8 h-8 text-red-500" />
              </div>
              <div className="mt-2 text-xs text-red-500">
                Keywords: "emergency", "help", "evacuation" - 156 mentions in
                last hour
              </div>
            </div>

            <div className="bg-yellow-50 p-4 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium text-yellow-800">
                    Elevated Concern
                  </h4>
                  <p className="text-sm text-yellow-600">Goa Coastal Region</p>
                </div>
                <AlertTriangle className="w-8 h-8 text-yellow-500" />
              </div>
              <div className="mt-2 text-xs text-yellow-500">
                Keywords: "dangerous waves", "avoid beach" - 89 mentions
              </div>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg">
              <div>
                <h4 className="font-medium text-blue-800 mb-2">
                  AI Sentiment Analysis
                </h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-blue-600">Fear Level:</span>
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                      <div
                        className="bg-red-500 h-2 rounded-full"
                        style={{ width: "68%" }}
                      ></div>
                    </div>
                    <span className="text-xs text-gray-500">68% High</span>
                  </div>
                  <div>
                    <span className="text-blue-600">Trust in Authorities:</span>
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                      <div
                        className="bg-green-500 h-2 rounded-full"
                        style={{ width: "72%" }}
                      ></div>
                    </div>
                    <span className="text-xs text-gray-500">72% Positive</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
