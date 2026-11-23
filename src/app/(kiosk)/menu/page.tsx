import { Suspense } from "react";
import { CategoryChooseScreen } from "@/features/products";

function MenuFallback() {
  return (
    <div className="flex h-full items-center justify-center bg-[#f7f5f0] text-neutral-500">
      Loading…
    </div>
  );
}

export default function MenuPage() {
  return (
    <Suspense fallback={<MenuFallback />}>
      <CategoryChooseScreen />
    </Suspense>
  );
}
