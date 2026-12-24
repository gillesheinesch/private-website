import { profile } from "@/data/about";
import Image from "next/image";
import Link from "next/link";

/** "Written by" box at the end of a blog post */
export function AuthorCard() {
    return (
        <aside
            aria-label="About the author"
            className="mt-10 flex items-center gap-5 border-y-[1.5px] border-ink py-6"
        >
            <div className="relative h-20 w-20 shrink-0 overflow-hidden border border-ink">
                <Image
                    src="/images/gillesheinesch.png"
                    alt=""
                    fill
                    sizes="80px"
                    className="object-cover object-[38%_30%]"
                />
            </div>
            <div className="min-w-0">
                <p className="text-sm text-ink-soft">Written by</p>
                <Link href="/about" className="display text-3xl transition-colors hover:text-route">
                    {profile.name}
                </Link>
                <p className="mt-1 leading-relaxed text-ink-soft">
                    Flies the Boeing 737 for Luxair and builds software for pilots and flight crews.
                </p>
            </div>
        </aside>
    );
}
