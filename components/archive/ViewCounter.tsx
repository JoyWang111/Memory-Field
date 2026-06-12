"use client";

import { Eye } from "lucide-react";

interface ViewCounterProps {
  views: number;
  compact?: boolean;
}

export default function ViewCounter({ views, compact = false }: ViewCounterProps) {
  const iconSize = compact ? 13 : 15;

  return (
    <div
      className={`inline-flex items-center font-inter font-light text-brown-light ${
        compact ? "gap-1.5 text-xs" : "gap-2"
      }`}
    >
      <Eye size={iconSize} strokeWidth={1} className="text-brown-light" />
      <span>{views.toLocaleString()} Views</span>
    </div>
  );
}
