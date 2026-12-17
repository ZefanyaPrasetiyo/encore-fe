"use client";

import { CartItem } from "@/types/ticket";

interface OrderSummaryProps {
  items: CartItem[];
  discount?: number;
  onCheckout?: () => void;
  isLoading?: boolean;
}

export function OrderSummary({ items, discount = 0, onCheckout, isLoading = false }: OrderSummaryProps) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const total = subtotal - discount;

  if (items.length === 0) {
    return (
      <div className="bg-[#4E326D] border border-[#7B5B9E] rounded-lg p-6 text-center">
        <p className="text-[#CBBCD6]">Select tickets to see summary</p>
      </div>
    );
  }

  return (
    <div className="bg-[#4E326D] border border-[#7B5B9E] rounded-lg p-6 sticky top-24">
      <h3 className="text-lg font-bold text-[#F5EFF7] mb-4">Order Summary</h3>

      {/* Items */}
      <div className="space-y-3 mb-4">
        {items.map((item) => (
          <div key={item.categoryId} className="flex justify-between items-center pb-3 border-b border-[#7B5B9E]/30">
            <div>
              <p className="text-[#F5EFF7]">{item.categoryName}</p>
              <p className="text-sm text-[#CBBCD6]">
                {item.quantity}x @ Rp {item.price.toLocaleString("id-ID")}
              </p>
            </div>
            <p className="font-semibold text-[#8F1330]">
              Rp {(item.price * item.quantity).toLocaleString("id-ID")}
            </p>
          </div>
        ))}
      </div>

      {/* Subtotal */}
      <div className="flex justify-between items-center py-3 border-t border-b border-[#7B5B9E]">
        <span className="text-[#CBBCD6]">Subtotal</span>
        <span className="text-[#F5EFF7]">Rp {subtotal.toLocaleString("id-ID")}</span>
      </div>

      {/* Discount */}
      {discount > 0 && (
        <div className="flex justify-between items-center py-3 border-b border-[#7B5B9E]">
          <span className="text-[#CBBCD6]">Discount</span>
          <span className="text-green-400">-Rp {discount.toLocaleString("id-ID")}</span>
        </div>
      )}

      {/* Total */}
      <div className="flex justify-between items-center py-4 mt-4">
        <span className="text-lg font-bold text-[#F5EFF7]">Total</span>
        <span className="text-2xl font-bold text-[#8F1330]">Rp {total.toLocaleString("id-ID")}</span>
      </div>

      {/* Checkout Button */}
      <button
        onClick={onCheckout}
        disabled={isLoading || items.length === 0}
        className="w-full mt-6 py-3 bg-[#8F1330] hover:bg-red-700 disabled:bg-[#8F1330]/50 disabled:cursor-not-allowed text-[#F5EFF7] font-bold rounded-lg transition"
      >
        {isLoading ? "Processing..." : "Proceed to Checkout"}
      </button>

      <p className="text-xs text-[#CBBCD6] text-center mt-3">
        By clicking checkout, you agree to our terms and conditions
      </p>
    </div>
  );
}
