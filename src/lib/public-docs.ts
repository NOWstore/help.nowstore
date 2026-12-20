import { getCollection, type CollectionEntry } from 'astro:content';

export async function publicDocs() {
  const entries = await getCollection('docs', ({ id, data }) => id !== '404' && !data.draft);
  return entries.sort((a, b) => a.id.localeCompare(b.id));
}

export function markdownSlug(entry: CollectionEntry<'docs'>) {
  return entry.id === '' ? 'index' : entry.id;
}

export function articleCategory(slug: string) {
  return slug === 'index' ? 'overview' : slug.split('/')[0]!;
}

export function canonicalArticleUrl(slug: string, site: string) {
  const base = site.replace(/\/$/, '');
  return slug === 'index' ? `${base}/` : `${base}/${slug}/`;
}

export function extractHeadings(markdown: string) {
  const headings: string[] = [];
  for (const line of markdown.split('\n')) {
    const match = /^(#{2,3})\s+(.+?)\s*#*\s*$/.exec(line);
    if (!match) continue;
    const plain = match[2]!
      .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
      .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
      .replace(/(\*\*|__)(.*?)\1/g, '$2')
      .replace(/(\*|_)(.*?)\1/g, '$2')
      .replace(/~~(.*?)~~/g, '$1')
      .replace(/`([^`]*)`/g, '$1')
      .trim();
    if (plain) headings.push(plain);
  }
  return headings;
}

export function markdownBody(entry: CollectionEntry<'docs'>) {
  // Source-only image paths are not valid URLs in the published Markdown.
  const body = (entry.body ?? '').replace(
    /^!\[([^\]\r\n]+)\]\((?:\.\.\/)+assets\/screenshots\/[^)\r\n]+\)$/gm,
    '圖示：$1',
  ).trim();
  return `# ${entry.data.title}\n\n${body}\n`;
}
