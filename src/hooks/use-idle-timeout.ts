"use client";

import { useEffect } from "react";
import { kioskConfig } from "@/config/kiosk.config";

/**
 * Calls `onIdle` after a period without user interaction.
 * Intended for kiosk session reset — wire when screens exist.
 */
export function useIdleTimeout(
  onIdle: () => void,
  timeoutMs: number = kioskConfig.session.idleTimeoutMs,
  enabled = true,
) {
  useEffect(() => {
    if (!enabled) return;

    let timer = window.setTimeout(onIdle, timeoutMs);

    const reset = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(onIdle, timeoutMs);
    };

    const events: Array<keyof WindowEventMap> = [
      "pointerdown",
      "touchstart",
      "keydown",
    ];

    events.forEach((event) => window.addEventListener(event, reset));

    return () => {
      window.clearTimeout(timer);
      events.forEach((event) => window.removeEventListener(event, reset));
    };
  }, [enabled, onIdle, timeoutMs]);
}
