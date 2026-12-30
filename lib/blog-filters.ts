/** Repeated tag parameters keep topic names containing commas unambiguous. */
export function blogFilterUrl(tags: string[], query = '', section: 'blog' | 'guides' = 'blog'): string {
  const params = new URLSearchParams();
  if (query.trim()) params.set('q', query.trim());
  for (const tag of new Set(tags)) params.append('tag', tag);
  return `/${section}${params.size ? `?${params}` : ''}`;
}

export function visibleBlogTopics(tags: string[], selected: string[], query: string, limit = 6): string[] {
  const matches = tags.filter(tag => !selected.includes(tag) && tag.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()));
  return [...selected, ...(query.trim() ? matches : matches.slice(0, limit))];
}

export function matchesBlogTopics(tags: string[], selected: string[]): boolean {
  return !selected.length || selected.some(selectedTag => tags.some(tag => tag.toLowerCase() === selectedTag.toLowerCase()));
}

export type ArticleSearchParams = {
  q?: string | string[];
  tag?: string | string[];
};

export function articleFilters({ q, tag }: ArticleSearchParams) {
  // The search field is single-valued. Only topics support repeated parameters.
  const query = (Array.isArray(q) ? q[0] : q)?.trim() ?? '';
  const tags = Array.isArray(tag) ? tag : tag ? [tag] : [];
  const selectedTags = [...new Set(tags.map(value => value.trim()).filter(Boolean))];
  return { query, selectedTags, isFiltered: Boolean(query || selectedTags.length) };
}

interface SearchableArticle {
  title: string;
  excerpt: string;
  tags: string[];
}

export function matchesArticle(post: SearchableArticle, query: string, selectedTags: string[] = []) {
  const keyword = query.trim().toLowerCase();
  return matchesBlogTopics(post.tags, selectedTags) && (
    !keyword ||
    post.title.toLowerCase().includes(keyword) ||
    post.excerpt.toLowerCase().includes(keyword) ||
    post.tags.some(tag => tag.toLowerCase().includes(keyword))
  );
}
