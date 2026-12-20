import { createHash } from 'node:crypto';
import type { APIRoute } from 'astro';
import {
  articleCategory,
  canonicalArticleUrl,
  extractHeadings,
  markdownBody,
  markdownSlug,
  publicDocs,
} from '../lib/public-docs';

export const GET: APIRoute = async ({ site }) => {
  const siteUrl = site ? String(site).replace(/\/$/, '') : 'https://help.nowstore.app';
  const articles = (await publicDocs()).map((entry) => {
    const slug = markdownSlug(entry);
    const body = markdownBody(entry);
    return {
      slug,
      title: entry.data.title,
      description: entry.data.description ?? '',
      category: articleCategory(slug),
      url: canonicalArticleUrl(slug, siteUrl),
      headings: extractHeadings(body),
      body,
    };
  });
  const contentHash = createHash('sha256')
    .update(JSON.stringify(articles.map(({ slug, body }) => ({ slug, body }))))
    .digest('hex');
  const payload = {
    schemaVersion: 1,
    generatedAt: new Date().toISOString(),
    contentHash,
    site: siteUrl,
    categories: [...new Set(articles.map((article) => article.category))].sort(),
    articles,
  };
  return new Response(JSON.stringify(payload), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
