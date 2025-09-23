import { create } from "zustand";

interface Report {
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

interface ReportState {
  selectedReport: Report | null;
  setSelectedReport: (report: Report | null) => void;
}

export const useReportStore = create<ReportState>((set) => ({
  selectedReport: null,
  setSelectedReport: (report) => set({ selectedReport: report }),
}));
