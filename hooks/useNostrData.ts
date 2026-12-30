"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  _authorNotesStore, _engagementStore, _followsStore, _noteStore, _profileStore,
  fetchEngagementBatch, getAuthorNotes, getEngagement, getFollows, getProfile,
  loadMoreAuthorNotes, writePersisted, type KeyedObservable,
} from "nostr-wot-sdk/data/cache";
import { useProfile } from "nostr-wot-sdk/react";

// The feed streams into v4's keyed stores. Read the same snapshot on every
// render until that key changes. The server renders its own metadata fallback.
function useSlot<T>(store: KeyedObservable<string, T>, key: string, load?: (key: string) => Promise<unknown>) {
  const slot = useSyncExternalStore(
    useCallback((notify) => store.subscribe(key, notify), [store, key]),
    () => store.get(key),
    () => null,
  );
  useEffect(() => {
    if (load && key) void load(key).catch(() => store.setStatus(key, "error"));
  }, [store, key, load]);
  return slot;
}

export function useProfileHeader(pubkey: string) {
  const query = useProfile(pubkey);
  // On a miss, keep the persistent cache and the author's NIP-65 outbox
  // available without opening a second set of relay reads on every visit.
  const fallback = query.status === "empty" || query.status === "error";
  const cached = useSlot(_profileStore(), pubkey, fallback ? getProfile : undefined);
  useEffect(() => {
    if (!query.data) return;
    _profileStore().set(pubkey, query.data);
    writePersisted("profile", pubkey, query.data);
  }, [pubkey, query.data]);
  return {
    profile: query.data ?? cached?.value,
    loading: query.status === "loading" || (fallback && cached?.status !== "error" && !cached?.value),
  };
}

export function useCachedProfile(pubkey: string) {
  return useSlot(_profileStore(), pubkey, getProfile)?.value;
}

export function useFollows(pubkey: string) {
  return useSlot(_followsStore(), pubkey, getFollows);
}

export function useNote(id: string) {
  // getAuthorNotes populates the per-note store before emitting each ID.
  return useSlot(_noteStore(), id)?.value;
}

export function useEngagement(id: string) {
  return useSlot(_engagementStore(), id)?.value ?? getEngagement(id);
}

export function useEngagementBatch(ids: string[]) {
  const requested = useRef(new Set<string>());
  useEffect(() => {
    if (!ids.length) return;
    // Coalesce a burst of incoming notes, then request only newly visible IDs.
    const timer = setTimeout(() => {
      const fresh = ids.filter((id) => !requested.current.has(id));
      if (!fresh.length) return;
      for (const id of fresh) requested.current.add(id);
      void fetchEngagementBatch(fresh).catch(() => {
        for (const id of fresh) requested.current.delete(id);
      });
    }, 80);
    return () => clearTimeout(timer);
  }, [ids]);
}

// ProfilePage is keyed by pubkey. Keep the initial read in flight until EOSE,
// even though the store becomes fresh as soon as the first note arrives.
export function useAuthorNotes(pubkey: string) {
  const entry = useSlot(_authorNotesStore(), pubkey)?.value;
  const [isLoading, setLoading] = useState(true);
  const [exhausted, setExhausted] = useState(false);
  const pending = useRef(true);
  useEffect(() => {
    let active = true;
    void getAuthorNotes(pubkey).catch(() => null).finally(() => {
      if (active) {
        pending.current = false;
        setLoading(false);
      }
    });
    return () => { active = false; };
  }, [pubkey]);

  const loadMore = useCallback(async () => {
    if (pending.current || exhausted || !entry?.noteIds.length) return;
    pending.current = true;
    setLoading(true);
    try {
      const next = await loadMoreAuthorNotes(pubkey);
      if (next.oldestCreatedAt === entry.oldestCreatedAt) setExhausted(true);
    } catch {
      // Keep the rows already rendered and stop the visible sentinel retrying.
      setExhausted(true);
    } finally {
      pending.current = false;
      setLoading(false);
    }
  }, [entry, exhausted, pubkey]);
  return { entry, isLoading, loadMore, hasMore: !!entry?.noteIds.length && !exhausted };
}
