import { AuthorCard } from "@/components/blog/author-card";
import { PrevNextPosts } from "@/components/blog/prev-next-posts";
import { ReadingProgressBar } from "@/components/blog/reading-progress-bar";
import { SharePost } from "@/components/blog/share-post";
import { JsonLd } from "@/components/json-ld";
import { MDXContent } from "@/components/mdx-content";
import { getAdjacentPosts, getAllSlugs, getPostBySlug, getReadingTimeMinutes } from "@/lib/blog";
import { formatDate } from "@/lib/date";
import Link from "next/link";
import { breadcrumbSchema, FEED_ALTERNATES, graph, PERSON_ID, PROFILE_IMAGE, SITE_URL, WEBSITE_ID } from "@/lib/site";
import type { Metadata } from "next";
import { notFound } from "next/navigation";


/** Generate static params for all blog slugs */
export async function generateStaticParams() {
    const slugs = getAllSlugs();
    return slugs.map((slug) => ({ slug }));
}

/** SEO metadata per post: title, description, canonical URL, article-type Open Graph data */
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const post = getPostBySlug(slug);
    if (!post) return { title: "Post not found", robots: { index: false } };

    const image = post.thumbnail || PROFILE_IMAGE.path;
    return {
        title: post.title,
        description: post.description,
        keywords: post.tags.length > 0 ? post.tags : undefined,
        authors: [{ name: "Gilles Heinesch", url: `${SITE_URL}/about` }],
        alternates: { canonical: `/blog/${slug}`, types: FEED_ALTERNATES },
        openGraph: {
            type: "article",
            title: post.title,
            description: post.description,
            url: `/blog/${slug}`,
            publishedTime: new Date(post.date).toISOString(),
            authors: [`${SITE_URL}/about`],
            section: post.category,
            tags: post.tags,
            images: [{ url: image, alt: post.title }],
        },
        twitter: {
            card: "summary_large_image",
            title: post.title,
            description: post.description,
            images: [image],
        },
    };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const post = getPostBySlug(slug);
    if (!post) notFound();

    const { prev, next } = getAdjacentPosts(slug);
    const readingTime = getReadingTimeMinutes(post.content);
    const canonicalUrl = `${SITE_URL}/blog/${slug}`;
    const published = new Date(post.date).toISOString();

    /** BlogPosting schema plus breadcrumbs, so search results can show date, author and trail */
    const articleSchema = graph(
        {
            "@type": "BlogPosting",
            "@id": `${canonicalUrl}#article`,
            headline: post.title,
            description: post.description,
            datePublished: published,
            dateModified: published,
            inLanguage: "en",
            author: { "@id": PERSON_ID },
            publisher: { "@id": PERSON_ID },
            isPartOf: { "@id": WEBSITE_ID },
            mainEntityOfPage: canonicalUrl,
            url: canonicalUrl,
            image: new URL(post.thumbnail || PROFILE_IMAGE.path, SITE_URL).toString(),
            ...(post.category ? { articleSection: post.category } : {}),
            ...(post.tags.length > 0 ? { keywords: post.tags.join(", ") } : {}),
            wordCount: post.content.trim().split(/\s+/).length,
        },
        breadcrumbSchema([
            ["Home", "/"],
            ["Blog", "/blog"],
            [post.title, `/blog/${slug}`],
        ]),
    );

    return (
        <>
            <ReadingProgressBar />
            <article id="blog-article" className="page pt-6 sm:pt-10">
                <JsonLd data={articleSchema} />
                <p>
                    <Link href="/blog" className="link">
                        Back to blog
                    </Link>
                </p>
                <header className="mt-6">
                    <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">{post.title}</h1>
                    <p className="figures mt-3 text-muted">
                        <time dateTime={post.date}>{formatDate(post.date)}</time>, {readingTime} min read
                        {post.category && <>, {post.category}</>}
                    </p>
                    {/* Lead paragraph: the post description in larger text */}
                    {post.description && <p className="mt-5 text-xl leading-relaxed text-muted">{post.description}</p>}
                </header>

                <div className="prose prose-lg mt-8 max-w-none font-serif text-ink prose-headings:text-ink prose-p:leading-[1.7] prose-strong:text-ink">
                    <MDXContent content={post.content} />
                </div>

                {post.tags.length > 0 && (
                    <p className="mt-8 text-[0.95rem] text-muted">Filed under {post.tags.join(", ")}</p>
                )}

                <AuthorCard />

                <div className="mt-6">
                    <SharePost url={canonicalUrl} title={post.title} description={post.description} />
                </div>

                <PrevNextPosts prev={prev} next={next} />
            </article>
        </>
    );
}
