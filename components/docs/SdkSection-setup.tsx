import {getTranslations} from 'next-intl/server';
import {Link} from '@/i18n/routing';
import {SdkExample} from './SdkExample';

export default async function Content() {
  const t = await getTranslations('docs.sdk');
  return <section id="setup" className="scroll-mt-24">
    <p>{t('setupDescription')}</p>
    <SdkExample id="react" />
    <p>{t('reactResult')}</p>
    <p><Link href="/docs/sdk/core/data">{t('dataTitle')}</Link></p>
  </section>;
}
