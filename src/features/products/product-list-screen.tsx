"use client";

import { useDeferredValue, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft, Search, ShoppingBag } from "lucide-react";
import { ROUTES } from "@/constants/routes";
import type { CatalogProduct } from "@/constants/products";
import { KioskHeader } from "@/components/layout";
import { useCartStore } from "@/stores/cart-store";
import { useCatalogStore } from "@/stores/catalog-store";
import { useCheckoutStore } from "@/stores/checkout-store";
import {
  useMenuStore,
  type MenuCategoryKind,
} from "@/stores/menu-store";
import { cn } from "@/lib/utils";
import { DrinkCustomizeModal } from "./drink-customize-modal";
import { ProductCard } from "./product-card";

interface ProductListScreenProps {
  initialKind: MenuCategoryKind;
  initialSubcategoryId: string;
}

export function ProductListScreen({
  initialKind,
  initialSubcategoryId,
}: ProductListScreenProps) {
  const router = useRouter();
  const setSelectedKind = useMenuStore((s) => s.setSelectedKind);
  const addItem = useCartStore((s) => s.addItem);
  const itemCount = useCartStore((s) => s.getItemCount());
  const openCart = useCheckoutStore((s) => s.openCart);

  const [kind, setKind] = useState<MenuCategoryKind>(initialKind);
  const [activeChip, setActiveChip] = useState(initialSubcategoryId);
  const [query, setQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<CatalogProduct | null>(
    null,
  );
  const deferredQuery = useDeferredValue(query);

  const allChips = useCatalogStore((s) => s.chips);
  const catalogProducts = useCatalogStore((s) => s.products);
  const offers = useCatalogStore((s) => s.offers);
  const fromApi = useCatalogStore((s) => s.fromApi);
  const catalogLoaded = useCatalogStore((s) => s.loaded);
  const catalogError = useCatalogStore((s) => s.error);
  const getCatalog = useCatalogStore((s) => s.getCatalog);
  const chips = useMemo(
    () => allChips.filter((chip) => chip.kind === kind),
    [allChips, kind],
  );

  const products = useMemo(
    () =>
      getCatalog({
        kind,
        subcategoryId: activeChip,
        query: deferredQuery,
      }),
    [getCatalog, kind, activeChip, deferredQuery, catalogProducts, offers],
  );

  const headline =
    kind === "drinks" ? "A little cup of happiness." : "Something to savor.";

  const switchKind = (next: MenuCategoryKind) => {
    setKind(next);
    setSelectedKind(next);
    const nextChips = useCatalogStore.getState().getChips(next);
    const nextChip = nextChips[0]?.id ?? "";
    setActiveChip(nextChip);
    setQuery("");
    if (nextChip) {
      router.replace(`${ROUTES.menu}/${next}/${nextChip}`);
    } else {
      router.replace(`${ROUTES.menu}/${next}`);
    }
  };

  const selectChip = (chipId: string) => {
    setActiveChip(chipId);
    router.replace(`${ROUTES.menu}/${kind}/${chipId}`);
  };

  const handleAdd = (product: CatalogProduct) => {
    if (product.kind === "drinks") {
      setSelectedProduct(product);
      return;
    }

    addItem({
      productId: product.id,
      numericProductId: product.numericId,
      comboOfferId: product.comboOfferId,
      name: product.name,
      unitPrice: product.price,
      quantity: 1,
      imageUrl: product.imageSrc,
      modifiers: [],
      source: product.source,
    });
  };

  return (
    <div className="flex h-full min-h-0 flex-col bg-[#f7f5f0]">
      <KioskHeader />

      <main className="flex min-h-0 flex-1 flex-col px-[var(--kiosk-pad-x)] pt-[var(--kiosk-pad-y)]">
        <h1 className="kiosk-title font-bold tracking-tight text-[#00562C]">
          {headline}
        </h1>

        {/* Figma: back + Food/Drinks toggle + search on one row */}
        <div className="mt-6 flex items-center gap-3">
          <div className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#ebe8e1] p-1.5">
            <button
              type="button"
              aria-label="Go back"
              onClick={() => router.push(`${ROUTES.menu}/${kind}`)}
              className="flex size-12 shrink-0 items-center justify-center rounded-[14px] bg-white text-[#00562C] shadow-sm transition active:scale-95"
            >
              <ChevronLeft className="size-6" strokeWidth={2.25} />
            </button>

            <div className="flex items-center gap-1.5 pr-1">
              {(["food", "drinks"] as const).map((option) => {
                const active = kind === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => switchKind(option)}
                    className={cn(
                      "min-w-[104px] rounded-full px-5 py-2.5 text-[15px] font-semibold transition",
                      active
                        ? "bg-[#e2ede1] text-[#00562C]"
                        : "bg-white text-[#00562C]",
                    )}
                  >
                    {option === "food" ? "Food" : "Drinks"}
                  </button>
                );
              })}
            </div>
          </div>

          <label className="relative min-w-0 flex-1">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-neutral-400"
              aria-hidden
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search"
              className="h-12 w-full rounded-full border-0 bg-white pl-12 pr-5 text-[15px] text-[#1a1a1a] shadow-sm outline-none placeholder:text-neutral-400"
            />
          </label>
        </div>

        <div className="mt-5 flex flex-wrap gap-2.5">
          {chips.map((chip) => {
            const active = activeChip === chip.id;
            return (
              <button
                key={chip.id}
                type="button"
                onClick={() => selectChip(chip.id)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full px-4 py-2 text-[14px] font-medium transition",
                  active
                    ? "bg-[#00562C] text-white"
                    : "bg-white text-[#1a1a1a] shadow-sm",
                )}
              >
                <span aria-hidden>{chip.emoji}</span>
                <span>{chip.label}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-[var(--kiosk-gap)] min-h-0 flex-1 overflow-y-auto overscroll-contain pb-3">
          {catalogLoaded && !fromApi ? (
            <p className="pb-3 text-center text-[14px] text-neutral-400">
              {catalogError
                ? `Showing example menu · ${catalogError}`
                : "Showing example menu until the kiosk device is signed in."}
            </p>
          ) : null}
          {products.length === 0 ? (
            <p className="py-12 text-center text-neutral-500">
              No products found.
            </p>
          ) : (
            <div className="kiosk-grid-products">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAdd={handleAdd}
                  onOpen={
                    product.kind === "drinks" ? setSelectedProduct : undefined
                  }
                />
              ))}
            </div>
          )}
        </div>
      </main>

      <div className="shrink-0 px-[var(--kiosk-pad-x)] pb-[var(--kiosk-pad-y)] pt-2">
        <button
          type="button"
          onClick={openCart}
          className="kiosk-btn flex w-full items-center justify-center gap-3 rounded-[var(--kiosk-radius)] bg-[#00562C] text-[clamp(1rem,2.5cqi,1.25rem)] font-semibold text-white shadow-[0_8px_24px_rgba(0,86,44,0.28)] transition active:scale-[0.99]"
        >
          <ShoppingBag className="size-6" strokeWidth={2.25} />
          <span>Cart</span>
          {itemCount > 0 && (
            <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[clamp(0.7rem,1.7cqi,0.875rem)]">
              {itemCount}
            </span>
          )}
        </button>
      </div>

      {selectedProduct ? (
        <DrinkCustomizeModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={({ product, quantity, unitPrice, sizeId, note, modifiers }) => {
            addItem({
              productId: product.id,
              numericProductId: product.numericId,
              comboOfferId: product.comboOfferId,
              sizeId,
              name: product.name,
              unitPrice,
              quantity,
              imageUrl: product.imageSrc,
              note,
              modifiers,
              source: product.source,
            });
          }}
        />
      ) : null}
    </div>
  );
}
