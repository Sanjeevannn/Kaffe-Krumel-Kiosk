import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type KioskButtonVariant = "primary" | "cream";

interface KioskButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: KioskButtonVariant;
}

const variants: Record<KioskButtonVariant, string> = {
  primary:
    "bg-[#00562C] text-white shadow-[0_8px_24px_rgba(0,86,44,0.28)] disabled:bg-[#00562C]/60",
  cream:
    "bg-[#e8dcc8] text-[#00562C] shadow-[0_8px_24px_rgba(0,0,0,0.18)] disabled:opacity-60",
};

export function KioskButton({
  children,
  className,
  variant = "primary",
  type = "button",
  ...props
}: KioskButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "kiosk-btn flex w-full items-center justify-center rounded-[var(--kiosk-radius)] text-[clamp(1rem,2.4cqi,1.375rem)] font-semibold tracking-wide transition active:scale-[0.99] disabled:pointer-events-none",
        variants[variant],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
