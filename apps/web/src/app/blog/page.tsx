import { BlogPostRow } from "@/components/blog/blog-post-row";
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
        <div className="page pt-6 sm:pt-10">
            <JsonLd data={blogSchema} />
            <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">Blog</h1>
            <p className="mt-4 text-xl leading-relaxed text-muted">
                Notes on flying, building aviation software, and startups.
            </p>

            {posts.length === 0 ? (
                <p className="mt-10 text-muted">Nothing published yet.</p>
            ) : groups.length === 0 ? (
                <ul className="mt-6">
                    {posts.map((post) => (
                        <BlogPostRow key={post.slug} post={post} readingTime={getReadingTimeMinutes(post.content)} />
                    ))}
                </ul>
            ) : (
                groups.map(({ year, yearLabel, months }) => (
                    <section key={year} className="mt-12">
                        <h2 className="text-[1.75rem] font-semibold">{yearLabel}</h2>
                        {months.map(({ month, monthLabel, posts }) => (
                            <div key={`${year}-${month}`} className="mt-4">
                                <h3 className="border-b border-ink pb-1 text-lg font-semibold">{monthLabel}</h3>
                                <ul>
                                    {posts.map((post) => (
                                        <BlogPostRow
                                            key={post.slug}
                                            post={post}
                                            readingTime={getReadingTimeMinutes(post.content)}
                                        />
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </section>
                ))
            )}
        </div>
    );
}
