import { BlogPostRow } from "@/components/blog/blog-post-row";
import { getAllPosts, getPostsGroupedByYearMonth, getReadingTimeMinutes } from "@/lib/blog";
import type { Metadata } from "next";

const SITE_TITLE = "Gilles Heinesch";

/** Below this many posts a flat list reads better than year/month sections */
const GROUP_THRESHOLD = 6;

export const metadata: Metadata = {
    title: "Blog",
    description: "Notes on flying, building aviation software, and startups by Gilles Heinesch.",
    keywords: ["blog", "aviation", "pilot", "software", "startups", SITE_TITLE],
    alternates: { canonical: "/blog" },
    openGraph: {
        title: `Blog | ${SITE_TITLE}`,
        description: "Notes on flying, building aviation software, and startups by Gilles Heinesch.",
        url: "/blog",
    },
    twitter: {
        card: "summary_large_image",
    },
};

export default function BlogPage() {
    const posts = getAllPosts();
    const groups = posts.length >= GROUP_THRESHOLD ? getPostsGroupedByYearMonth() : [];

    return (
        <div className="page pt-10 sm:pt-16">
            <header className="border-b-[1.5px] border-ink pb-8 sm:pb-10">
                <h1 className="display text-[clamp(3.25rem,10vw,6.5rem)]">Blog</h1>
                <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink-soft sm:text-xl">
                    Notes on flying, building aviation software, and startups.
                </p>
            </header>

            {posts.length === 0 ? (
                <p className="py-10 text-lg text-ink-soft">Nothing published yet.</p>
            ) : groups.length === 0 ? (
                <ul>
                    {posts.map((post) => (
                        <BlogPostRow key={post.slug} post={post} readingTime={getReadingTimeMinutes(post.content)} />
                    ))}
                </ul>
            ) : (
                groups.map(({ year, yearLabel, months }) => (
                    <section key={year} className="pt-10">
                        <h2 className="display text-4xl text-chart sm:text-5xl">{yearLabel}</h2>
                        {months.map(({ month, monthLabel, posts }) => (
                            <div key={`${year}-${month}`} className="mt-6">
                                <h3 className="border-b border-ink pb-2 text-lg font-semibold">{monthLabel}</h3>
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
