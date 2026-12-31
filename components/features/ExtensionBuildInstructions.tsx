import { getTranslations } from 'next-intl/server';
import { TerminalBlock } from '@/components/ui';

export async function ExtensionBuildInstructions() {
  const t = await getTranslations('download.buildFromSource');

  return (
    <>
      <TerminalBlock
        className="mb-4 [overflow-wrap:anywhere]"
        commands={[
          `# ${t('clone')}`,
          'git clone https://github.com/nostr-wot/nostr-wot-extension.git',
          'cd nostr-wot-extension && npm ci && npm run build',
        ]}
      />
      <p className="mb-4 text-sm text-gray-600 dark:text-gray-300">{t('loadInstructions')}</p>
    </>
  );
}
