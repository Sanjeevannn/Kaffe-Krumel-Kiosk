"use client";

import { useRouter } from "next/navigation";
import { useClock } from "@/hooks/use-clock";
import { ROUTES } from "@/constants/routes";
import { useAuthStore } from "@/stores/auth-store";
import { useCartStore } from "@/stores/cart-store";
import { useMenuStore } from "@/stores/menu-store";

interface KioskHeaderProps {
  onLogout?: () => void;
}

export function KioskHeader({ onLogout }: KioskHeaderProps) {
  const router = useRouter();
  const { time, weekdayDate } = useClock();
  const clearSession = useAuthStore((s) => s.clearSession);
  const clearCart = useCartStore((s) => s.clearCart);
  const clearSelection = useMenuStore((s) => s.clearSelection);

  const handleLogout = () => {
    if (onLogout) {
      onLogout();
      return;
    }
    clearSession();
    clearCart();
    clearSelection();
    router.push(ROUTES.login);
  };

  return (
    <header className="flex shrink-0 items-start justify-between bg-[#00562C] px-8 pb-6 pt-8 text-white">
      <div className="min-w-0 pr-3">
        <p className="text-[22px] font-bold tracking-[0.04em]">KAFFEE KRÜMEL</p>
        <p className="mt-1 text-[15px] font-normal text-white/85">
          Point of Sales
        </p>
      </div>

      <div className="shrink-0 text-right text-[15px] leading-relaxed">
        <p className="font-medium">{time}</p>
        <button
          type="button"
          onClick={handleLogout}
          className="mt-0.5 block w-full text-right font-medium underline-offset-2 hover:underline"
        >
          Log out
        </button>
        <p className="mt-0.5 text-white/90">{weekdayDate}</p>
      </div>
    </header>
  );
}
