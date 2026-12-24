import { BlogPostCard } from "@/components/blog/blog-post-card";
import { getAllPosts, getPostsGroupedByYearMonth, getReadingTimeMinutes } from "@/lib/blog";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema, FEED_ALTERNATES, graph, PERSON_ID, SITE_URL } from "@/lib/site";
import type { Metadata } from "next";

/** Below this many posts a flat list reads better than year/month sections */
const GROUP_THRESHOLD = 6;

const DESCRIPTION =
    "Blog by Gilles Heinesch, an airline pilot from Luxembourg: notes on flying, building aviation software such as Pilotflows, and running startups.";

export const metadata: Metadata = {
    title: "Blog",
    description: DESCRIPTION,
    alternates: {
        canonical: "/blog",
        types: FEED_ALTERNATES,
    },
    openGraph: {
        title: "Blog | Gilles Heinesch",
        description: DESCRIPTION,
        url: "/blog",
    },
    twitter: {
        card: "summary_large_image",
    },
};

export default function BlogPage() {
    const posts = getAllPosts();
    const groups = posts.length >= GROUP_THRESHOLD ? getPostsGroupedByYearMonth() : [];

    /** Blog schema listing every post, plus breadcrumbs */
    const blogSchema = graph(
        {
            "@type": "Blog",
            "@id": `${SITE_URL}/blog#blog`,
            url: `${SITE_URL}/blog`,
            name: "Gilles Heinesch: Blog",
            description: DESCRIPTION,
            inLanguage: "en",
            author: { "@id": PERSON_ID },
            blogPost: posts.map((post) => ({
                "@type": "BlogPosting",
                headline: post.title,
                description: post.description,
                datePublished: post.date,
                url: `${SITE_URL}/blog/${post.slug}`,
                author: { "@id": PERSON_ID },
            })),
        },
        breadcrumbSchema([
            ["Home", "/"],
            ["Blog", "/blog"],
        ]),
    );

    return (
        <div className="container mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
            <JsonLd data={blogSchema} />
            <header className="mb-8 sm:mb-12">
                <h1 className="font-mono text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl">Blog</h1>
                <p className="mt-2 text-zinc-400">Notes on flying, building aviation software, and startups.</p>
            </header>

            {posts.length === 0 ? (
                <p className="text-zinc-500">No posts yet.</p>
            ) : groups.length === 0 ? (
                <div className="space-y-6">
                    {posts.map((post) => (
                        <BlogPostCard key={post.slug} post={post} readingTime={getReadingTimeMinutes(post.content)} />
                    ))}
                </div>
            ) : (
                <div className="space-y-10">
                    {groups.map(({ year, yearLabel, months }) => (
                        <section key={year}>
                            <h2 className="mb-4 font-mono text-lg font-semibold text-zinc-300">{yearLabel}</h2>
                            <div className="space-y-8">
                                {months.map(({ month, monthLabel, posts }) => (
                                    <div key={`${year}-${month}`}>
                                        <h3 className="mb-3 text-sm font-medium uppercase tracking-wider text-cyan-500/80">
                                            {monthLabel}
                                        </h3>
                                        <div className="space-y-6">
                                            {posts.map((post) => (
                                                <BlogPostCard
                                                    key={post.slug}
                                                    post={post}
                                                    readingTime={getReadingTimeMinutes(post.content)}
                                                />
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    ))}
                </div>
            )}
        </div>
    );
}
