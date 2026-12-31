# Render trust distance with React

Mount a client once and use its trust source from a child component. Start with a React TypeScript app whose HTML contains a div with the id "root".

```sh
npm install nostr-wot-sdk@4.0.2 react react-dom @types/react @types/react-dom
```

Save as `react.tsx`.

```tsx
'use client';

import { createRoot } from 'react-dom/client';
import { createClient } from 'nostr-wot-sdk';
import { demoGraph } from 'nostr-wot-sdk/testing';
import { NostrProvider, useTrustDistance } from 'nostr-wot-sdk/react';

const { source, alice, carol } = demoGraph();

function Distance() {
  const state = useTrustDistance({ from: alice, to: carol, maxHops: 2 });
  if (state.status === 'error') return <p>{state.error.message}</p>;
  if (state.status === 'unavailable') return <p>Graph unavailable</p>;
  if (state.status !== 'ready') return <p>Loading…</p>;
  return <p>{state.data.status === 'found' ? `${state.data.hops} hops` : 'Out of range'}</p>;
}

const client = createClient({ trust: source });
const root = createRoot(document.getElementById('root')!);
root.render(<NostrProvider client={client}><Distance /></NostrProvider>);

window.addEventListener('pagehide', () => {
  root.unmount();
  client.close();
}, { once: true });
```

Use this file as the main.tsx entry of your React app.

Expected result

```text
2 hops
```

## Runtime and permissions

- React 18 or later with React DOM in a browser
- No network requests, credentials or user permissions are needed after installation.
- Renders a badge in the local DOM.
- The hook cancels its request on unmount. The application unmounts the root and closes the client on pagehide.
- Handle these conditions in a real integration. INVALID_PUBLIC_KEY, TRUST_NOT_CONFIGURED, LOCAL_UNAVAILABLE.

[Source file](https://github.com/nostr-wot/nostr-wot-sdk/blob/main/examples/recipes/react.tsx) · [Task index](https://nostrwot.com/sdk/llms.txt)
