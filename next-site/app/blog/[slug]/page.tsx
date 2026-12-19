import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts, getPost } from "@/data/blog";
import { pageMetadata } from "@/data/site";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return pageMetadata({
    title: post.title,
    description: post.summary,
    path: `/blog/${post.slug}`,
    index: false,
  });
}

export default async function BlogPostPage({ params }: Params) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <main id="main" className="fg fg-blog">
      <article className="fg-wrap fg-wrap-narrow">
        <Link href="/blog" className="fg-back">
          <svg width="8" height="14" viewBox="0 0 10 16" fill="none" aria-hidden="true">
            <path d="M8 2L2 8l6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          All posts
        </Link>
        <header className="fg-post-head">
          <p className="fg-post-meta">
            <time dateTime={post.isoDate}>{post.date}</time>, {post.readLength}
          </p>
          <h1>{post.title}</h1>
          <p className="fg-project-lede">{post.summary}</p>
        </header>
        {post.image && (
          <div className="fg-shot">
            <Image src={post.image} alt="" width={1500} height={900} sizes="(min-width: 760px) 712px, 100vw" priority />
          </div>
        )}
        {/* Post bodies are HTML written by the site owner in data/blog.ts, never visitor input. */}
        <div className="fg-prose" dangerouslySetInnerHTML={{ __html: post.content }} />
      </article>
    </main>
  );
}
