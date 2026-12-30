'use client';

import { motionAllowed, playGroup } from '@/components/ui/motion';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { ArticleRow } from '@/components/layout/ArticleCard';
import { GlobeIcon, KeyIcon, LightningIcon, LockOutlineIcon, SearchIcon, SettingsIcon, LinkIcon } from '@/components/icons';
import { Input, focusRing } from '@/components/ui';
import {
  filterGuides, guideFilters, guideLevels, guideSection, guideSections,
  type GuideFilters, type GuideSection, type GuideSummary,
} from '@/lib/guide-sections';

const topicIcons = {
  basics: GlobeIcon,
  accounts: KeyIcon,
  signing: LockOutlineIcon,
  wallet: LightningIcon,
  trust: LinkIcon,
  advanced: SettingsIcon,
};

const field = 'min-w-0 rounded-lg border border-gray-300 bg-white px-3 py-3 text-sm font-medium focus:ring-2 focus:ring-primary dark:border-gray-700 dark:bg-gray-900';

function locationFilters() {
  const params = new URLSearchParams(window.location.search);
  return guideFilters({
    q: params.get('q') ?? undefined,
    tag: params.getAll('tag'),
    level: params.get('level') ?? undefined,
    topic: params.get('topic') ?? undefined,
  });
}

// Measure within each column. The sticky sidebar can move independently when
// the result list shrinks, especially on a short screen.
function positions(marker: HTMLElement, results: HTMLElement) {
  const group = marker.closest('[role="group"]')!.getBoundingClientRect();
  const rect = marker.getBoundingClientRect();
  const top = results.getBoundingClientRect().top;
  const rows = new Map<HTMLElement, number>();
  results.querySelectorAll<HTMLElement>('[data-guide-row]').forEach(row => {
    rows.set(row, row.getBoundingClientRect().top - top);
  });
  return { x: rect.left - group.left, y: rect.top - group.top, width: rect.width, height: rect.height, rows };
}

function regroup(from: ReturnType<typeof positions>, marker: HTMLElement, results: HTMLElement) {
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!marker.animate || !motionAllowed()) return;

  const to = positions(marker, results);
  const easing = 'cubic-bezier(.2,.8,.2,1)';
  const animations: Animation[] = [];
  const moved = from.x !== to.x || from.y !== to.y || from.width !== to.width || from.height !== to.height;
  if (moved && to.width && to.height) {
    const translation = `translate(${from.x - to.x}px, ${from.y - to.y}px)`;
    const scale = `scale(${from.width / to.width}, ${from.height / to.height})`;
    animations.push(marker.animate([{ transform: `${translation} ${scale}` }, { transform: 'none' }], { duration: 320, easing }));
  }

  let delay = 0;
  for (const [row, top] of to.rows) {
    const origin = from.rows.get(row);
    if (origin === top || top > window.innerHeight) continue;
    // Keep the direction of surviving rows, without flying through other topics.
    const offset = origin === undefined ? 18 : Math.max(-18, Math.min(30, origin - top));
    animations.push(row.animate([
      { opacity: .16, transform: `translateY(${offset}px)` },
      { opacity: 1, transform: 'none' },
    ], { duration: 340, delay, easing, fill: 'backwards' }));
    delay = Math.min(delay + 18, 108);
  }
  return playGroup(animations, results);
}

export function GuideDirectory({ guides, tags, initial }: { guides: GuideSummary[]; tags: string[]; initial: GuideFilters }) {
  const t = useTranslations('guides');
  const [filters, setFilters] = useState(initial);
  const directory = useRef<HTMLDivElement>(null);
  const { topic, query, selectedTags, level } = filters;
  const results = useRef<HTMLDivElement>(null);
  const marker = useRef<HTMLSpanElement>(null);
  const previous = useRef<ReturnType<typeof positions> | null>(null);
  const hasFilters = Boolean(topic || query.trim() || level || selectedTags.length);
  const matches = filterGuides(guides, { ...filters, topic: undefined });
  const groups = guideSections.map(section => ({
    section, articles: matches.filter(guide => guideSection(guide.translationKey) === section),
  }));
  const visible = groups.filter(group => group.articles.length && (!topic || group.section === topic));
  const count = visible.reduce((total, group) => total + group.articles.length, 0);

  useEffect(() => {
    const restore = () => setFilters(locationFilters());
    window.addEventListener('popstate', restore);
    return () => window.removeEventListener('popstate', restore);
  }, []);

  useLayoutEffect(() => {
    const from = previous.current;
    previous.current = null;
    if (from && marker.current && results.current) return regroup(from, marker.current, results.current);
  }, [filters]);

  function update(changes: Partial<GuideFilters>, replace = false) {
    const next = { ...filters, ...changes };
    const url = new URL(window.location.href);
    for (const param of ['q', 'tag', 'level', 'topic']) url.searchParams.delete(param);
    if (next.query.trim()) url.searchParams.set('q', next.query.trim());
    if (next.topic) url.searchParams.set('topic', next.topic);
    if (next.level) url.searchParams.set('level', next.level);
    for (const tag of next.selectedTags) url.searchParams.append('tag', tag);
    if (url.hash === '#guide-topics') url.hash = '';
    const changed = url.href !== window.location.href;
    // Only deliberate filter changes animate. Typing and history stay immediate.
    if (changed && !replace && marker.current && results.current) previous.current = positions(marker.current, results.current);
    setFilters(next);
    if (changed) {
      if (replace) window.history.replaceState(null, '', url);
      else window.history.pushState(null, '', url);
    }
    if (replace) return;
    if ('topic' in changes && changes.topic && window.matchMedia('(max-width: 47.999rem)').matches) {
      // The result list starts below the topic buttons on small screens.
      requestAnimationFrame(() => {
        results.current?.focus({ preventScroll: true });
        results.current?.scrollIntoView({ block: 'start' });
      });
      return;
    }
    // A topic may be chosen from a sticky sidebar several screens down.
    const top = directory.current?.getBoundingClientRect().top;
    if (top !== undefined && top < 64) directory.current?.scrollIntoView({ block: 'start' });
  }

  function option(section: GuideSection | undefined, total: number) {
    const Icon = section && topicIcons[section];
    return (
      <button
        key={section ?? "all"}
        type="button"
        aria-pressed={topic === section}
        aria-controls="guide-results"
        onClick={() => update({ topic: section })}
        className={`relative flex min-w-0 items-center gap-2 rounded-lg px-2.5 py-3 text-left max-md:border md:px-3 text-sm font-medium transition-colors ${focusRing} ${!section ? 'col-span-full' : ''}
          ${topic === section
            ? 'border-transparent text-indigo-900 dark:text-indigo-100'
            : 'border-gray-200 text-gray-700 max-md:bg-white/75 dark:border-gray-700 dark:max-md:bg-gray-900/80 hover:bg-indigo-50 hover:text-indigo-800 dark:text-gray-200 dark:hover:bg-gray-800 dark:hover:text-indigo-200'}`}
      >
        {topic === section && <span ref={marker} aria-hidden="true" className="pointer-events-none absolute -inset-px z-1 origin-top-left rounded-lg border-indigo-200 bg-indigo-100 max-md:border md:inset-0 dark:border-indigo-700 dark:bg-indigo-500/25" />}
        {Icon && <span aria-hidden="true" className="z-10 hidden shrink-0 sm:inline"><Icon className="size-5" /></span>}
        <span className="z-10 flex-1 hyphens-auto wrap-anywhere">{section ? t(`directory.${section}`) : t('allGuides')}</span>
        <span className="z-10 text-xs tabular-nums">{total}</span>
      </button>
    );
  }

  return (
    <div id="guide-topics" ref={directory} className="mb-12 scroll-mt-20">
      <form role="search" className="grid grid-cols-2 items-stretch gap-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,12rem)_minmax(0,12rem)] sm:gap-3"
        onSubmit={event => {
          event.preventDefault();
          results.current?.focus({ preventScroll: true });
          results.current?.scrollIntoView({ block: 'start' });
        }}>
        <div className="relative col-span-2 min-w-0 sm:col-span-1">
          <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-3 flex items-center"><SearchIcon className="size-7 [&_*]:animate-none!" /></span>
          <Input type="search" name="q" aria-label={t('sidebar.search')} aria-controls="guide-results"
            value={query} onChange={event => update({ query: event.target.value }, true)}
            placeholder={t('sidebar.searchPlaceholder')} className="border-gray-300! pl-12 dark:border-gray-700!" />
        </div>
        <select name="level" aria-label={t('difficulty.label')} value={level ?? ''} className={field}
          onChange={event => update({ level: guideLevels.find(item => item === event.target.value) })}>
          <option value="">{t('directory.levels')}</option>
          {guideLevels.map(value => <option key={value} value={value}>{t(`difficulty.${value}`)}</option>)}
        </select>
        <select aria-label={t('sidebar.allTags')} className={field} value=""
          onChange={event => update({ selectedTags: event.target.value === '__clear' ? [] : [...selectedTags, event.target.value] })}>
          <option value="" disabled={selectedTags.length > 0}>
            {selectedTags.length ? `${t('sidebar.tags')} (${selectedTags.length})` : t('sidebar.allTags')}
          </option>
          {selectedTags.length > 0 && <option value="__clear">{t('sidebar.allTags')}</option>}
          {tags.filter(tag => !selectedTags.includes(tag)).map(tag => <option key={tag} value={tag}>{tag}</option>)}
        </select>
        {topic && <input type="hidden" name="topic" value={topic} />}
        {selectedTags.map(tag => <input key={tag} type="hidden" name="tag" value={tag} />)}
      </form>
      <div className="mt-3 grid gap-6 md:mt-8 md:grid-cols-[16rem_minmax(0,1fr)] md:gap-10 lg:gap-16">
        <div role="group" aria-label={t('sidebar.tags')} className="relative z-0 grid grid-cols-2 gap-2 self-start sm:grid-cols-3 md:sticky md:gap-1 md:top-24 md:max-h-[calc(100dvh-7rem)] md:grid-cols-1 md:overflow-y-auto md:p-1">
          {option(undefined, matches.length)}
          {groups.map(({ section, articles }) => option(section, articles.length))}
        </div>
        <div id="guide-results" ref={results} tabIndex={-1} className="min-w-0 scroll-mt-24 outline-none">
          <div className={hasFilters ? 'mb-5 flex flex-wrap items-center gap-3 text-sm' : 'sr-only'}>
            <span role="status" className="text-gray-600 dark:text-gray-300">{t('searchResults', { count })}</span>
            {selectedTags.map(tag => (
              <button key={tag} type="button" aria-pressed="true"
                onClick={() => update({ selectedTags: selectedTags.filter(value => value !== tag) })}
                className={`rounded-lg bg-indigo-100 px-3 py-1.5 text-indigo-900 dark:bg-indigo-900 dark:text-indigo-100 ${focusRing}`}>{tag} ×</button>
            ))}
            {hasFilters && <button type="button" onClick={() => update(guideFilters({}))}
              className={`ml-auto rounded py-1 font-semibold text-primary-dark hover:underline dark:text-indigo-300 ${focusRing}`}>{t('clearFilters')}</button>}
          </div>
          {visible.map(({ section, articles }) => (
            <section key={section} className="mb-10 last:mb-0">
              <div data-guide-row className="mb-3 flex items-center justify-between gap-3">
                <h2 className="text-2xl font-bold tracking-tight wrap-anywhere">{t(`directory.${section}`)}</h2>
                <a href="#guide-topics" className={`shrink-0 rounded py-2 text-sm font-medium text-primary-dark md:hidden dark:text-indigo-300 ${focusRing}`}>
                  ↑ {t('sidebar.tags')}
                </a>
              </div>
              <ul data-stagger className="divide-y divide-gray-200 border-y border-gray-200 dark:divide-gray-800 dark:border-gray-800">
                {articles.map(guide => (
                  <li key={guide.slug} data-guide-row>
                    <ArticleRow href={`/guides/${guide.slug}`} title={guide.title} readingTime={guide.readingTime}
                      label={guide.difficulty && guide.difficulty !== 'beginner' ? t(`difficulty.${guide.difficulty}`) : undefined} />
                  </li>
                ))}
              </ul>
            </section>
          ))}
          {!count && (
            <div data-guide-row className="py-5">
              <h2 className="mb-2 text-2xl font-bold tracking-tight">{t(hasFilters ? 'noResults.title' : 'emptyState.title')}</h2>
              <p className="text-gray-600 dark:text-gray-300">{t(hasFilters ? 'noResults.description' : 'emptyState.description')}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
