import { create } from "zustand";
import { HazardReport } from "@/types/report";

interface MapState {
  selectedReport: HazardReport | null;
  setSelectedReport: (report: HazardReport | null) => void;
}

export const useMapStore = create<MapState>((set) => ({
  selectedReport: null,
  setSelectedReport: (report) => set({ selectedReport: report }),
}));
