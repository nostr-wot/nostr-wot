# Handle a declined signing request

An application can ask an external signer for approval. This mock signer always declines. A signer host manages keys, caller permissions and approval through the separate @nostr-wot/identity package.

```sh
npm install nostr-wot-sdk@4.0.0
```

Save as `signer.mts`.

```ts
import { createClient, type NostrSigner } from 'nostr-wot-sdk';

// An application can ask a signer for approval without handling its keys.
const signer: NostrSigner = {
  async getPublicKey() { return 'b'.repeat(64); },
  async signEvent() { throw new Error('Request declined'); },
};

const client = createClient({ signer });
try {
  const draft = client.notes.prepare('A draft for review');
  await client.events.sign(draft);
} catch (error) {
  if (!(error instanceof Error)) throw error;
  console.log(error.message);
} finally {
  client.close();
}
```

Run `node signer.mts` in the same directory.

Expected result

```text
Request declined
```

## Runtime and permissions

- Node.js 24 in an ES module
- No network requests, credentials or user permissions are needed after installation.
- Reads local fixtures or creates an in-memory value. Writes only to the console.
- Close the client in a finally block.
- Handle these conditions in a real integration. SIGNER_REQUIRED, SIGNATURE_MISMATCH, Signer rejection.

[Source file](https://github.com/nostr-wot/nostr-wot-sdk/blob/main/examples/recipes/signer.mts) · [Task index](https://nostrwot.com/sdk/llms.txt)
