"use client";

import Image from "next/image";
import { Minus, Plus, Trash2 } from "lucide-react";
import { formatCurrency } from "@/lib/format";
import type { CartItem } from "@/types";

interface CartLineItemProps {
  item: CartItem;
  onIncrease: () => void;
  onDecrease: () => void;
  onRemove: () => void;
}

function lineUnitTotal(item: CartItem) {
  const modifiers = item.modifiers.reduce((sum, m) => sum + m.priceDelta, 0);
  return (item.unitPrice + modifiers) * item.quantity;
}

export function CartLineItem({
  item,
  onIncrease,
  onDecrease,
  onRemove,
}: CartLineItemProps) {
  return (
    <article className="rounded-[20px] bg-white p-4 shadow-[0_2px_12px_rgba(0,0,0,0.04)]">
      <div className="flex items-start gap-3">
        <div className="relative size-[64px] shrink-0 overflow-hidden rounded-[14px] bg-[#f3f1eb]">
          {item.imageUrl ? (
            <Image
              src={item.imageUrl}
              alt=""
              fill
              className="object-cover"
              sizes="64px"
            />
          ) : null}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="truncate text-[17px] font-semibold text-[#1a1a1a]">
                {item.name}
              </h3>
              {item.note ? (
                <p className="mt-0.5 text-[13px] text-neutral-500">{item.note}</p>
              ) : null}
              <p className="mt-1 text-[15px] font-semibold text-[#00562C]">
                {formatCurrency(item.unitPrice)}
              </p>
            </div>
            <button
              type="button"
              aria-label={`Remove ${item.name}`}
              onClick={onRemove}
              className="rounded-lg p-1.5 text-red-500 transition active:scale-95"
            >
              <Trash2 className="size-5" />
            </button>
          </div>

          {item.modifiers.length > 0 && (
            <div className="mt-2 space-y-1 border-t border-dashed border-neutral-200 pt-2">
              {item.modifiers.map((modifier) => (
                <div
                  key={`${modifier.groupId}-${modifier.optionId}`}
                  className="flex items-center justify-between text-[13px] text-neutral-600"
                >
                  <span>+ {modifier.name}</span>
                  <span>+{formatCurrency(modifier.priceDelta)}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between">
        <div className="inline-flex items-center gap-3 rounded-full bg-[#f3f1eb] px-2 py-1">
          <button
            type="button"
            aria-label="Decrease quantity"
            onClick={onDecrease}
            className="flex size-8 items-center justify-center rounded-full bg-white text-[#00562C] shadow-sm"
          >
            <Minus className="size-4" />
          </button>
          <span className="min-w-6 text-center text-[15px] font-semibold">
            {item.quantity}
          </span>
          <button
            type="button"
            aria-label="Increase quantity"
            onClick={onIncrease}
            className="flex size-8 items-center justify-center rounded-full bg-white text-[#00562C] shadow-sm"
          >
            <Plus className="size-4" />
          </button>
        </div>
        <p className="text-[16px] font-bold text-[#1a1a1a]">
          {formatCurrency(lineUnitTotal(item))}
        </p>
      </div>
    </article>
  );
}
