import type { ReactNode } from "react";
import { KioskProviders, KioskShell, SessionBootstrap } from "@/components/layout";

/**
 * Shared layout for all kiosk customer / staff flows.
 * Keeps the portrait frame consistent across routes.
 */
export default function KioskLayout({ children }: { children: ReactNode }) {
  return (
    <KioskShell>
      <SessionBootstrap />
      <KioskProviders>{children}</KioskProviders>
    </KioskShell>
  );
}
