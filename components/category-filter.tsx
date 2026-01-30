"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Code, Trophy, Music, Dumbbell, LayoutGrid } from "lucide-react";

const categories = [
  { name: "All", icon: LayoutGrid },
  { name: "Tech", icon: Code },
  { name: "Hackathon", icon: Trophy },
  { name: "Cultural", icon: Music },
  { name: "Sports", icon: Dumbbell },
];

interface CategoryFilterProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

export function CategoryFilter({
  selectedCategory,
  onCategoryChange,
}: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((category) => {
        const Icon = category.icon;
        const isSelected = selectedCategory === category.name;

        return (
          <Button
            key={category.name}
            variant={isSelected ? "default" : "outline"}
            size="sm"
            onClick={() => onCategoryChange(category.name)}
            className={cn(
              "gap-2 transition-all",
              isSelected && "shadow-md"
            )}
          >
            <Icon className="h-4 w-4" />
            {category.name}
          </Button>
        );
      })}
    </div>
  );
}
