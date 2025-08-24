import PostCard from "@/components/PostCard";
import Search from "@/components/Search";
import { getAllPosts } from "@/lib/posts";

export const dynamic = "error";
export const revalidate = false;

export default async function Home() {
  const posts = getAllPosts();
  return (
    <>
      <section className="mb-12 text-center">
      <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl">
        Insights & Stories
      </h1>
      <p className="mt-4 text-lg text-muted max-w-2xl mx-auto">
        Fresh perspectives on <span className="font-semibold text-accent">Tech</span>, 
        deep dives into <span className="font-semibold text-accent">Sports</span>, 
        and thoughtful takes on <span className="font-semibold text-accent">Politics</span>.
      </p>
    </section>

      <section className="grid gap-6">
        {posts.map(p => <PostCard key={p.slug} post={p} />)}
      </section>

      <section className="mt-10 card">
        <h2 className="text-xl font-semibold mb-3">Search</h2>
        <Search items={posts} />
      </section>
    </>
  );
}
