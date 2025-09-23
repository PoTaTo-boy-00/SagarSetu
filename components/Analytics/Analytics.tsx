"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
// import { TemporalAnalysis } from "./TemporalAnalysis";
// import { SentimentDashboard } from "./SentimentDashboard";
// import { ImpactAssessment } from "./ImpactAssessment";
// import { DataExport } from "./DataExport";
import { TrendingUp, BarChart3, Map, Download } from "lucide-react";
import dynamic from "next/dynamic";

type AnalyticsView = "temporal" | "sentiment" | "impact" | "export";

const TemporalAnalysis = dynamic(
  () => import("./TemporalAnalysis").then((mod) => mod.TemporalAnalysis),
  { ssr: false }
);
const SentimentDashboard = dynamic(
  () => import("./SentimentDashboard").then((mod) => mod.SentimentDashboard),
  { ssr: false }
);
const ImpactAssessment = dynamic(
  () => import("./ImpactAssessment").then((mod) => mod.ImpactAssessment),
  { ssr: false }
);
const DataExport = dynamic(
  () => import("./DataExport").then((mod) => mod.DataExport),
  { ssr: false }
);

export function Analytics() {
  const [activeView, setActiveView] = useState<AnalyticsView>("temporal");
  const [timeRange, setTimeRange] = useState("7d");
  const [region, setRegion] = useState("all");

  const views = [
    { id: "temporal", name: "Temporal Analysis", icon: TrendingUp },
    { id: "sentiment", name: "Sentiment Dashboard", icon: BarChart3 },
    { id: "impact", name: "Impact Assessment", icon: Map },
    { id: "export", name: "Data Export", icon: Download },
  ];

  const renderActiveView = () => {
    switch (activeView) {
      case "temporal":
        return <TemporalAnalysis timeRange={timeRange} region={region} />;
      case "sentiment":
        return <SentimentDashboard timeRange={timeRange} region={region} />;
      case "impact":
        return <ImpactAssessment timeRange={timeRange} region={region} />;
      case "export":
        return <DataExport timeRange={timeRange} region={region} />;
      default:
        return <TemporalAnalysis timeRange={timeRange} region={region} />;
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            Analytics & Intelligence Suite
          </h2>
          <p className="text-gray-600">
            Comprehensive analysis and reporting tools
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-[150px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="24h">Last 24 Hours</SelectItem>
              <SelectItem value="7d">Last 7 Days</SelectItem>
              <SelectItem value="30d">Last 30 Days</SelectItem>
              <SelectItem value="90d">Last 90 Days</SelectItem>
            </SelectContent>
          </Select>
          <Select value={region} onValueChange={setRegion}>
            <SelectTrigger className="w-[150px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Regions</SelectItem>
              <SelectItem value="east">East Coast</SelectItem>
              <SelectItem value="west">West Coast</SelectItem>
              <SelectItem value="south">South Coast</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* View Selector */}
      <Card className="p-4">
        <div className="flex space-x-2">
          {views.map((view) => (
            <Button
              key={view.id}
              variant={activeView === view.id ? "default" : "outline"}
              onClick={() => setActiveView(view.id as AnalyticsView)}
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
