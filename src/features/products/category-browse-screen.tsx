"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { ROUTES } from "@/constants/routes";
import { getSubcategoriesByKind } from "@/constants/menu-categories";
import { KioskHeader, OrderStepper } from "@/components/layout";
import { useCatalogStore } from "@/stores/catalog-store";
import {
  useMenuStore,
  type MenuCategoryKind,
} from "@/stores/menu-store";
import { cn } from "@/lib/utils";
import { SubcategoryTile } from "./subcategory-tile";

interface CategoryBrowseScreenProps {
  initialKind: MenuCategoryKind;
}

export function CategoryBrowseScreen({
  initialKind,
}: CategoryBrowseScreenProps) {
  const router = useRouter();
  const selectedKind = useMenuStore((s) => s.selectedKind);
  const setSelectedKind = useMenuStore((s) => s.setSelectedKind);

  const categories = useCatalogStore((s) => s.categories);
  const activeKind = selectedKind ?? initialKind;
  const items = getSubcategoriesByKind(activeKind, categories);

  useEffect(() => {
    if (!selectedKind) {
      setSelectedKind(initialKind);
    }
  }, [initialKind, selectedKind, setSelectedKind]);

  const switchKind = (kind: MenuCategoryKind) => {
    setSelectedKind(kind);
    router.replace(`${ROUTES.menu}/${kind}`);
  };

  return (
    <div className="flex h-full min-h-0 flex-col bg-[#f7f5f0]">
      <KioskHeader />

      <main className="flex min-h-0 flex-1 flex-col px-[var(--kiosk-pad-x)] pt-[var(--kiosk-pad-y)]">
        <h1 className="kiosk-title font-bold tracking-tight text-[#00562C]">
          Find your next favorite.
        </h1>
        <p className="kiosk-subtitle mt-2 text-neutral-500">
          Explore a category to see what&apos;s on the menu.
        </p>

        <div className="mt-[var(--kiosk-gap)] flex justify-center">
          <div className="inline-flex max-w-full items-center gap-2 overflow-x-auto rounded-full bg-[#ebe8e1] p-1.5">
            <button
              type="button"
              aria-label="Go back"
              onClick={() => router.push(ROUTES.menu)}
              className="flex size-[var(--kiosk-touch)] shrink-0 items-center justify-center rounded-full bg-white text-[#00562C] shadow-sm transition active:scale-95"
            >
              <ChevronLeft className="size-6" strokeWidth={2.25} />
            </button>

            <div className="flex items-center gap-1.5 pr-1">
              {(["food", "drinks"] as const).map((kind) => {
                const active = activeKind === kind;
                return (
                  <button
                    key={kind}
                    type="button"
                    onClick={() => switchKind(kind)}
                    className={cn(
                      "min-w-[5.5rem] rounded-full px-4 py-2 text-[clamp(0.85rem,2cqi,1rem)] font-semibold transition",
                      active
                        ? "bg-[#e2ede1] text-[#00562C]"
                        : "bg-white text-[#00562C]",
                    )}
                  >
                    {kind === "food" ? "Food" : "Drinks"}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-[var(--kiosk-gap)] min-h-0 flex-1 overflow-y-auto overscroll-contain pb-3">
          <div className="kiosk-grid-categories">
            {items.map((item) => (
              <SubcategoryTile
                key={item.id}
                label={item.label}
                imageSrc={item.imageSrc}
                onClick={() => {
                  router.push(`${ROUTES.menu}/${activeKind}/${item.id}`);
                }}
              />
            ))}
          </div>
        </div>
      </main>

      <OrderStepper currentStep={1} />
    </div>
  );
}
