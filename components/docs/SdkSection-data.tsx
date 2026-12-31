import {getTranslations} from 'next-intl/server';
import {Link} from '@/i18n/routing';
import {SdkExample} from './SdkExample';

export default async function Content() {
  const t = await getTranslations('docs.sdk');
  return <section id="data" className="scroll-mt-24">
    <p>{t('dataDescription')}</p>
    <SdkExample id="profile" />
    <p>{t.rich('profileResult', {code: text => <code>{text}</code>})}</p>
    <p><Link href="/docs/sdk/core/setup">{t('setupTitle')}</Link></p>
  </section>;
}
