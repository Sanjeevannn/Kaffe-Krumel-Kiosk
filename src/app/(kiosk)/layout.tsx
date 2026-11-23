import type { ReactNode } from "react";
import { KioskProviders, KioskShell } from "@/components/layout";

/**
 * Shared layout for all kiosk customer / staff flows.
 * Keeps the portrait frame consistent across routes.
 */
export default function KioskLayout({ children }: { children: ReactNode }) {
  return (
    <KioskShell>
      <KioskProviders>{children}</KioskProviders>
    </KioskShell>
  );
}
