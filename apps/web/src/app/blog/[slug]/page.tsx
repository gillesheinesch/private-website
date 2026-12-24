import { AuthorCard } from "@/components/blog/author-card";
import { PrevNextPosts } from "@/components/blog/prev-next-posts";
import { ReadingProgressBar } from "@/components/blog/reading-progress-bar";
import { SharePost } from "@/components/blog/share-post";
import { JsonLd } from "@/components/json-ld";
import { MDXContent } from "@/components/mdx-content";
import { getAdjacentPosts, getAllSlugs, getPostBySlug, getReadingTimeMinutes } from "@/lib/blog";
import { formatDate } from "@/lib/date";
import Link from "next/link";
import { notFound } from "next/navigation";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://heinesch.com";

/** Generate static params for all blog slugs */
export async function generateStaticParams() {
    const slugs = getAllSlugs();
    return slugs.map((slug) => ({ slug }));
}

/** SEO metadata per post — title, OG image, canonical, keywords from tags */
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const post = getPostBySlug(slug);
    if (!post) return { title: "Post not found" };
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://heinesch.com";
    const canonicalUrl = `${baseUrl}/blog/${slug}`;

    return {
        title: post.title,
        description: post.description,
        keywords: post.tags.length > 0 ? post.tags : undefined,
        alternates: { canonical: `/blog/${slug}` },
        openGraph: {
            title: post.title,
            description: post.description,
            url: canonicalUrl,
            images: post.thumbnail ? [{ url: post.thumbnail, alt: post.title }] : undefined,
        },
        twitter: {
            card: "summary_large_image",
        },
    };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const post = getPostBySlug(slug);
    if (!post) notFound();

    const { prev, next } = getAdjacentPosts(slug);
    const readingTime = getReadingTimeMinutes(post.content);
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://heinesch.com";
    const canonicalUrl = `${baseUrl}/blog/${slug}`;

    /** Article schema for blog posts — improves search rich results */
    const articleSchema = {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: post.title,
        description: post.description,
        datePublished: post.date,
        author: {
            "@type": "Person",
            name: "Gilles Heinesch",
        },
        image: new URL(post.thumbnail || "/images/gillesheinesch.png", BASE_URL).toString(),
        url: `${BASE_URL}/blog/${slug}`,
    };

    return (
        <>
            <ReadingProgressBar />
            <article id="blog-article" className="page pt-8 sm:pt-12">
                <JsonLd data={articleSchema} />
                <Link href="/blog" className="text-link inline-flex min-h-11 items-center">
                    Back to blog
                </Link>
                <header className="mt-6 border-b-[1.5px] border-ink pb-8 sm:pb-10">
                    <p className="figures text-ink-soft">
                        {post.category && <>{post.category}, </>}
                        {formatDate(post.date)}, {readingTime} min read
                    </p>
                    <h1 className="display mt-3 max-w-4xl text-[clamp(2.75rem,8vw,5.5rem)]">{post.title}</h1>
                    {/* Lead paragraph: the post description in larger text */}
                    {post.description && (
                        <p className="mt-5 max-w-2xl text-xl leading-relaxed text-ink-soft sm:text-2xl sm:leading-relaxed">
                            {post.description}
                        </p>
                    )}
                </header>

                <div className="mx-auto max-w-[44rem]">
                    <div className="prose prose-lg mt-10 max-w-none text-ink prose-headings:text-ink prose-p:leading-[1.7] prose-strong:text-ink prose-li:marker:text-chart">
                        <MDXContent content={post.content} />
                    </div>

                    {post.tags.length > 0 && (
                        <ul className="mt-10 flex flex-wrap gap-x-4 gap-y-1 text-sm font-medium text-chart" aria-label="Tags">
                            {post.tags.map((tag) => (
                                <li key={tag}>#{tag}</li>
                            ))}
                        </ul>
                    )}

                    <AuthorCard />

                    <div className="mt-8">
                        <SharePost url={canonicalUrl} title={post.title} description={post.description} />
                    </div>

                    <PrevNextPosts prev={prev} next={next} />
                </div>
            </article>
        </>
    );
}
