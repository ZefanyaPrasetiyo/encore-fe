"use client";

import { useState } from "react";
import { TicketCategory, CartItem } from "@/types/ticket";
import { TicketCategoryCard } from "./TicketCategoryCard";
import { OrderSummary } from "./OrderSummary";
import { useRouter } from "next/navigation";

interface TicketSelectionProps {
  eventId: string;
  categories: TicketCategory[];
  onCheckout?: (items: CartItem[]) => Promise<void>;
}

export function TicketSelection({ eventId, categories, onCheckout }: TicketSelectionProps) {
  const router = useRouter();
  const [quantities, setQuantities] = useState<Record<string, number>>(
    Object.fromEntries(categories.map((c) => [c.id, 0]))
  );
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const handleQuantityChange = (categoryId: string, quantity: number) => {
    setQuantities((prev) => ({
      ...prev,
      [categoryId]: quantity,
    }));
  };

  const cartItems: CartItem[] = categories
    .filter((cat) => quantities[cat.id] > 0)
    .map((cat) => ({
      categoryId: cat.id,
      categoryName: cat.name,
      price: cat.price,
      quantity: quantities[cat.id],
    }));

  const handleCheckout = async () => {
    if (cartItems.length === 0) return;

    setIsCheckingOut(true);
    try {
      if (onCheckout) {
        await onCheckout(cartItems);
      }
    } catch (error) {
      console.error("Checkout error:", error);
      alert("Failed to proceed to checkout. Please try again.");
    } finally {
      setIsCheckingOut(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Categories Grid */}
      <div className="lg:col-span-2">
        <div className="space-y-6">
          {categories.map((category) => (
            <TicketCategoryCard
              key={category.id}
              category={category}
              quantity={quantities[category.id]}
              onQuantityChange={(qty) => handleQuantityChange(category.id, qty)}
            />
          ))}
        </div>
      </div>

      {/* Order Summary Sidebar */}
      <div className="lg:col-span-1">
        <OrderSummary items={cartItems} onCheckout={handleCheckout} isLoading={isCheckingOut} />
      </div>
    </div>
  );
}
