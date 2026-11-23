"use client";

import Image from "next/image";
import Link from "next/link";
import { ASSETS } from "@/constants/assets";
import { ROUTES } from "@/constants/routes";

export function AttractScreen() {
  return (
    <main className="relative flex h-full min-h-0 flex-col bg-[#00562C] px-8 pb-8 pt-8 text-white">
      <header className="flex shrink-0 items-center gap-4">
        <div className="relative size-[72px] shrink-0 overflow-hidden rounded-[18px] bg-[#f3efe6] shadow-sm">
          <Image
            src={ASSETS.logo}
            alt="Kaffee Krümel"
            fill
            className="object-contain p-1.5"
            priority
            sizes="72px"
          />
        </div>
        <div className="min-w-0">
          <h1 className="text-[26px] font-bold tracking-[0.06em]">
            KAFFEE KRÜMEL
          </h1>
          <p className="mt-1 text-[16px] text-white/90">
            Your coffee. Your way.
          </p>
        </div>
      </header>

      <section className="relative mt-6 min-h-0 flex-1 overflow-hidden rounded-[22px]">
        <Image
          src={ASSETS.hero}
          alt=""
          fill
          className="object-cover object-[center_35%]"
          priority
          sizes="1080px"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/20 to-transparent" />
        <div className="relative z-10 px-8 pb-6 pt-8">
          <h2 className="max-w-[14ch] text-[40px] font-bold leading-[1.15] tracking-tight">
            Every Cup Begins with a Smile
          </h2>
          {/* Figma: body copy wraps to exactly 2 lines across the hero */}
          <p className="mt-4 max-w-[38rem] text-[17px] font-normal leading-[1.45] text-white/90">
            Order your favorite drinks and snacks, customize them your way, and
            skip the wait. Fast, simple, and made for coffee lovers.
          </p>
        </div>
      </section>

      <div className="mt-6 shrink-0">
        <Link
          href={ROUTES.menu}
          className="flex h-16 w-full items-center justify-center rounded-[22px] bg-[#e8dcc8] text-[24px] font-semibold tracking-wide text-[#00562C] shadow-[0_8px_24px_rgba(0,0,0,0.18)] transition active:scale-[0.99]"
        >
          Get Started
        </Link>
        <p className="mt-3 text-center text-[12px] font-medium tracking-[0.18em] text-white/75">
          TOUCH TO ORDER / FRESHLY MADE FOR YOU
        </p>
        <Link
          href={ROUTES.login}
          className="mt-2 block text-center text-[12px] font-medium tracking-[0.12em] text-white/45 underline-offset-4 hover:text-white/70 hover:underline"
        >
          TEAM ACCESS
        </Link>
      </div>
    </main>
  );
}
