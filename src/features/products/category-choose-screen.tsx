"use client";

import { useRouter } from "next/navigation";
import { Hand } from "lucide-react";
import { ASSETS } from "@/constants/assets";
import { ROUTES } from "@/constants/routes";
import { KioskHeader, OrderStepper } from "@/components/layout";
import { KioskButton } from "@/components/common/kiosk-button";
import { useCatalogStore } from "@/stores/catalog-store";
import {
  useMenuStore,
  type MenuCategoryKind,
} from "@/stores/menu-store";
import { CategoryCard } from "./category-card";

const CATEGORIES: Array<{
  kind: MenuCategoryKind;
  title: string;
  badge: string;
  imageSrc: string;
  categoryCount: number;
}> = [
  {
    kind: "drinks",
    title: "Drinks",
    badge: "Hot & Cold",
    imageSrc: ASSETS.drinks,
    categoryCount: 12,
  },
  {
    kind: "food",
    title: "Food",
    badge: "Savory & Sweet",
    imageSrc: ASSETS.food,
    categoryCount: 12,
  },
];

export function CategoryChooseScreen() {
  const router = useRouter();
  const selectedKind = useMenuStore((s) => s.selectedKind);
  const setSelectedKind = useMenuStore((s) => s.setSelectedKind);
  const getSubcategories = useCatalogStore((s) => s.getSubcategories);
  const catalogLoaded = useCatalogStore((s) => s.loaded);

  const selectedLabel =
    selectedKind === "drinks"
      ? "Drinks"
      : selectedKind === "food"
        ? "Food"
        : null;

  return (
    <div className="flex h-full min-h-0 flex-col bg-[#f7f5f0]">
      <KioskHeader />

      <main className="flex min-h-0 flex-1 flex-col px-[var(--kiosk-pad-x)] pt-[var(--kiosk-pad-y)]">
        <p className="text-[clamp(0.7rem,1.6cqi,0.8rem)] font-semibold uppercase tracking-[0.14em] text-neutral-500">
          01 / Let&apos;s get started
        </p>

        <h1 className="kiosk-title mt-2 font-bold tracking-tight text-[#00562C]">
          What are you craving?
        </h1>
        <p className="kiosk-subtitle mt-2 text-neutral-500">
          Choose something delicious to begin your order.
        </p>

        <div className="mt-[var(--kiosk-gap)] flex justify-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#e2ede1] px-4 py-2 text-[clamp(0.8rem,1.9cqi,0.95rem)] font-medium text-[#1a1a1a]">
            <Hand className="size-4 shrink-0 text-[#00562C]" aria-hidden />
            <span>{selectedLabel ?? "Please Choose"}</span>
          </div>
        </div>

        <div className="mt-[var(--kiosk-gap)] grid min-h-0 flex-1 grid-cols-2 content-start gap-[clamp(0.65rem,2cqi,1.25rem)] overflow-y-auto overscroll-contain pb-2">
          {CATEGORIES.map((category) => (
            <CategoryCard
              key={category.kind}
              title={category.title}
              badge={category.badge}
              categoryCount={
                catalogLoaded
                  ? getSubcategories(category.kind).length
                  : category.categoryCount
              }
              imageSrc={category.imageSrc}
              selected={selectedKind === category.kind}
              onSelect={() => setSelectedKind(category.kind)}
            />
          ))}
        </div>

        <div className="mt-auto shrink-0 pt-[var(--kiosk-gap)]">
          <KioskButton
            disabled={!selectedKind}
            onClick={() => {
              if (!selectedKind) return;
              router.push(`${ROUTES.menu}/${selectedKind}`);
            }}
          >
            Next
          </KioskButton>
        </div>
      </main>

      <OrderStepper currentStep={1} />
    </div>
  );
}
