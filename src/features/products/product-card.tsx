"use client";

import { Plus } from "lucide-react";
import { formatCurrency } from "@/lib/format";
import { CatalogImage } from "@/lib/catalog-image";
import type { CatalogProduct } from "@/constants/products";

interface ProductCardProps {
  product: CatalogProduct;
  onAdd: (product: CatalogProduct) => void;
  onOpen?: (product: CatalogProduct) => void;
}

export function ProductCard({ product, onAdd, onOpen }: ProductCardProps) {
  return (
    <article className="relative flex h-full flex-col rounded-[var(--kiosk-radius)] bg-white p-[clamp(0.65rem,2cqi,1rem)] shadow-[0_4px_18px_rgba(0,0,0,0.05)]">
      <button
        type="button"
        className="min-w-0 flex-1 text-left"
        onClick={() => (onOpen ? onOpen(product) : onAdd(product))}
      >
        <div className="relative mx-auto aspect-square w-[78%] overflow-hidden rounded-[calc(var(--kiosk-radius)-4px)] bg-[#f3f1eb]">
          <CatalogImage
            src={product.imageSrc}
            alt={product.name}
            fallback={product.imageSrc}
            className="object-cover"
            sizes="180px"
          />
        </div>

        <h3 className="mt-3 line-clamp-2 text-[clamp(0.9rem,2.3cqi,1.125rem)] font-bold leading-tight text-[#00562C]">
          {product.name}
        </h3>
        <p className="mt-1 text-[clamp(0.7rem,1.7cqi,0.875rem)] text-neutral-500">
          {product.tag}
        </p>
      </button>

      <div className="mt-2 flex items-end justify-between gap-2">
        <div className="flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <span className="text-[clamp(0.9rem,2.3cqi,1.125rem)] font-bold text-[#00562C]">
            {formatCurrency(product.price)}
          </span>
          {product.compareAtPrice != null && (
            <span className="text-[clamp(0.7rem,1.6cqi,0.875rem)] text-neutral-400 line-through">
              {formatCurrency(product.compareAtPrice)}
            </span>
          )}
        </div>

        <button
          type="button"
          aria-label={`Customize or add ${product.name}`}
          onClick={() => (onOpen ? onOpen(product) : onAdd(product))}
          className="flex size-[var(--kiosk-touch)] shrink-0 items-center justify-center rounded-[12px] bg-[#00562C] text-white transition active:scale-95"
        >
          <Plus className="size-5" strokeWidth={2.5} />
        </button>
      </div>
    </article>
  );
}
