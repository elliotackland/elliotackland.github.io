import { getCollection } from 'astro:content';
import type { Lang } from './ui';

export const slugOf = (id: string) => id.split('/').pop()!;

export async function getWork(lang: Lang) {
  return (await getCollection('work', (e) => e.id.startsWith(`${lang}/`))).sort(
    (a, b) => a.data.order - b.data.order,
  );
}
