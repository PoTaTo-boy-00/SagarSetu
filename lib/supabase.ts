import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database types
export interface HazardReport {
  id: string;
  type: "oil_spill" | "high_waves" | "coastal_erosion" | "cyclone";
  latitude: number;
  longitude: number;
  severity: "low" | "medium" | "high";
  verified: boolean;
  reporter_name: string;
  reporter_trust_score: number;
  description: string;
  photo_url?: string;
  created_at: string;
  updated_at: string;
}

export interface Hotspot {
  id: string;
  latitude: number;
  longitude: number;
  radius: number;
  intensity: number;
  hazard_type: string;
  confidence_score: number;
  report_count: number;
  created_at: string;
}

export interface IncoisAlert {
  id: string;
  title: string;
  description: string;
  alert_level: "low" | "medium" | "high" | "critical";
  hazard_type: string;
  affected_areas: string[];
  valid_until: string;
  created_at: string;
  status: "active" | "expired" | "cancelled";
}
