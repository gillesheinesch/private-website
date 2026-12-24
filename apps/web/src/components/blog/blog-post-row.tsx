import type { BlogPost } from "@/lib/blog";
import { formatDate } from "@/lib/date";
import Image from "next/image";
import Link from "next/link";

/** One post in the blog list: date and reading time, title, description and an optional thumbnail */
export function BlogPostRow({ post, readingTime }: { post: BlogPost; readingTime?: number }) {
    const isLocalThumbnail = post.thumbnail?.startsWith("/");

    return (
        <li className="grid gap-x-8 gap-y-3 border-b border-line py-8 sm:grid-cols-12 sm:py-10">
            <p className="figures text-ink-soft sm:col-span-3 sm:pt-2">
                {formatDate(post.date)}
                {readingTime != null && (
                    <>
                        <br className="hidden sm:block" />
                        <span className="sm:hidden">, </span>
                        {readingTime} min read
                    </>
                )}
            </p>
            <div className="sm:col-span-6">
                <h2 className="display text-4xl sm:text-5xl">
                    <Link href={`/blog/${post.slug}`} className="transition-colors hover:text-route">
                        {post.title}
                    </Link>
                </h2>
                <p className="mt-3 max-w-[36rem] text-lg leading-relaxed text-ink-soft">{post.description}</p>
                {post.tags.length > 0 && (
                    <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm font-medium text-chart" aria-label="Tags">
                        {post.tags.map((tag) => (
                            <li key={tag}>#{tag}</li>
                        ))}
                    </ul>
                )}
            </div>
            {post.thumbnail && (
                <div className="relative order-first aspect-[16/9] overflow-hidden border border-ink bg-sheet sm:order-none sm:col-span-3 sm:aspect-[4/3]">
                    {isLocalThumbnail ? (
                        <Image
                            src={post.thumbnail}
                            alt=""
                            fill
                            sizes="(max-width: 640px) 100vw, 280px"
                            className="object-cover"
                        />
                    ) : (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={post.thumbnail} alt="" className="h-full w-full object-cover" />
                    )}
                </div>
            )}
        </li>
    );
}
