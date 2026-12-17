"use client";

import { Benefit } from "@/types/ticket";
import { Users, Gift, Music, Utensils, Sparkles } from "lucide-react";

interface BenefitBadgeProps {
  benefit: Benefit;
}

const benefitIcons: Record<string, React.ReactNode> = {
  vip: <Sparkles className="w-4 h-4" />,
  lounge: <Users className="w-4 h-4" />,
  gift: <Gift className="w-4 h-4" />,
  seating: <Music className="w-4 h-4" />,
  meal: <Utensils className="w-4 h-4" />,
};

export function BenefitBadge({ benefit }: BenefitBadgeProps) {
  const icon = benefitIcons[benefit.name.toLowerCase()] || <Gift className="w-4 h-4" />;

  return (
    <div
      className="flex items-center gap-2 px-3 py-2 bg-[#4E326D]/30 border border-[#7B5B9E] rounded text-sm"
      title={benefit.description}
    >
      <span className="text-[#8F1330]">{icon}</span>
      <span className="text-[#CBBCD6]">{benefit.name}</span>
    </div>
  );
}
