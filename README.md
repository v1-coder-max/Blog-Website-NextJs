# Next.js Blog — Modern UI (Markdown as DB)

A polished **Next.js 14 App Router** blog with:
- Tailwind CSS (dark mode)
- Search & tags
- Code highlighting
- Markdown posts in `content/posts`

## Dev
```bash
npm install
npm run dev
```

## Add a post
Create `content/posts/my-post.md` with frontmatter:
```md
---
title: My Post
date: 2025-08-24
excerpt: Short summary.
published: true
tags: [tag1, tag2]
---

# Hello
Markdown content here.
```

## Deploy to Vercel
Push to GitHub → import in Vercel. Each commit rebuilds your blog.
