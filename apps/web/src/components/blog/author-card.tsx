import { profile } from "@/data/about";
import Image from "next/image";
import Link from "next/link";

/** "Written by" box at the end of a blog post */
export function AuthorCard() {
    return (
        <aside aria-label="About the author" className="mt-12 flex items-center gap-4 border-t border-rule pt-6">
            <Image
                src="/images/gillesheinesch.png"
                alt=""
                width={64}
                height={64}
                className="h-16 w-16 shrink-0 rounded-full object-cover object-[38%_30%]"
            />
            <p>
                Written by{" "}
                <Link href="/about" className="link font-semibold">
                    {profile.name}
                </Link>
                , an airline pilot from Luxembourg who builds software for pilots and flight crews.
            </p>
        </aside>
    );
}
