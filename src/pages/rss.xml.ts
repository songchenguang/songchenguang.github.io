import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../config/site';

export async function GET(context: APIContext) {
  const [notes, works] = await Promise.all([
    getCollection('notes'),
    getCollection('works'),
  ]);

  const items = [
    ...notes
      .filter((n) => !n.data.draft)
      .map((note) => ({
        title: note.data.title,
        description: note.data.description,
        pubDate: note.data.date,
        link: `/notes/${note.id}/`,
      })),
    ...works.map((work) => ({
      title: `[${work.data.category}] ${work.data.title}`,
      description: work.data.description,
      pubDate: work.data.date,
      link: `/works/${work.id}/`,
    })),
  ].sort((a, b) => b.pubDate.getTime() - a.pubDate.getTime());

  return rss({
    title: SITE.title,
    description: SITE.description,
    site: context.site ?? SITE.url,
    items,
    customData: '<language>zh-cn</language>',
  });
}
