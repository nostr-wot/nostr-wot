import { ViewTransition } from 'react';
import Image from 'next/image';
import { newsArtwork } from '@/lib/news-artwork';

const covers = {
  compact: { shape: 'aspect-[4/3] w-20 shrink-0 rounded-lg xl:w-24', sizes: '(min-width: 1280px) 96px, 80px' },
  lead: { shape: 'mb-5 aspect-[1200/630] rounded-xl', sizes: '(min-width: 1280px) 32vw, (min-width: 768px) 45vw, 100vw' },
  article: { shape: 'aspect-[1200/630] rounded-2xl lg:order-last', sizes: '(min-width: 1024px) 32rem, 100vw' },
};

/** Only the opened story shares an image between the index and the article. */
export function StoryCover({ slug, src, variant }: { slug: string; src: string; variant: keyof typeof covers }) {
  const { shape, sizes } = covers[variant];
  return (
    <ViewTransition name={`story-${slug}`} default="none" share="story">
      <div className={`story-cover relative overflow-hidden ${shape}`}>
        <Image src={newsArtwork(src)} alt="" fill priority={variant !== 'compact'} sizes={sizes} className="object-cover" />
      </div>
    </ViewTransition>
  );
}
