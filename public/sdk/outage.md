# Handle an unavailable trust graph

Simulate a failed local lookup. An unavailable result means the search failed. Keep the author visible until the application can make an informed decision.

```sh
npm install nostr-wot-sdk@4.0.2
```

Save as `outage.mts`.

```ts
import { createClient } from 'nostr-wot-sdk';
import { demoGraph } from 'nostr-wot-sdk/testing';

const { source, alice, bob } = demoGraph();
const client = createClient({
  trust: {
    root: alice,
    local: { ...source.local, getDetails() { throw new Error('Offline'); } },
  },
});
try {
  const result = await client.trust.distance({ from: alice, to: bob });
  if (result.status === 'unavailable') {
    console.log(result.error.code);
  }
} finally {
  client.close();
}
```

Run `node outage.mts` in the same directory.

Expected result

```text
LOCAL_UNAVAILABLE
```

## Runtime and permissions

- Node.js 24 in an ES module
- No network requests, credentials or user permissions are needed after installation.
- Reads local fixtures or creates an in-memory value. Writes only to the console.
- Close the client in a finally block.
- Handle these conditions in a real integration. LOCAL_UNAVAILABLE, ORACLE_UNAVAILABLE, ORACLE_TIMEOUT.

[Source file](https://github.com/nostr-wot/nostr-wot-sdk/blob/main/examples/recipes/outage.mts) · [Task index](https://nostrwot.com/sdk/llms.txt)
