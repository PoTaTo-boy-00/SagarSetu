"use client";

import { Button } from "@/components/ui/button";
import { ZoomIn, ZoomOut, RotateCcw, Layers } from "lucide-react";

export function MapControls() {
  return (
    <div className="absolute top-4 left-4 flex flex-col space-y-2">
      <Button variant="secondary" size="sm" className="bg-white shadow-lg">
        <ZoomIn className="w-4 h-4" />
      </Button>
      <Button variant="secondary" size="sm" className="bg-white shadow-lg">
        <ZoomOut className="w-4 h-4" />
      </Button>
      <Button variant="secondary" size="sm" className="bg-white shadow-lg">
        <RotateCcw className="w-4 h-4" />
      </Button>
      <Button variant="secondary" size="sm" className="bg-white shadow-lg">
        <Layers className="w-4 h-4" />
      </Button>
    </div>
  );
}
