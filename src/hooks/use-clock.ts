"use client";

import { useEffect, useState } from "react";

function formatParts(date: Date) {
  const time = new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(date);

  const weekdayDate = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(date);

  return { time, weekdayDate };
}

export function useClock() {
  const [now, setNow] = useState<{ time: string; weekdayDate: string } | null>(
    null,
  );

  useEffect(() => {
    const tick = () => setNow(formatParts(new Date()));
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, []);

  return {
    time: now?.time ?? "--:--",
    weekdayDate: now?.weekdayDate ?? "",
  };
}
