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
        <nav className="mt-12 grid gap-8 border-t border-line pt-8 sm:grid-cols-2" aria-label="Adjacent posts">
            {prev ? (
                <Link href={`/blog/${prev.slug}`} className="group block">
                    <span className="text-sm text-ink-soft">Newer post</span>
                    <span className="display mt-1 block text-3xl transition-colors group-hover:text-route">
                        {prev.title}
                    </span>
                </Link>
            ) : (
                <div />
            )}
            {next ? (
                <Link href={`/blog/${next.slug}`} className="group block sm:text-right">
                    <span className="text-sm text-ink-soft">Older post</span>
                    <span className="display mt-1 block text-3xl transition-colors group-hover:text-route">
                        {next.title}
                    </span>
                </Link>
            ) : (
                <div />
            )}
        </nav>
    );
}
