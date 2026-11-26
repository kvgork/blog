import { getCollection, type CollectionEntry } from 'astro:content';

export type Page = CollectionEntry<'pages'>;

/** Standalone pages; drafts only show in `npm run dev`. */
export async function getPages(): Promise<Page[]> {
  return getCollection('pages', ({ data }) => !(import.meta.env.PROD && data.draft));
}
