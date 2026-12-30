import {getTranslations} from 'next-intl/server';
import {CodeBlock, TerminalBlock} from '@/components/ui';
import catalog from '@/data/docs/sdk-v4.json';

// The same executable examples are published in the SDK's task catalog.
export async function SdkExample({id}: {id: 'quickstart' | 'profile' | 'react'}) {
  const task = catalog.tasks.find(item => item.id === id);
  if (!task) throw new Error(`Missing SDK example: ${id}`);
  const t = await getTranslations('docs.sdk');
  return <>
    {id !== 'react' && <p>{t.rich('run', {
      filename: task.filename, run: task.run, code: text => <code>{text}</code>,
    })}</p>}
    <TerminalBlock commands={[task.install]} />
    <CodeBlock language={id === 'react' ? 'tsx' : 'typescript'} code={task.code} />
  </>;
}
