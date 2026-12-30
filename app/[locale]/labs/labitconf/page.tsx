import { withMetadataPolicy } from '@/lib/metadata-policy';
import { generateAlternates, generateOpenGraph, generateTwitter } from '@/lib/metadata';
import type { Locale } from '@/i18n/config';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import LabWorkshop from '@/components/labs/LabWorkshop';

type Props = { params: Promise<{ locale: string }> };

export const generateMetadata = withMetadataPolicy(async ({ params }: Props) => {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'labs.workshopMeta' });
  const path = '/labs/labitconf';
  const meta = { title: t('title'), description: t('description') };
  return {
    ...meta,
    alternates: generateAlternates(path, locale as Locale),
    openGraph: generateOpenGraph({ ...meta, path, locale: locale as Locale }),
    twitter: generateTwitter(meta),
  };
});

export default async function Page({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <LabWorkshop />;
}
