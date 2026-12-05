"use client";

import { CatalogImage } from "@/lib/catalog-image";
import { cn } from "@/lib/utils";

interface SubcategoryTileProps {
  label: string;
  imageSrc: string;
  onClick?: () => void;
  className?: string;
}

export function SubcategoryTile({
  label,
  imageSrc,
  onClick,
  className,
}: SubcategoryTileProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex w-full flex-col overflow-hidden rounded-[var(--kiosk-radius)] bg-white text-left shadow-[0_4px_18px_rgba(0,0,0,0.06)] transition active:scale-[0.99]",
        className,
      )}
    >
      <div className="relative aspect-square w-full overflow-hidden rounded-[calc(var(--kiosk-radius)-4px)] bg-[#f3f1eb]">
        <CatalogImage
          src={imageSrc}
          alt={label}
          fallback={imageSrc}
          className="h-full w-full object-cover"
          sizes="(max-width: 1080px) 40vw, 220px"
        />
      </div>
      <p className="px-2 py-[clamp(0.5rem,1.5cqh,0.75rem)] text-center text-[clamp(0.75rem,1.9cqi,0.95rem)] font-semibold text-[#1a1a1a]">
        {label}
      </p>
    </button>
  );
}
