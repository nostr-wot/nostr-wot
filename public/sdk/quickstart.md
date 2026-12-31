# Measure Nostr follow distance in TypeScript

Alice follows Bob, who follows Carol. Find the two-hop path on a local graph. Change maxHops to 1 to see an unreached result.

```sh
npm install nostr-wot-sdk@4.0.2
```

Save as `quickstart.mts`.

```ts
import { createClient } from 'nostr-wot-sdk';
import { demoGraph } from 'nostr-wot-sdk/testing';

const { source, alice, carol } = demoGraph();
const client = createClient({ trust: source });
try {
  const result = await client.trust.distance({ from: alice, to: carol, maxHops: 2 });
  console.log(result.status === 'found' ? `${result.hops} hops` : result.status);
} finally {
  client.close();
}
```

Run `node quickstart.mts` in the same directory.

Expected result

```text
2 hops
```

## Runtime and permissions

- Node.js 24 in an ES module
- No network requests, credentials or user permissions are needed after installation.
- Reads local fixtures or creates an in-memory value. Writes only to the console.
- Close the client in a finally block.
- Handle these conditions in a real integration. INVALID_PUBLIC_KEY, TRUST_ROOT_MISMATCH, INVALID_MAX_HOPS.

[Source file](https://github.com/nostr-wot/nostr-wot-sdk/blob/main/examples/recipes/quickstart.mts) · [Task index](https://nostrwot.com/sdk/llms.txt)
