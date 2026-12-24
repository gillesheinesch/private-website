import type { BlogPost } from "@/lib/blog";
import Link from "next/link";

interface PrevNextPostsProps {
    prev: BlogPost | null;
    next: BlogPost | null;
}

/** Previous (newer) and next (older) post navigation */
export function PrevNextPosts({ prev, next }: PrevNextPostsProps) {
    if (!prev && !next) return null;

    return (
        <nav className="mt-8 grid gap-6 border-t border-rule pt-6 sm:grid-cols-2" aria-label="Adjacent posts">
            {prev ? (
                <p>
                    <span className="block text-[0.95rem] text-muted">Newer post</span>
                    <Link href={`/blog/${prev.slug}`} className="link font-semibold">
                        {prev.title}
                    </Link>
                </p>
            ) : (
                <div />
            )}
            {next ? (
                <p className="sm:text-right">
                    <span className="block text-[0.95rem] text-muted">Older post</span>
                    <Link href={`/blog/${next.slug}`} className="link font-semibold">
                        {next.title}
                    </Link>
                </p>
            ) : (
                <div />
            )}
        </nav>
    );
}
