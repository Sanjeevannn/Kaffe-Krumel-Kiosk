"use client";

import { useMemo, useState, type ReactNode } from "react";
import Image from "next/image";
import {
  Check,
  ChevronDown,
  Flame,
  Minus,
  Plus,
  RotateCcw,
  Snowflake,
  X,
} from "lucide-react";
import { ModalShell } from "@/components/common/modal-shell";
import {
  DEFAULT_INCLUDED,
  DRINK_ADD_INS,
  DRINK_ESPRESSO,
  DRINK_FLAVOR_PUMPS,
  DRINK_MILKS,
  DRINK_SIZES,
  DRINK_TOPPINGS,
  createDefaultPumpState,
  type DrinkSizeId,
} from "@/constants/drink-customization";
import type { CatalogProduct } from "@/constants/products";
import { formatCurrency } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { CartItemModifier } from "@/types";

type CustomizeView = "product" | "flavors";

interface DrinkCustomizeModalProps {
  product: CatalogProduct;
  onClose: () => void;
  onAddToCart: (payload: {
    product: CatalogProduct;
    quantity: number;
    unitPrice: number;
    sizeId?: string;
    note?: string;
    modifiers: CartItemModifier[];
  }) => void;
}

function isColdProduct(product: CatalogProduct) {
  return (
    product.subcategoryId.includes("cold") ||
    product.subcategoryId === "mojito" ||
    product.subcategoryId === "juice" ||
    product.subcategoryId === "milkshake"
  );
}

export function DrinkCustomizeModal({
  product,
  onClose,
  onAddToCart,
}: DrinkCustomizeModalProps) {
  const cold = isColdProduct(product);

  const [view, setView] = useState<CustomizeView>("product");
  const [size, setSize] = useState<DrinkSizeId>("medium");
  const [quantity, setQuantity] = useState(1);
  const [milkId, setMilkId] = useState(DRINK_MILKS[0].id);
  const [pumps, setPumps] = useState(createDefaultPumpState);
  const [addIns, setAddIns] = useState<string[]>([]);
  const [toppings, setToppings] = useState<string[]>([]);
  const [espresso, setEspresso] = useState<string[]>([]);
  const [milkOpen, setMilkOpen] = useState(false);

  const selectedSize = DRINK_SIZES.find((item) => item.id === size)!;
  const selectedMilk = DRINK_MILKS.find((item) => item.id === milkId)!;

  const unitPrice = useMemo(() => {
    let total = product.price + selectedSize.priceDelta + selectedMilk.priceDelta;

    for (const flavor of DRINK_FLAVOR_PUMPS) {
      const count = pumps[flavor.id] ?? 0;
      const billable = Math.max(0, count - flavor.defaultPumps);
      total += billable * flavor.pricePerPump;
    }

    for (const id of addIns) {
      total += DRINK_ADD_INS.find((item) => item.id === id)?.priceDelta ?? 0;
    }
    for (const id of toppings) {
      total += DRINK_TOPPINGS.find((item) => item.id === id)?.priceDelta ?? 0;
    }
    for (const id of espresso) {
      total += DRINK_ESPRESSO.find((item) => item.id === id)?.priceDelta ?? 0;
    }

    return total;
  }, [product.price, selectedSize, selectedMilk, pumps, addIns, toppings, espresso]);

  const isCustomized =
    size !== "medium" ||
    milkId !== DRINK_MILKS[0].id ||
    addIns.length > 0 ||
    toppings.length > 0 ||
    espresso.length > 0 ||
    DRINK_FLAVOR_PUMPS.some(
      (flavor) => (pumps[flavor.id] ?? 0) !== flavor.defaultPumps,
    );

  const resetAll = () => {
    setSize("medium");
    setMilkId(DRINK_MILKS[0].id);
    setPumps(createDefaultPumpState());
    setAddIns([]);
    setToppings([]);
    setEspresso([]);
    setQuantity(1);
  };

  const toggleChoice = (
    list: string[],
    setList: (next: string[]) => void,
    id: string,
  ) => {
    setList(list.includes(id) ? list.filter((item) => item !== id) : [...list, id]);
  };

  const buildModifiers = (): CartItemModifier[] => {
    const modifiers: CartItemModifier[] = [
      {
        groupId: "size",
        optionId: selectedSize.id,
        name: selectedSize.label,
        priceDelta: selectedSize.priceDelta,
      },
      {
        groupId: "milk",
        optionId: selectedMilk.id,
        name: selectedMilk.name,
        priceDelta: selectedMilk.priceDelta,
      },
    ];

    for (const flavor of DRINK_FLAVOR_PUMPS) {
      const count = pumps[flavor.id] ?? 0;
      if (count <= 0) continue;
      const billable = Math.max(0, count - flavor.defaultPumps);
      modifiers.push({
        groupId: "flavor",
        optionId: flavor.id,
        name: `${flavor.name} ×${count}`,
        priceDelta: billable * flavor.pricePerPump,
      });
    }

    for (const id of addIns) {
      const option = DRINK_ADD_INS.find((item) => item.id === id);
      if (!option) continue;
      modifiers.push({
        groupId: "add-ins",
        optionId: option.id,
        name: option.name,
        priceDelta: option.priceDelta,
      });
    }
    for (const id of toppings) {
      const option = DRINK_TOPPINGS.find((item) => item.id === id);
      if (!option) continue;
      modifiers.push({
        groupId: "toppings",
        optionId: option.id,
        name: option.name,
        priceDelta: option.priceDelta,
      });
    }
    for (const id of espresso) {
      const option = DRINK_ESPRESSO.find((item) => item.id === id);
      if (!option) continue;
      modifiers.push({
        groupId: "espresso",
        optionId: option.id,
        name: option.name,
        priceDelta: option.priceDelta,
      });
    }

    return modifiers;
  };

  const handleAdd = () => {
    const matchedSize = product.sizes?.find(
      (item) => item.sizeName.toLowerCase() === selectedSize.label.toLowerCase(),
    );
    onAddToCart({
      product,
      quantity,
      unitPrice: matchedSize?.price || unitPrice,
      sizeId: matchedSize?.id,
      note: selectedSize.label,
      modifiers: buildModifiers(),
    });
    onClose();
  };

  if (view === "flavors") {
    return (
      <ModalShell onBackdropClick={onClose}>
        <div className="flex min-h-0 flex-1 flex-col px-[var(--kiosk-pad-x)] pb-[var(--kiosk-pad-y)] pt-[var(--kiosk-pad-y)]">
          <header className="flex items-center justify-between">
            <h2 className="text-[24px] font-bold text-[#1a1a1a]">
              Customizing Flavors
            </h2>
            <button
              type="button"
              aria-label="Close"
              onClick={onClose}
              className="rounded-lg p-2 text-[#00562C]"
            >
              <X className="size-7" />
            </button>
          </header>

          <div className="mt-5 min-h-0 flex-1 space-y-5 overflow-y-auto overscroll-contain pb-3">
            <FlavorSection title="Add-ins">
              {DRINK_ADD_INS.map((option) => (
                <ChoiceRow
                  key={option.id}
                  label={option.name}
                  price={option.priceDelta}
                  selected={addIns.includes(option.id)}
                  onToggle={() => toggleChoice(addIns, setAddIns, option.id)}
                />
              ))}
            </FlavorSection>

            <FlavorSection title="Toppings">
              {DRINK_TOPPINGS.map((option) => (
                <ChoiceRow
                  key={option.id}
                  label={option.name}
                  price={option.priceDelta}
                  selected={toppings.includes(option.id)}
                  onToggle={() => toggleChoice(toppings, setToppings, option.id)}
                />
              ))}
            </FlavorSection>

            <FlavorSection title="Espresso & shot options">
              {DRINK_ESPRESSO.map((option) => (
                <ChoiceRow
                  key={option.id}
                  label={option.name}
                  price={option.priceDelta}
                  selected={espresso.includes(option.id)}
                  onToggle={() => toggleChoice(espresso, setEspresso, option.id)}
                />
              ))}
            </FlavorSection>

            <FlavorSection title="Flavors">
              {DRINK_FLAVOR_PUMPS.map((flavor) => (
                <PumpRow
                  key={flavor.id}
                  label={flavor.name}
                  value={pumps[flavor.id] ?? 0}
                  max={flavor.maxPumps}
                  onChange={(next) =>
                    setPumps((prev) => ({ ...prev, [flavor.id]: next }))
                  }
                />
              ))}
            </FlavorSection>
          </div>

          <button
            type="button"
            onClick={() => setView("product")}
            className="mt-3 h-[58px] w-full rounded-[16px] bg-[#00562C] text-[18px] font-semibold text-white"
          >
            Done Customizing
          </button>
        </div>
      </ModalShell>
    );
  }

  return (
    <ModalShell onBackdropClick={onClose}>
      <div className="flex min-h-0 flex-1 flex-col px-[var(--kiosk-pad-x)] pb-[var(--kiosk-pad-y)] pt-[var(--kiosk-pad-y)]">
        <header className="flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-[26px] font-bold text-[#1a1a1a]">
                {product.name}
              </h2>
              <span
                className={cn(
                  "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[12px] font-semibold",
                  cold
                    ? "bg-sky-100 text-sky-700"
                    : "bg-orange-100 text-orange-600",
                )}
              >
                {cold ? (
                  <Snowflake className="size-3.5" />
                ) : (
                  <Flame className="size-3.5" />
                )}
                {cold ? "Cold" : "Hot"}
              </span>
            </div>
            <p className="mt-1 text-[14px] text-neutral-500">{product.tag}</p>
          </div>
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="rounded-lg p-2 text-[#00562C]"
          >
            <X className="size-7" />
          </button>
        </header>

        <div className="mt-4 min-h-0 flex-1 overflow-y-auto overscroll-contain">
          <div className="relative mx-auto aspect-square w-[56%] overflow-hidden rounded-[22px] bg-[#f3f1eb]">
            <Image
              src={product.imageSrc}
              alt={product.name}
              fill
              className="object-cover"
              sizes="280px"
            />
          </div>

          <div className="mt-5 grid grid-cols-3 gap-2">
            {DRINK_SIZES.map((option) => {
              const active = size === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setSize(option.id)}
                  className={cn(
                    "rounded-full px-3 py-3 text-[15px] font-semibold transition",
                    active
                      ? "bg-[#00562C] text-white"
                      : "bg-white text-[#00562C] shadow-sm",
                  )}
                >
                  {option.label}
                </button>
              );
            })}
          </div>

          <div className="mt-5 rounded-[18px] bg-white p-4 shadow-[0_2px_12px_rgba(0,0,0,0.04)]">
            <div className="flex items-baseline justify-between">
              <p className="text-[15px] font-semibold text-[#1a1a1a]">
                What&apos;s Included
              </p>
              <p className="text-[18px] font-bold text-[#00562C]">
                {formatCurrency(product.price + selectedSize.priceDelta)}
              </p>
            </div>
            <ul className="mt-3 space-y-1.5 text-[14px] text-neutral-500">
              {DEFAULT_INCLUDED.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>

          <div className="mt-4 space-y-3">
            {DRINK_FLAVOR_PUMPS.filter((f) => f.defaultPumps > 0 || (pumps[f.id] ?? 0) > 0)
              .slice(0, 2)
              .map((flavor) => (
                <PumpRow
                  key={flavor.id}
                  label={flavor.name}
                  value={pumps[flavor.id] ?? 0}
                  max={flavor.maxPumps}
                  onChange={(next) =>
                    setPumps((prev) => ({ ...prev, [flavor.id]: next }))
                  }
                />
              ))}

            <div className="rounded-[16px] bg-white p-3 shadow-sm">
              <button
                type="button"
                onClick={() => setMilkOpen((v) => !v)}
                className="flex w-full items-center justify-between gap-3 text-left"
              >
                <div>
                  <p className="text-[13px] text-neutral-500">Milk</p>
                  <p className="text-[15px] font-semibold text-[#1a1a1a]">
                    {selectedMilk.name}
                  </p>
                </div>
                <ChevronDown
                  className={cn(
                    "size-5 text-neutral-400 transition",
                    milkOpen && "rotate-180",
                  )}
                />
              </button>
              {milkOpen ? (
                <div className="mt-3 space-y-2 border-t border-neutral-100 pt-3">
                  {DRINK_MILKS.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => {
                        setMilkId(option.id);
                        setMilkOpen(false);
                      }}
                      className={cn(
                        "flex w-full items-center justify-between rounded-[12px] px-3 py-2.5 text-left text-[14px]",
                        milkId === option.id
                          ? "bg-[#e2ede1] font-semibold text-[#00562C]"
                          : "bg-[#f7f5f0] text-[#1a1a1a]",
                      )}
                    >
                      <span>{option.name}</span>
                      {option.priceDelta > 0 ? (
                        <span>+{formatCurrency(option.priceDelta)}</span>
                      ) : null}
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        </div>

        <div className="mt-4 shrink-0 space-y-3">
          <div
            className={cn(
              "grid gap-3",
              isCustomized ? "grid-cols-2" : "grid-cols-1",
            )}
          >
            <button
              type="button"
              onClick={() => setView("flavors")}
              className="h-[54px] rounded-[14px] bg-white text-[16px] font-semibold text-[#00562C] shadow-sm"
            >
              Customize
            </button>
            {isCustomized ? (
              <button
                type="button"
                onClick={resetAll}
                className="inline-flex h-[54px] items-center justify-center gap-2 rounded-[14px] bg-[#efebe3] text-[16px] font-semibold text-neutral-600"
              >
                <RotateCcw className="size-4" />
                Reset
              </button>
            ) : null}
          </div>

          <div className="flex items-center gap-3">
            <div className="inline-flex items-center gap-3 rounded-full bg-white px-2 py-1.5 shadow-sm">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="flex size-10 items-center justify-center rounded-full bg-[#f3f1eb] text-[#00562C]"
              >
                <Minus className="size-4" />
              </button>
              <span className="min-w-6 text-center text-[16px] font-bold">
                {quantity}
              </span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQuantity((q) => q + 1)}
                className="flex size-10 items-center justify-center rounded-full bg-[#f3f1eb] text-[#00562C]"
              >
                <Plus className="size-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className="flex h-[56px] flex-1 items-center justify-center rounded-[14px] bg-[#00562C] text-[17px] font-semibold text-white"
            >
              Add to Cart · {formatCurrency(unitPrice * quantity)}
            </button>
          </div>
        </div>
      </div>
    </ModalShell>
  );
}

function FlavorSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-[18px] bg-white p-4 shadow-sm">
      <h3 className="text-[13px] font-bold uppercase tracking-[0.12em] text-neutral-500">
        {title}
      </h3>
      <div className="mt-3 space-y-2">{children}</div>
    </section>
  );
}

function ChoiceRow({
  label,
  price,
  selected,
  onToggle,
}: {
  label: string;
  price: number;
  selected: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className={cn(
        "flex w-full items-center justify-between rounded-[12px] px-3 py-3 text-left",
        selected ? "bg-[#e2ede1]" : "bg-[#f7f5f0]",
      )}
    >
      <span className="flex items-center gap-2 text-[15px] font-medium text-[#1a1a1a]">
        {selected ? <Check className="size-4 text-[#00562C]" /> : null}
        {label}
      </span>
      <span className="text-[14px] text-neutral-500">
        {price > 0 ? `+${formatCurrency(price)}` : "Free"}
      </span>
    </button>
  );
}

function PumpRow({
  label,
  value,
  max,
  onChange,
}: {
  label: string;
  value: number;
  max: number;
  onChange: (next: number) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-[16px] bg-white p-3 shadow-sm">
      <p className="min-w-0 flex-1 text-[14px] font-medium text-[#1a1a1a]">
        {label}
      </p>
      <div className="inline-flex items-center gap-2 rounded-full bg-[#f3f1eb] px-1.5 py-1">
        <button
          type="button"
          aria-label={`Decrease ${label}`}
          onClick={() => onChange(Math.max(0, value - 1))}
          className="flex size-8 items-center justify-center rounded-full bg-white text-[#00562C]"
        >
          <Minus className="size-3.5" />
        </button>
        <span className="min-w-5 text-center text-[14px] font-bold">{value}</span>
        <button
          type="button"
          aria-label={`Increase ${label}`}
          onClick={() => onChange(Math.min(max, value + 1))}
          className="flex size-8 items-center justify-center rounded-full bg-white text-[#00562C]"
        >
          <Plus className="size-3.5" />
        </button>
      </div>
    </div>
  );
}
