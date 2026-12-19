import type { Metadata } from "next";
import Link from "next/link";
import { blogPosts } from "@/data/blog";
import { pageMetadata } from "@/data/site";

// The blog is reachable only through the spotlight: no nav link, no sitemap entry, not indexed.
export const metadata: Metadata = pageMetadata({
  title: "Blog",
  description: "Occasional writing by Frank Guglielmo on software, systems, and games.",
  path: "/blog",
  index: false,
});

export default function BlogIndex() {
  return (
    <main id="main" className="fg fg-blog">
      <div className="fg-wrap fg-wrap-narrow">
        <h1>Blog</h1>
        <p className="fg-sub">You found the hidden part of the site. Occasional writing on software, systems, and games.</p>
        <ul className="fg-posts">
          {blogPosts.map((post) => (
            <li key={post.slug}>
              <Link href={`/blog/${post.slug}`} className="fg-tile fg-post-card">
                <span className="fg-post-meta">
                  <time dateTime={post.isoDate}>{post.date}</time>, {post.readLength}
                </span>
                <h2>{post.title}</h2>
                <p>{post.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
