"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

interface QuantitySelectorProps {
  min?: number;
  max: number;
  value: number;
  onChange: (value: number) => void;
  disabled?: boolean;
}

export function QuantitySelector({
  min = 0,
  max,
  value,
  onChange,
  disabled = false,
}: QuantitySelectorProps) {
  const handleDecrement = () => {
    if (value > min) {
      onChange(value - 1);
    }
  };

  const handleIncrement = () => {
    if (value < max) {
      onChange(value + 1);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = Math.min(Math.max(parseInt(e.target.value) || 0, min), max);
    onChange(newValue);
  };

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={handleDecrement}
        disabled={disabled || value <= min}
        className="p-2 bg-[#4E326D] hover:bg-[#5a3a7a] disabled:bg-[#4E326D]/50 disabled:cursor-not-allowed border border-[#7B5B9E] rounded transition"
      >
        <Minus className="w-4 h-4 text-[#F5EFF7]" />
      </button>

      <input
        type="number"
        min={min}
        max={max}
        value={value}
        onChange={handleChange}
        disabled={disabled}
        className="w-16 px-3 py-2 bg-[#160720] border border-[#7B5B9E] rounded text-center text-[#F5EFF7] focus:outline-none focus:border-[#8F1330] disabled:opacity-50 disabled:cursor-not-allowed"
      />

      <button
        onClick={handleIncrement}
        disabled={disabled || value >= max}
        className="p-2 bg-[#4E326D] hover:bg-[#5a3a7a] disabled:bg-[#4E326D]/50 disabled:cursor-not-allowed border border-[#7B5B9E] rounded transition"
      >
        <Plus className="w-4 h-4 text-[#F5EFF7]" />
      </button>
    </div>
  );
}
