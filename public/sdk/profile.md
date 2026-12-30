# Read a Nostr profile by npub

Look up a synthetic profile through an in-memory transport. For live data, remove the transport and supply your own relay URLs. Those relays will see the requested public key.

```sh
npm install nostr-wot-sdk@4.0.0
```

Save as `profile.mts`.

```ts
import { createClient } from 'nostr-wot-sdk';
import { demoTransport } from 'nostr-wot-sdk/testing';

const client = createClient({
  relays: ['wss://demo.invalid'],
  transport: demoTransport(),
});
try {
  const npub = 'npub1hwamhwamhwamhwamhwamhwamhwamhwamhwamhwamhwamhwamhwasxw04hu';
  const profile = await client.profiles.get(npub);
  console.log(profile?.name ?? 'Profile missing');
} finally {
  client.close();
}
```

Run `node profile.mts` in the same directory.

Expected result

```text
Bob
```

## Runtime and permissions

- Node.js 24 in an ES module
- No network requests, credentials or user permissions are needed after installation.
- Reads local fixtures or creates an in-memory value. Writes only to the console.
- Close the client in a finally block.
- Handle these conditions in a real integration. INVALID_PUBLIC_KEY, RELAYS_REQUIRED, RELAYS_UNAVAILABLE.

[Source file](https://github.com/nostr-wot/nostr-wot-sdk/blob/main/examples/recipes/profile.mts) · [Task index](https://nostrwot.com/sdk/llms.txt)
