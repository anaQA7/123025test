import { useState } from "react";
import { categories } from "@/data/mockProperties";
import { 
  Grid, Waves, Home, TrendingUp, Building, Mountain, 
  Crown, Star, Palette 
} from "lucide-react";

interface FilterToolbarProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

const iconMap: Record<string, any> = {
  Grid,
  Waves,
  Home,
  TrendingUp,
  Building,
  Mountain,
  Crown,
  Star,
  Palette,
};

export function FilterToolbar({ selectedCategory, onCategoryChange }: FilterToolbarProps) {
  return (
    <div className="sticky top-[73px] z-40 bg-background border-b border-border">
      <div className="container mx-auto px-6 py-4">
        <div className="flex gap-8 overflow-x-auto scrollbar-hide">
          {categories.map((category, index) => {
            const Icon = iconMap[category.icon];
            const isActive = selectedCategory === category.id;
            
            return (
              <button
                key={category.id}
                onClick={() => onCategoryChange(category.id)}
                className={`
                  flex flex-col items-center gap-2 px-4 py-2 rounded-xl transition-all duration-200
                  ${isActive 
                    ? "scale-105" 
                    : "hover:bg-muted/50 hover:scale-105"
                  }
                  animate-in fade-in slide-in-from-left-2
                `}
                style={{
                  animationDelay: `${index * 50}ms`,
                  animationFillMode: "backwards"
                }}
              >
                <Icon 
                  className={`w-6 h-6 transition-colors ${
                    isActive ? "text-primary" : "text-muted-foreground"
                  }`} 
                />
                <span 
                  className={`text-xs font-semibold whitespace-nowrap transition-colors ${
                    isActive ? "text-foreground" : "text-muted-foreground"
                  }`}
                >
                  {category.label}
                </span>
                {isActive && (
                  <div className="h-0.5 w-full bg-primary rounded-full" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
