import { useState } from "react";
import { Map } from "lucide-react";
import { Button } from "@/components/ui/button";

interface MapToggleProps {
  onToggle: () => void;
  isMapView: boolean;
}

export function MapToggle({ onToggle, isMapView }: MapToggleProps) {
  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40">
      <Button
        onClick={onToggle}
        className="bg-foreground hover:bg-foreground/90 text-background px-6 py-6 rounded-full shadow-[0_8px_24px_rgba(0,0,0,0.15)] hover:shadow-[0_8px_32px_rgba(0,0,0,0.2)] transition-all duration-300 hover:scale-105"
      >
        <Map className="w-5 h-5 mr-2" />
        <span className="font-semibold">
          {isMapView ? "Show list" : "Show map"}
        </span>
      </Button>
    </div>
  );
}
