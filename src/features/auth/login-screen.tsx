"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import { ASSETS } from "@/constants/assets";
import { ROUTES } from "@/constants/routes";
import { authService } from "@/services/auth.service";
import { useAuthStore } from "@/stores/auth-store";
import { useCatalogStore } from "@/stores/catalog-store";
import axios from "axios";

export function LoginScreen() {
  const router = useRouter();
  const setSession = useAuthStore((s) => s.setSession);
  const loadCatalog = useCatalogStore((s) => s.load);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (!username.trim() || !password.trim()) {
      setError("Please enter login ID and password.");
      return;
    }

    setSubmitting(true);
    try {
      const session = await authService.login({ username, password });
      setSession(session);
      await loadCatalog();
      router.push(ROUTES.home);
    } catch (err) {
      const message = axios.isAxiosError(err)
        ? (err.response?.data as { message?: string } | undefined)?.message ||
          err.message
        : "Could not sign in.";
      setError(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="relative flex h-full min-h-0 flex-col overflow-y-auto overscroll-contain bg-[#f7f5f0]">
      <section className="shrink-0 bg-[#00562C] px-[var(--kiosk-pad-x)] pb-[clamp(4rem,12cqh,7rem)] pt-[var(--kiosk-pad-y)] text-white">
        <p className="text-[clamp(0.7rem,1.7cqi,0.8rem)] font-semibold uppercase tracking-[0.18em] text-[#c9e0d1]">
          Kaffee Krümel
        </p>
        <h1 className="kiosk-title mt-[clamp(1rem,3cqh,1.5rem)] max-w-[14ch] font-bold tracking-tight">
          A fresh start.
          <br />
          A better coffee break.
        </h1>
        <p className="mt-[clamp(1.25rem,4cqh,2.5rem)] text-[clamp(0.65rem,1.5cqi,0.75rem)] font-semibold uppercase tracking-[0.16em] text-[#c9e0d1]">
          Kiosk / Team Access
        </p>
      </section>

      <section className="relative z-10 -mt-12 flex flex-1 flex-col px-[var(--kiosk-pad-x)] pb-[var(--kiosk-pad-y)] min-[700px]:-mt-16">
        <p className="mb-3 text-center text-[clamp(0.85rem,2cqi,0.95rem)] text-neutral-500">
          Sign in to manage your kiosk
        </p>

        <form
          onSubmit={handleSubmit}
          className="mx-auto w-full max-w-[520px] rounded-[var(--kiosk-radius)] bg-white px-[clamp(1.25rem,4cqi,2rem)] py-[clamp(1.25rem,3.5cqh,2.25rem)] shadow-[0_18px_50px_rgba(0,0,0,0.12)]"
        >
          <div className="relative mx-auto size-[clamp(4rem,12cqi,6rem)]">
            <Image
              src={ASSETS.logo}
              alt="Kaffee Krümel"
              fill
              className="object-contain"
              sizes="96px"
              priority
            />
          </div>

          <h2 className="mt-3 text-center text-[clamp(1.25rem,3.5cqi,1.75rem)] font-bold text-[#1a1a1a]">
            KIOSK Login
          </h2>

          <label className="mt-6 block">
            <span className="text-[clamp(0.85rem,2cqi,0.95rem)] font-medium text-[#1a1a1a]">
              Login ID
            </span>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="kiosk-berlin-1"
              autoComplete="username"
              className="mt-2 h-[var(--kiosk-touch)] w-full rounded-[14px] border border-neutral-200 bg-white px-4 text-[clamp(0.9rem,2.1cqi,1rem)] outline-none transition focus:border-[#00562C]"
            />
          </label>

          <label className="mt-4 block">
            <span className="text-[clamp(0.85rem,2cqi,0.95rem)] font-medium text-[#1a1a1a]">
              Password
            </span>
            <div className="relative mt-2">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="********"
                autoComplete="current-password"
                className="h-[var(--kiosk-touch)] w-full rounded-[14px] border border-neutral-200 bg-white px-4 pr-12 text-[clamp(0.9rem,2.1cqi,1rem)] outline-none transition focus:border-[#00562C]"
              />
              <button
                type="button"
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-2 text-neutral-400"
              >
                {showPassword ? (
                  <EyeOff className="size-5" />
                ) : (
                  <Eye className="size-5" />
                )}
              </button>
            </div>
          </label>

          {error ? (
            <p className="mt-3 text-[14px] font-medium text-red-500">{error}</p>
          ) : null}

          <button
            type="submit"
            disabled={submitting}
            className="kiosk-btn mt-6 flex w-full items-center justify-center rounded-[14px] bg-[#00562C] text-[clamp(1rem,2.4cqi,1.125rem)] font-semibold text-white transition active:scale-[0.99] disabled:opacity-60"
          >
            {submitting ? "Signing in…" : "Login"}
          </button>
        </form>

        <footer className="mt-auto pt-6">
          <p className="text-[clamp(0.7rem,1.7cqi,0.8rem)] text-neutral-500">
            Kaffee Krümel · Point of Sales
          </p>
          <p className="mt-1 text-[clamp(0.65rem,1.5cqi,0.75rem)] text-neutral-400">
            Made for a smoother service.
          </p>
        </footer>
      </section>
    </main>
  );
}
