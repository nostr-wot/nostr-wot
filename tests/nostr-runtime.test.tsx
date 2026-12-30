import assert from "node:assert/strict";
import { test } from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import { SimplePool, type Event } from "nostr-tools";
import { resetPool, setPool } from "nostr-wot-sdk/data";
import { fetchEngagementBatch, getEngagement } from "nostr-wot-sdk/data/cache";
import { WotProvider } from "../components/providers/WotProvider";
import { useAuthorNotes, useEngagement, useFollows, useProfileHeader } from "../hooks/useNostrData";
import { rankReplies, type ThreadReply } from "../lib/client/threadFetch";
import { ExtensionGraphSource } from "../lib/graph/sources";

const author = "a".repeat(64);
const note = "b".repeat(64);
const reply = (pubkey: string, id: string): ThreadReply => ({
  id, nevent: id, pubkey, content: id, createdAt: 100, reactionCount: 0, author: null,
});
const replies = [reply("1".repeat(64), "outside"), reply("2".repeat(64), "far"), reply("3".repeat(64), "near")];

test("v4 profile and feed hooks render without an extension, signer or network", () => {
  function Summary() {
    const { loading } = useProfileHeader(author);
    const follows = useFollows(author);
    const notes = useAuthorNotes(author);
    const engagement = useEngagement(note);
    return <span>{[loading, follows === null, notes.isLoading, engagement.reactionCount].join(",")}</span>;
  }
  assert.equal(renderToStaticMarkup(<WotProvider><Summary /></WotProvider>), "<span>true,true,true,0</span>");
});

test("the feed reads reactions, reposts and zap totals from the same v4 engagement cache", async (t) => {
  const pool = new SimplePool();
  const seen: number[] = [];
  pool.subscribeMany = (_relays, filter, handlers) => {
    const kind = filter.kinds![0];
    seen.push(kind);
    const event: Event = {
      kind, content: "+", id: String(kind), sig: "", created_at: 1, pubkey: author,
      tags: [["e", note], ["bolt11", "lnbc420n"]],
    };
    handlers.onevent?.(event);
    handlers.oneose?.();
    return { close() {} };
  };
  setPool(pool);
  t.after(resetPool);
  await fetchEngagementBatch([note]);
  assert.deepEqual(seen.sort((a, b) => a - b), [6, 7, 9735]);
  assert.deepEqual(getEngagement(note), { reactionCount: 1, repostCount: 1, zapTotalSats: 42 });
});

test("offline or incomplete local trust leaves every reply visible in the original order", async () => {
  const graph = new ExtensionGraphSource(author, {
    getPublicKey: async () => author,
    wot: {
      getStatus: async () => ({ mode: "local", hasLocalGraph: true }),
      getFollows: async () => [],
      getDistanceBatch: async () => { throw new Error("offline"); },
    },
  });
  const failed = await graph.metrics(replies.map((r) => r.pubkey), new AbortController().signal).catch(() => null);
  assert.equal(failed, null);
  for (const metrics of [failed, new Map([[replies[0].pubkey, { hops: null }]])]) {
    assert.deepEqual(rankReplies(replies, metrics, false), { sortedReplies: replies, outsideWotCount: 0 });
  }
});

test("complete trust filters and sorts replies until the reader chooses to see everyone", () => {
  const metrics = new Map(replies.map((r, i) => [r.pubkey, { hops: [null, 2, 0][i] }]));
  const inside = [replies[2], replies[1]];
  assert.deepEqual(rankReplies(replies, metrics, false), { sortedReplies: inside, outsideWotCount: 1 });
  assert.deepEqual(rankReplies(replies, metrics, true), { sortedReplies: [...inside, replies[0]], outsideWotCount: 1 });
});
