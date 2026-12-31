# Check several authors in input order

Check Bob, Carol and Bob again at one hop. An unreached author may still have a path beyond the selected depth. Repeated inputs keep their positions.

```sh
npm install nostr-wot-sdk@4.0.2
```

Save as `batch.mts`.

```ts
import { createClient } from 'nostr-wot-sdk';
import { demoGraph } from 'nostr-wot-sdk/testing';

const { source, alice, bob, carol } = demoGraph();
const client = createClient({ trust: source });
try {
  const rows = await client.trust.batch({
    from: alice, targets: [bob, carol, bob], maxHops: 1,
  });
  console.log(rows.map(row => row.status).join(', '));
} finally {
  client.close();
}
```

Run `node batch.mts` in the same directory.

Expected result

```text
found, unreached, found
```

## Runtime and permissions

- Node.js 24 in an ES module
- No network requests, credentials or user permissions are needed after installation.
- Reads local fixtures or creates an in-memory value. Writes only to the console.
- Close the client in a finally block.
- Handle these conditions in a real integration. INVALID_TARGETS, INVALID_PUBLIC_KEY, INVALID_MAX_HOPS.

[Source file](https://github.com/nostr-wot/nostr-wot-sdk/blob/main/examples/recipes/batch.mts) · [Task index](https://nostrwot.com/sdk/llms.txt)
