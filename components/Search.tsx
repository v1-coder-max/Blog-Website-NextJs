"use client";
import { useMemo, useState } from "react";

export default function Search({ items }: { items: any[] }) {
  const [q, setQ] = useState("");
  const filtered = useMemo(() => {
    const qq = q.trim().toLowerCase();
    if (!qq) return items;
    return items.filter(p =>
      p.title.toLowerCase().includes(qq) ||
      (p.excerpt ?? "").toLowerCase().includes(qq) ||
      (p.tags ?? []).some((t:string) => t.toLowerCase().includes(qq))
    );
  }, [items, q]);

  return (
    <div className="space-y-3">
      <input className="input" placeholder="Search posts by title, tag, or excerpt..." value={q} onChange={e=>setQ(e.target.value)} />
      <div className="text-muted text-xs">{filtered.length} result(s)</div>
      <div className="grid gap-4">
        {filtered.map((p:any) => (
          <a key={p.slug} href={`/posts/${p.slug}`} className="card">
            <div className="font-semibold text-lg">{p.title}</div>
            <div className="text-muted text-xs">{new Date(p.date).toDateString()}</div>
            <div className="mt-1">{p.excerpt}</div>
          </a>
        ))}
      </div>
    </div>
  );
}
