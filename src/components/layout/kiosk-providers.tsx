"use client";

import type { ReactNode } from "react";
import { OrderFlowOverlay } from "@/features/checkout";

export function KioskProviders({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <OrderFlowOverlay />
    </>
  );
}
