"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ModalShellProps {
  children: ReactNode;
  className?: string;
  onBackdropClick?: () => void;
}

export function ModalShell({
  children,
  className,
  onBackdropClick,
}: ModalShellProps) {
  return (
    <div className="absolute inset-0 z-50 flex items-end justify-center p-[clamp(0.5rem,2cqi,1.25rem)] sm:items-center">
      <button
        type="button"
        aria-label="Close overlay"
        className="absolute inset-0 bg-black/45"
        onClick={onBackdropClick}
      />
      <div
        role="dialog"
        aria-modal="true"
        className={cn(
          "relative z-10 flex max-h-[min(96%,920px)] w-full flex-col overflow-hidden rounded-[var(--kiosk-radius)] bg-[#f7f5f0] shadow-[0_24px_80px_rgba(0,0,0,0.35)]",
          className,
        )}
      >
        {children}
      </div>
    </div>
  );
}
