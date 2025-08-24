import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { remark } from 'remark';
import gfm from 'remark-gfm';
import remarkRehype from 'remark-rehype';
import rehypeHighlight from 'rehype-highlight';
import rehypeStringify from 'rehype-stringify';

export type PostMeta = {
  title: string;
  slug: string;
  date: string; // ISO
  excerpt?: string;
  published?: boolean;
  cover?: string;
  tags?: string[];
};

export type Post = PostMeta & { content: string };

const postsDir = path.join(process.cwd(), 'content', 'posts');

export function getAllSlugs(): string[] {
  if (!fs.existsSync(postsDir)) return [];
  return fs.readdirSync(postsDir)
    .filter(fn => fn.endsWith('.md'))
    .map(fn => fn.replace(/\.md$/, ''));
}

export function getPostBySlug(slug: string): Post | null {
  const full = path.join(postsDir, slug + '.md');
  if (!fs.existsSync(full)) return null;
  const raw = fs.readFileSync(full, 'utf-8');
  const { data, content } = matter(raw);
  const meta: PostMeta = {
    title: data.title || slug,
    slug,
    date: data.date || new Date().toISOString(),
    excerpt: data.excerpt || undefined,
    published: data.published !== false,
    cover: data.cover || undefined,
    tags: Array.isArray(data.tags) ? data.tags : undefined
  };
  return { ...meta, content };
}

export async function renderMarkdown(md: string): Promise<string> {
  const vfile = await remark()
    .use(gfm)
    .use(remarkRehype)
    .use(rehypeHighlight)
    .use(rehypeStringify)
    .process(md);
  return String(vfile);
}

export function getAllPosts(): Post[] {
  const slugs = getAllSlugs();
  const posts = slugs
    .map(s => getPostBySlug(s))
    .filter((p): p is Post => !!p && p.published !== false)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
  return posts;
}
