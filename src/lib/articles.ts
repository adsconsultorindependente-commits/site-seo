import { getCollection, type CollectionEntry } from 'astro:content';
import type { CategorySlug, FormatSlug, MediaType } from '../config/site';

export type ArticleEntry = CollectionEntry<'artigos'>;

export async function getAllArticles(): Promise<ArticleEntry[]> {
  const entries = await getCollection('artigos');
  return entries.sort(
    (a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime(),
  );
}

export function filterByCategory(articles: ArticleEntry[], category: CategorySlug): ArticleEntry[] {
  return articles.filter((item) => item.data.category === category);
}

export function filterByMedia(articles: ArticleEntry[], mediaType: MediaType): ArticleEntry[] {
  return articles.filter((item) => item.data.mediaType === mediaType);
}

export function filterByFormat(articles: ArticleEntry[], format: FormatSlug): ArticleEntry[] {
  return articles.filter((item) => item.data.format === format);
}

export function getRelatedArticles(
  current: ArticleEntry,
  allArticles: ArticleEntry[],
  limit = 3,
): ArticleEntry[] {
  const explicit = current.data.relatedSlugs
    .map((slug) => allArticles.find((item) => item.id === slug))
    .filter((item): item is ArticleEntry => Boolean(item && item.id !== current.id));

  if (explicit.length >= limit) {
    return explicit.slice(0, limit);
  }

  const sameCategory = allArticles.filter(
    (item) =>
      item.id !== current.id &&
      !explicit.some((e) => e.id === item.id) &&
      (item.data.category === current.data.category || item.data.format === current.data.format),
  );

  return [...explicit, ...sameCategory].slice(0, limit);
}

export function formatDatePtBr(date: Date): string {
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }).format(date);
}
