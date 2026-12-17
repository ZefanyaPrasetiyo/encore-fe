"use client";

import { TicketCategory } from "@/types/ticket";
import { BenefitBadge } from "./BenefitBadge";
import { QuantitySelector } from "./QuantitySelector";
import { AlertCircle } from "lucide-react";

interface TicketCategoryCardProps {
  category: TicketCategory;
  quantity: number;
  onQuantityChange: (quantity: number) => void;
  onSelectCategory?: (category: TicketCategory, quantity: number) => void;
}

export function TicketCategoryCard({
  category,
  quantity,
  onQuantityChange,
  onSelectCategory,
}: TicketCategoryCardProps) {
  const available = category.quota - category.reserved_quota - category.sold_quota;
  const isSoldOut = available <= 0;
  const isScarce = available < 10;

  const getStockStatus = () => {
    if (isSoldOut) {
      return { label: "Sold Out", color: "text-red-400", bgColor: "bg-red-900/20" };
    }
    if (isScarce) {
      return { label: `Only ${available} left`, color: "text-yellow-400", bgColor: "bg-yellow-900/20" };
    }
    return { label: `${available} available`, color: "text-green-400", bgColor: "bg-green-900/20" };
  };

  const stockStatus = getStockStatus();

  return (
    <div className="bg-[#4E326D] border border-[#7B5B9E] rounded-lg p-6 overflow-hidden">
      {/* Header */}
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-bold text-[#F5EFF7] mb-1">{category.name}</h3>
          <p className={`text-sm font-medium ${stockStatus.color}`}>{stockStatus.label}</p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-[#8F1330]">
            Rp {category.price.toLocaleString("id-ID")}
          </p>
          <p className="text-xs text-[#CBBCD6]">per ticket</p>
        </div>
      </div>

      {/* Benefits */}
      {category.benefits && category.benefits.length > 0 && (
        <div className="mb-6">
          <p className="text-sm font-medium text-[#CBBCD6] mb-3">Included Benefits:</p>
          <div className="flex flex-wrap gap-2">
            {category.benefits.map((benefit) => (
              <BenefitBadge key={benefit.id} benefit={benefit} />
            ))}
          </div>
        </div>
      )}

      {/* Sold Out Notice */}
      {isSoldOut && (
        <div className="mb-4 p-3 bg-red-900/20 border border-red-700 rounded flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0" />
          <p className="text-sm text-red-400">
            This category is sold out. Join the waitlist to get notified when tickets become available.
          </p>
        </div>
      )}

      {/* Quantity Selector */}
      <div className="flex items-center justify-between pt-4 border-t border-[#7B5B9E]">
        <span className="text-[#CBBCD6]">Quantity:</span>
        <QuantitySelector
          max={available}
          value={quantity}
          onChange={onQuantityChange}
          disabled={isSoldOut}
        />
      </div>

      {/* Total for this category */}
      {quantity > 0 && (
        <div className="mt-4 pt-4 border-t border-[#7B5B9E]">
          <div className="flex justify-between items-center">
            <span className="text-[#CBBCD6]">Subtotal:</span>
            <p className="text-lg font-bold text-[#8F1330]">
              Rp {(category.price * quantity).toLocaleString("id-ID")}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
