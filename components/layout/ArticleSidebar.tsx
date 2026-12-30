"use client";

import {blogFilterUrl, matchesArticle, visibleBlogTopics} from '@/lib/blog-filters';
import {useEffect, useRef, useState} from 'react';
import {useLocale, useTranslations} from 'next-intl';
import {Link, useRouter} from '@/i18n/routing';
import {type Locale, localeNames, locales} from '@/i18n/config';
import SearchableSelect from '@/components/ui/SearchableSelect';

export function ArticleSidebar({section, tags, currentTags = [], currentQuery = '', currentLocale, translations, allPosts=[], variant = "sidebar"}: {
  section: 'blog' | 'guides';
  variant?: 'sidebar' | 'toolbar';
  tags: string[];
  currentTags?: string[];
  currentQuery?: string;
  currentLocale?: Locale;
  translations?: Partial<Record<Locale,string>>;
  allPosts?: {slug:string;title:string;excerpt:string;tags:string[]}[];
}) {
  const locale = useLocale();
  const t = useTranslations(`${section}.sidebar`);
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState(currentQuery);
  const [topicQuery, setTopicQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const availableLocales = translations ? Object.keys(translations) as Locale[] : [...locales];
  const filter = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    if (variant !== 'toolbar') return;
    const dismiss = (event: Event) => {
      const menu = filter.current;
      if (menu?.open && !menu.contains(event.target as Node)) menu.open = false;
    };
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('focusin', dismiss);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('focusin', dismiss);
    };
  }, [variant]);

  const visibleTags = visibleBlogTopics(tags, currentTags, topicQuery);
  const showLanguageSwitcher = availableLocales.length > 1;

  const topics = (
      <fieldset>
        <legend className="mb-2 text-sm font-semibold">{t('tags')}</legend>
        <label htmlFor={`${section}-topic-search`} className="sr-only">{t('searchTopics')}</label>
        <input id={`${section}-topic-search`} type="search" value={topicQuery} onChange={event => setTopicQuery(event.target.value)} placeholder={t('searchTopics')}
          className="mb-3 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:ring-2 focus:ring-primary dark:border-gray-600 dark:bg-gray-900 dark:text-white" />
        <div className="flex max-h-64 flex-wrap gap-2 overflow-y-auto p-1">
          {visibleTags.map(tag => {
            const selected = currentTags.includes(tag);
            return <button key={tag} type="button" aria-pressed={selected}
              onClick={() => router.push(blogFilterUrl(selected ? currentTags.filter(value => value !== tag) : [...currentTags, tag], searchQuery, section))}
              className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${selected ? 'border-primary bg-primary text-white' : 'border-gray-200 bg-gray-100 text-gray-700 hover:border-primary dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300'}`}>
              {tag}{selected && <span aria-hidden="true" className="ml-1">×</span>}
            </button>;
          })}
          {!visibleTags.length && <p className="text-sm text-gray-500">{t('noOptions')}</p>}
        </div>
      </fieldset>
  );
  const search = (
      <form onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget as Node)) setSearchOpen(false); }} onKeyDown={event => { if (event.key === 'Escape') setSearchOpen(false); }} className="relative" onSubmit={event => {
        event.preventDefault(); router.push(blogFilterUrl(currentTags, searchQuery, section));
      }}>
        <label htmlFor={`${section}-sidebar-search`} className={variant === "toolbar" ? "sr-only" : "mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400"}>{t('search')}</label>
        <input id={`${section}-sidebar-search`} type="search" value={searchQuery}
          onFocus={() => setSearchOpen(true)} onChange={event => { setSearchQuery(event.target.value); setSearchOpen(true); }} placeholder={t('searchPlaceholder')}
          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary dark:border-gray-600 dark:bg-gray-900 dark:text-white" />
        {searchOpen && searchQuery.trim().length >= 2 && <div className="absolute z-50 mt-2 w-full rounded-lg border border-gray-200 bg-white p-1 shadow-lg dark:border-gray-700 dark:bg-gray-900">
          {allPosts.filter(post => matchesArticle(post, searchQuery, currentTags)).slice(0, 5).map(post => (
            <Link key={post.slug} href={`/${section}/${post.slug}`} className="block rounded px-3 py-2 text-sm text-gray-900 hover:bg-primary/10 focus:bg-primary/10 dark:text-white">{post.title}</Link>
          ))}
          <button type="submit" className="w-full px-3 py-2 text-left text-sm text-primary">{t('viewAllResults')}</button>
        </div>}
      </form>
  );

  if (variant === 'toolbar') {
    return (
      <div className="relative mt-5 flex max-w-lg items-center gap-3">
        <div className="min-w-0 flex-1">{search}</div>
        <details ref={filter} onKeyDown={event => {
          if (event.key === 'Escape') {
            event.currentTarget.open = false;
            event.currentTarget.querySelector('summary')?.focus();
          }
        }}>
          <summary className="cursor-pointer rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-semibold hover:border-primary dark:border-gray-600 dark:bg-gray-900">
            {t('tags')}{currentTags.length ? ` (${currentTags.length})` : ''}
          </summary>
          <div className="absolute inset-x-0 top-full z-20 mt-2 rounded-xl border border-gray-200 bg-white p-4 shadow-lg dark:border-gray-700 dark:bg-gray-900">
            {topics}
          </div>
        </details>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {showLanguageSwitcher && <SearchableSelect
        label={t('language')} value={currentLocale || locale}
        options={availableLocales.map(loc => ({ value: loc, label: localeNames[loc] }))}
        emptyText={t('noOptions')}
        onSelect={value => router.push(translations?.[value as Locale] ? `/${section}/${translations[value as Locale]}` : `/${section}`, { locale: value as Locale })}
      />}
      {topics}
      {search}
    </div>
  );
}
