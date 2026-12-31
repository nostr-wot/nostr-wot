# Prepare an unsigned Nostr note

Create a kind 1 draft for review. Signing and publishing are separate operations that each require an explicit decision.

```sh
npm install nostr-wot-sdk@4.0.2
```

Save as `prepare.mts`.

```ts
import { createClient } from 'nostr-wot-sdk';

const client = createClient();
try {
  const draft = client.notes.prepare('Hello from Nostr');
  console.log(draft.kind, draft.content);
} finally {
  client.close();
}
```

Run `node prepare.mts` in the same directory.

Expected result

```text
1 Hello from Nostr
```

## Runtime and permissions

- Node.js 24 in an ES module
- No network requests, credentials or user permissions are needed after installation.
- Reads local fixtures or creates an in-memory value. Writes only to the console.
- Close the client in a finally block.
- Handle these conditions in a real integration. CLIENT_CLOSED.

[Source file](https://github.com/nostr-wot/nostr-wot-sdk/blob/main/examples/recipes/prepare.mts) · [Task index](https://nostrwot.com/sdk/llms.txt)
