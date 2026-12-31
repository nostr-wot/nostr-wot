'use client';

import { newsPath } from '@/lib/news-path.mjs';

import { useState } from 'react';
import { SearchIcon } from '@/components/icons';
import { ArticleDate } from '@/components/layout/ArticleCard';
import { matchesArticle } from '@/lib/blog-filters';
import { Link, useRouter } from '@/i18n/routing';
import { useTranslations } from 'next-intl';

interface SearchableNewsPost {
  slug: string;
  publishedAt: string;
  title: string;
  excerpt: string;
  tags: string[];
}

interface NewsSidebarProps {
  tags: string[];
  relatedPosts?: {
    slug: string;
    publishedAt: string;
    title: string;
  }[];
  currentTag?: string;
  allPosts?: SearchableNewsPost[]; // For autocomplete search
}

export function NewsSidebar({
  tags,
  relatedPosts,
  currentTag,
  allPosts = []
}: NewsSidebarProps) {
  const t = useTranslations('news.sidebar');
  const tRelated = useTranslations('news');
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const query = searchQuery.trim();
  const suggestions = query.length >= 2
    ? allPosts.filter(post => matchesArticle(post, query)).slice(0, 5)
    : [];

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!showSuggestions || suggestions.length === 0) return;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedIndex(prev => (prev < suggestions.length - 1 ? prev + 1 : prev));
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedIndex(prev => (prev > 0 ? prev - 1 : -1));
        break;
      case 'Escape':
        setShowSuggestions(false);
        setSelectedIndex(-1);
        break;
    }
  };

  const handleSuggestionClick = (post: SearchableNewsPost) => {
    router.push(newsPath(post));
    setShowSuggestions(false);
    setSearchQuery('');
  };

  return (
    <div className="space-y-6">
      {/* Search */}
      <div className="bg-white dark:bg-gray-800/50 rounded-xl border border-gray-200 dark:border-gray-700/50 p-5">
        <label htmlFor="news-sidebar-search" className="mb-4 block text-sm font-semibold uppercase tracking-wider text-gray-900 dark:text-white">
          {t('search')}
        </label>
        <form
          className="relative"
          role="search"
          onBlur={event => {
            if (!event.currentTarget.contains(event.relatedTarget as Node)) setShowSuggestions(false);
          }}
          onSubmit={event => {
            event.preventDefault();
            if (showSuggestions && suggestions[selectedIndex]) {
              handleSuggestionClick(suggestions[selectedIndex]);
            } else if (query) {
              router.push(`/news?q=${encodeURIComponent(query)}`);
              setShowSuggestions(false);
            }
          }}
        >
          <input
            id="news-sidebar-search"
            type="search"
            placeholder={t('searchPlaceholder')}
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setShowSuggestions(true);
              setSelectedIndex(-1);
            }}
            onFocus={() => suggestions.length > 0 && setShowSuggestions(true)}
            onKeyDown={handleKeyDown}
            className="w-full pl-10 pr-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors"
          />
          <div aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            <SearchIcon className="w-4 h-4" />
          </div>

          {/* Autocomplete Suggestions */}
          {showSuggestions && suggestions.length > 0 && (
            <div className="absolute z-50 w-full mt-2 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 shadow-lg overflow-hidden">
              {suggestions.map((post, index) => (
                <button
                  type="button"
                  key={post.slug}
                  onClick={() => handleSuggestionClick(post)}
                  className={`w-full px-4 py-3 text-left transition-colors ${
                    index === selectedIndex
                      ? 'bg-primary/10 text-primary'
                      : 'hover:bg-gray-50 dark:hover:bg-gray-700/50'
                  }`}
                >
                  <p className="text-sm font-medium text-gray-900 dark:text-white line-clamp-1">
                    {post.title}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-1 mt-0.5">
                    {post.excerpt}
                  </p>
                </button>
              ))}
              {searchQuery.trim().length >= 2 && (
                <Link
                  href={`/news?q=${encodeURIComponent(searchQuery.trim())}`}
                  onClick={() => setShowSuggestions(false)}
                  className="block w-full px-4 py-2.5 text-center text-sm text-primary hover:bg-primary/5 border-t border-gray-200 dark:border-gray-700 transition-colors"
                >
                  {t('viewAllResults')}
                </Link>
              )}
            </div>
          )}
        </form>
      </div>

      {/* Tags */}
      {tags.length > 0 && (
        <div className="bg-white dark:bg-gray-800/50 rounded-xl border border-gray-200 dark:border-gray-700/50 p-5">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-4">
            {t('tags')}
          </h3>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <Link
                key={tag}
                href={`/news?tag=${encodeURIComponent(tag)}`}
                className={`px-3 py-1.5 text-sm rounded-full transition-colors ${
                  currentTag === tag
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-primary/10 hover:text-primary'
                }`}
              >
                {tag}
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Related News - only on post pages */}
      {relatedPosts && relatedPosts.length > 0 && (
        <div className="bg-white dark:bg-gray-800/50 rounded-xl border border-gray-200 dark:border-gray-700/50 p-5">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-4">
            {tRelated('relatedNews')}
          </h3>
          <div className="space-y-4">
            {relatedPosts.map((post) => (
              <Link
                key={post.slug}
                href={newsPath(post)}
                className="block group"
              >
                <h4 className="text-sm font-medium text-gray-900 dark:text-white group-hover:text-primary transition-colors line-clamp-2">
                  {post.title}
                </h4>
                <span className="mt-1 block text-xs text-gray-500 dark:text-gray-400">
                  <ArticleDate date={post.publishedAt} month="short" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
