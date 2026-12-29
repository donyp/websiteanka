import React from "react";
import {
  Anchor,
  Disc,
  Flame,
  Hammer,
  Paintbrush,
  Scale,
  Shield,
  Sprout,
  Wind,
  Wrench,
  Zap,
} from "lucide-react";

export function CategoryIcon({
  name,
  className = "w-8 h-8",
}: {
  name: string;
  className?: string;
}) {
  switch (name) {
    case "wind":
      return <Wind className={className} />;
    case "hammer":
      return <Hammer className={className} />;
    case "disc":
      return <Disc className={className} />;
    case "sprout":
      return <Sprout className={className} />;
    case "wrench":
      return <Wrench className={className} />;
    case "scale":
      return <Scale className={className} />;
    case "anchor":
      return <Anchor className={className} />;
    case "paintbrush":
      return <Paintbrush className={className} />;
    case "zap":
      return <Zap className={className} />;
    case "shield":
      return <Shield className={className} />;
    case "flame":
      return <Flame className={className} />;
    default:
      return <Wrench className={className} />;
  }
}
