"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { createClient } from "nostr-wot-sdk";
import { getDefaultRelays, getProfileAggregators } from "nostr-wot-sdk/data";
import { configurePersistence } from "nostr-wot-sdk/data/cache";
import { NostrProvider } from "nostr-wot-sdk/react";

// Configure the public data cache before any descendant starts its reads.
if (typeof window !== "undefined") {
  configurePersistence({ namespace: "nostr-wot", ttlMs: 24 * 3600_000 });
}

export function WotProvider({ children }: { children: ReactNode }) {
  const [client] = useState(() => createClient({
    relays: [...getProfileAggregators(), ...getDefaultRelays()],
  }));
  const mounted = useRef(false);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      // Strict Mode immediately reattaches effects to the same client.
      queueMicrotask(() => { if (!mounted.current) client.close(); });
    };
  }, [client]);

  return <NostrProvider client={client}>{children}</NostrProvider>;
}
