import { notFound } from "next/navigation";
import dayjs from "dayjs";
import { getAllSlugs, getPostBySlug, renderMarkdown } from "@/lib/posts";

export const dynamic = "error";
export const revalidate = false;

export async function generateStaticParams() {
  const slugs = getAllSlugs();
  return slugs.map(slug => ({ slug }));
}

export default async function PostPage({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug);
  if (!post) return notFound();
  const html = await renderMarkdown(post.content);
  return (
    <article className="prose dark:prose-invert max-w-none">
      <a href="/" className="no-underline">&larr; Back</a>
      <h1 className="mb-0">{post.title}</h1>
      <p className="text-muted text-sm">{dayjs(post.date).format("MMM D, YYYY")}</p>
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </article>
  );
}
