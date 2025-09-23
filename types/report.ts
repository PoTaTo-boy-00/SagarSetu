// import { create } from "../node_modules/zustand/react";
export interface Report {
  id: string;
  type: string;
  location: string;
  reporter: string;
  trustScore: number;
  timestamp: string;
  status: "pending" | "verified" | "rejected";
  severity: "low" | "medium" | "high";
  description: string;
  hasPhoto: boolean;

  coordinates: [number, number];
}

export interface ReportDetailsProps {
  report: Report;
  onClose: () => void;
}

export interface HazardReport {
  id: string;
  type: "oil_spill" | "high_waves" | "coastal_erosion" | "cyclone";
  lat: number;
  lng: number;
  severity: "low" | "medium" | "high";
  verified: boolean;
  reports: number;
  timestamp: string;
  photoUrl?: string;
  location?: string;
  reporter?: string;
  trustScore?: number;
  status?: "pending" | "verified" | "rejected";
  description?: string;
  hasPhoto?: boolean;

  coordinates: [number, number];
}
