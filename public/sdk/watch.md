# Subscribe to a profile and cancel

Handle one synthetic profile update, then release the subscription. For live data, select your own relays and call stop when the view closes.

```sh
npm install nostr-wot-sdk@4.0.1
```

Save as `watch.mts`.

```ts
import { createClient } from 'nostr-wot-sdk';
import { demoTransport } from 'nostr-wot-sdk/testing';

const client = createClient({
  relays: ['wss://demo.invalid'],
  transport: demoTransport(),
});
try {
  const bob = 'b'.repeat(64);
  const stop = client.profiles.watch(bob, profile => console.log(profile.name));
  // The demo delivers its first update in a microtask.
  await Promise.resolve();
  stop();
} finally {
  client.close();
}
```

Run `node watch.mts` in the same directory.

Expected result

```text
Bob
```

## Runtime and permissions

- Node.js 24 in an ES module
- No network requests, credentials or user permissions are needed after installation.
- Reads local fixtures or creates an in-memory value. Writes only to the console.
- Call the returned stop function to unsubscribe. Close the client when its owner is finished.
- Handle these conditions in a real integration. INVALID_PUBLIC_KEY, RELAYS_REQUIRED, CLIENT_CLOSED.

[Source file](https://github.com/nostr-wot/nostr-wot-sdk/blob/main/examples/recipes/watch.mts) · [Task index](https://nostrwot.com/sdk/llms.txt)
