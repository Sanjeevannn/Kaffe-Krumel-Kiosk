"use client";

import { useEffect } from "react";
import { useAuthStore } from "@/stores/auth-store";
import { useCatalogStore } from "@/stores/catalog-store";

export function SessionBootstrap() {
  const hydrate = useAuthStore((s) => s.hydrate);
  const loadCatalog = useCatalogStore((s) => s.load);
  const hydrated = useAuthStore((s) => s.hydrated);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  useEffect(() => {
    if (!hydrated || !isAuthenticated) return;
    void loadCatalog();
  }, [hydrated, isAuthenticated, loadCatalog]);

  return null;
}
