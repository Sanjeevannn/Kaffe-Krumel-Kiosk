import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ProductListScreen } from "@/features/products";
import { PRODUCT_FILTER_CHIPS } from "@/constants/products";
import type { MenuCategoryKind } from "@/stores/menu-store";

export function generateStaticParams() {
  return PRODUCT_FILTER_CHIPS.map((chip) => ({
    kind: chip.kind,
    subcategory: chip.id,
  }));
}

interface SubcategoryPageProps {
  params: Promise<{ kind: string; subcategory: string }>;
}

function isMenuKind(value: string): value is MenuCategoryKind {
  return value === "drinks" || value === "food";
}

function ProductFallback() {
  return (
    <div className="flex h-full items-center justify-center bg-[#f7f5f0] text-neutral-500">
      Loading…
    </div>
  );
}

async function SubcategoryDetails({ params }: SubcategoryPageProps) {
  const { kind, subcategory } = await params;

  if (!isMenuKind(kind)) {
    notFound();
  }

  const chip = PRODUCT_FILTER_CHIPS.find(
    (entry) => entry.id === subcategory && entry.kind === kind,
  );

  if (!chip) {
    notFound();
  }

  return (
    <ProductListScreen
      initialKind={kind}
      initialSubcategoryId={subcategory}
    />
  );
}

export default function SubcategoryPage({ params }: SubcategoryPageProps) {
  return (
    <Suspense fallback={<ProductFallback />}>
      <SubcategoryDetails params={params} />
    </Suspense>
  );
}
