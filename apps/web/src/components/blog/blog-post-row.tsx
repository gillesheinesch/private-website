import type { BlogPost } from "@/lib/blog";
import { formatDate } from "@/lib/date";
import Image from "next/image";
import Link from "next/link";

/** One post in the blog list: title, date and reading time, description and an optional thumbnail */
export function BlogPostRow({ post, readingTime }: { post: BlogPost; readingTime?: number }) {
    const isLocalThumbnail = post.thumbnail?.startsWith("/");

    return (
        <li className="flex items-start gap-5 border-b border-rule py-6 last:border-0">
            <div className="min-w-0 flex-1">
                <h2 className="text-2xl font-semibold leading-snug">
                    <Link href={`/blog/${post.slug}`} className="link">
                        {post.title}
                    </Link>
                </h2>
                <p className="figures mt-1 text-[0.95rem] text-muted">
                    <time dateTime={post.date}>{formatDate(post.date)}</time>
                    {readingTime != null && `, ${readingTime} min read`}
                </p>
                <p className="mt-2">{post.description}</p>
            </div>
            {post.thumbnail && (
                <div className="relative hidden h-24 w-36 shrink-0 overflow-hidden rounded-md border border-rule sm:block">
                    {isLocalThumbnail ? (
                        <Image src={post.thumbnail} alt="" fill sizes="144px" className="object-cover" />
                    ) : (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={post.thumbnail} alt="" className="h-full w-full object-cover" />
                    )}
                </div>
            )}
        </li>
    );
}
