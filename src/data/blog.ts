import { getCollection, type CollectionEntry } from 'astro:content';

const markdownFiles = import.meta.glob('../content/blog/*.md');

export async function getBlogPosts(publishedOnly = false): Promise<CollectionEntry<'blog'>[]> {
  if (Object.keys(markdownFiles).length === 0) return [];
  const posts = await getCollection('blog');
  return publishedOnly ? posts.filter((post) => post.data.status === 'published') : posts;
}

export function getReadingTime(body = ''): number {
  const words = body.trim().match(/\S+/g)?.length ?? 0;
  return Math.max(1, Math.ceil(words / 220));
}
