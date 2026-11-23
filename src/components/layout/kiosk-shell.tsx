"use client";

import { useEffect, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { kioskConfig } from "@/config/kiosk.config";

interface KioskShellProps {
  children: ReactNode;
  className?: string;
}

const REF_W = kioskConfig.display.referenceWidth;
const REF_H = kioskConfig.display.referenceHeight;

/**
 * Fixed 1080×1920 design canvas, scaled to fit any display.
 * Real kiosk (1080×1920) → scale 1. Laptop preview → uniform shrink (Figma proportions stay).
 */
export function KioskShell({ children, className }: KioskShellProps) {
  // null until mounted → avoids SSR/client scale mismatch
  const [scale, setScale] = useState<number | null>(null);

  useEffect(() => {
    const update = () => {
      const next = Math.min(window.innerWidth / REF_W, window.innerHeight / REF_H);
      setScale(Number.isFinite(next) && next > 0 ? next : 1);
    };

    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const ready = scale != null;

  return (
    <div className="kiosk-root flex h-dvh w-full items-center justify-center overflow-hidden bg-neutral-950">
      <div
        className={cn(
          "kiosk-frame relative flex flex-col overflow-hidden bg-[var(--kiosk-surface)]",
          !ready && "opacity-0",
          className,
        )}
        style={{
          width: REF_W,
          height: REF_H,
          transform: ready ? `scale(${scale})` : undefined,
          transformOrigin: "center center",
        }}
      >
        {children}
      </div>
    </div>
  );
}
