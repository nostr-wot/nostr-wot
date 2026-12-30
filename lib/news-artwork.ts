/** Bypass previously cached headline SVGs without changing stable feed URLs. */
export function newsArtwork(src: string) {
  return src.startsWith('/images/news/') && src.endsWith('.svg') ? `${src}?v=illustrated` : src;
}
