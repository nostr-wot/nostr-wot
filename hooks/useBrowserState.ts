"use client";

import { useCallback, useSyncExternalStore } from "react";

const unsubscribe = () => {};
const subscribeToHydration = () => unsubscribe;
const readClient = () => true;
const readServer = () => false;

export function useIsClient(): boolean {
  return useSyncExternalStore(subscribeToHydration, readClient, readServer);
}

export function useMediaQuery(query: string): boolean {
  const read = useCallback(() => window.matchMedia(query).matches, [query]);
  const subscribe = useCallback((notify: () => void) => {
    const media = window.matchMedia(query);
    media.addEventListener("change", notify);
    return () => media.removeEventListener("change", notify);
  }, [query]);
  return useSyncExternalStore(subscribe, read, readServer);
}
