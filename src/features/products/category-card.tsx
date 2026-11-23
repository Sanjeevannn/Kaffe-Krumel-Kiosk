"use client";

import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface CategoryCardProps {
  title: string;
  badge: string;
  categoryCount: number;
  imageSrc: string;
  selected?: boolean;
  onSelect: () => void;
}

export function CategoryCard({
  title,
  badge,
  categoryCount,
  imageSrc,
  selected = false,
  onSelect,
}: CategoryCardProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={cn(
        "flex w-full flex-col items-center rounded-[var(--kiosk-radius)] px-3 pb-[clamp(1rem,3cqh,1.5rem)] pt-[clamp(1rem,3cqh,1.75rem)] text-center transition",
        "active:scale-[0.99]",
        selected
          ? "border-[3px] border-[#00562C] bg-[#e2ede1] shadow-[0_10px_28px_rgba(0,86,44,0.12)]"
          : "border-[3px] border-transparent bg-[#f0eee8]",
      )}
    >
      <div className="relative mb-3 h-[clamp(4.5rem,14cqh,6.5rem)] w-[clamp(4rem,12cqi,5.75rem)]">
        <Image
          src={imageSrc}
          alt=""
          fill
          className="object-contain"
          sizes="110px"
          unoptimized
        />
      </div>

      <h3 className="text-[clamp(1.15rem,3.4cqi,1.625rem)] font-bold tracking-tight text-[#111111]">
        {title}
      </h3>

      <span
        className={cn(
          "mt-2 inline-flex rounded-full px-3 py-1 text-[clamp(0.7rem,1.7cqi,0.8rem)] font-medium text-[#1a1a1a]",
          selected ? "bg-white/80" : "bg-[#e2ede1]",
        )}
      >
        {badge}
      </span>

      <div className="mt-2 flex items-center gap-1.5 text-[clamp(0.75rem,1.8cqi,0.875rem)] font-medium text-[#1a1a1a]">
        <CheckCircle2
          className="size-[1.1em] text-[#1f8a4c]"
          strokeWidth={2.25}
          aria-hidden
        />
        <span>{categoryCount} Category</span>
      </div>
    </button>
  );
}
