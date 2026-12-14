"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export interface ConcertCardProps extends React.HTMLAttributes<HTMLDivElement> {
  imageUrl: string;
  imageAlt: string;
  logo?: React.ReactNode;
  title: string;
  location: string;
  overview: string;
  price: number;
  pricePeriod: string;
  onBookNow: () => void;
}

const ConcertCard = React.forwardRef<HTMLDivElement, ConcertCardProps>(
  (
    {
      className,
      imageUrl,
      imageAlt,
      logo,
      title,
      location,
      overview,
      price,
      pricePeriod,
      onBookNow,
      ...props
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        className={cn(
          "group relative h-[360px] w-full max-w-[280px] overflow-hidden rounded-xl border border-[#7B5B9E] bg-[#4E326D] shadow-lg",
          "transition-all duration-300 ease-in-out hover:shadow-2xl hover:-translate-y-1.5",
          className
        )}
        {...props}
      >
        <img
          src={imageUrl}
          alt={imageAlt}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-black/60" />

        <div className="relative flex h-full flex-col justify-between p-4 text-[#F5EFF7]">
          <div className="flex h-12 items-start">
            {logo && (
              <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#7B5B9E] bg-[#160720]">
                {logo}
              </div>
            )}
          </div>

          <div className="space-y-2 transition-transform duration-500 ease-in-out group-hover:-translate-y-12">
            <div>
              <h3 className="text-lg font-bold text-[#F5EFF7] leading-snug line-clamp-1">
                {title}
              </h3>
              <p className="text-xs text-[#CBBCD6] line-clamp-1">{location}</p>
            </div>
            <div>
              <h4 className="text-[10px] font-semibold tracking-wider text-[#CBBCD6] uppercase">
                LINEUP &amp; VIBE
              </h4>
              <p className="mt-0.5 text-xs text-[#CBBCD6] leading-relaxed line-clamp-2">
                {overview}
              </p>
            </div>
          </div>

          <div className="absolute -bottom-20 left-0 w-full p-4 opacity-0 transition-all duration-500 ease-in-out group-hover:bottom-0 group-hover:opacity-100">
            <div className="flex items-end justify-between gap-2">
              <div>
                <span className="text-xl font-bold text-[#F5EFF7]">${price}</span>
                <span className="text-[11px] text-[#CBBCD6]"> {pricePeriod}</span>
              </div>
              <Button
                type="button"
                onClick={onBookNow}
                size="sm"
                className="h-8 bg-[#8F1330] px-3 text-xs font-medium text-[#F5EFF7] hover:bg-[#8F1330]/80"
              >
                Beli Tiket <ArrowRight className="ml-1 h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }
);
ConcertCard.displayName = "ConcertCard";

export { ConcertCard };