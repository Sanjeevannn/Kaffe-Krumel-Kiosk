import { Suspense } from "react";
import { notFound } from "next/navigation";
import { CategoryBrowseScreen } from "@/features/products";
import type { MenuCategoryKind } from "@/stores/menu-store";

export function generateStaticParams() {
  return [{ kind: "drinks" }, { kind: "food" }];
}

interface MenuKindPageProps {
  params: Promise<{ kind: string }>;
}

function isMenuKind(value: string): value is MenuCategoryKind {
  return value === "drinks" || value === "food";
}

function BrowseFallback() {
  return (
    <div className="flex h-full items-center justify-center bg-[#f7f5f0] text-neutral-500">
      Loading…
    </div>
  );
}

async function MenuKindDetails({ params }: MenuKindPageProps) {
  const { kind } = await params;

  if (!isMenuKind(kind)) {
    notFound();
  }

  return <CategoryBrowseScreen initialKind={kind} />;
}

export default function MenuKindPage({ params }: MenuKindPageProps) {
  return (
    <Suspense fallback={<BrowseFallback />}>
      <MenuKindDetails params={params} />
    </Suspense>
  );
}
