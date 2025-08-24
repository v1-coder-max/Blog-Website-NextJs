import Link from "next/link";
import dayjs from "dayjs";

export default function PostCard({ post }: { post: any }) {
  return (
    <article className="card hover:shadow-md transition-shadow">
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl font-semibold">
          <Link href={`/posts/${post.slug}`}>{post.title}</Link>
        </h2>
        <div className="text-muted text-xs">{dayjs(post.date).format("MMM D, YYYY")}</div>
        {post.excerpt && <p className="mt-1 text-slate-700 dark:text-slate-300">{post.excerpt}</p>}
        <div className="flex flex-wrap gap-2 mt-2">
          {(post.tags ?? []).map((t:string) => <span key={t} className="badge">#{t}</span>)}
        </div>
        <div className="mt-3">
          <Link className="btn btn-primary" href={`/posts/${post.slug}`}>Read article →</Link>
        </div>
      </div>
    </article>
  );
}
