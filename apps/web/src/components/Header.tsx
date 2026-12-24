"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
    { name: "Home", href: "/" },
    { name: "Projects", href: "/projects" },
    { name: "Blog", href: "/blog" },
    { name: "About", href: "/about" },
];

/** Home matches exactly; other sections also match their sub-pages (e.g. /blog/slug) */
export function isActivePath(pathname: string | null, href: string): boolean {
    if (!pathname) return false;
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
}

/** Site header: name and the four page links, always visible (no menu button needed for four links) */
export default function Header() {
    const pathname = usePathname();

    return (
        <header className="page flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 pb-2 pt-6 sm:pt-10">
            <Link href="/" className="py-2 text-lg font-semibold hover:text-link">
                Gilles Heinesch
            </Link>
            <nav aria-label="Main">
                <ul className="-mx-2 flex">
                    {NAV.map((item) => {
                        const active = isActivePath(pathname, item.href);
                        return (
                            <li key={item.name}>
                                <Link
                                    href={item.href}
                                    aria-current={active ? "page" : undefined}
                                    className={cn(
                                        "inline-flex min-h-11 items-center px-2 underline-offset-[5px] hover:text-link hover:underline",
                                        active ? "text-ink underline decoration-2" : "text-muted",
                                    )}
                                >
                                    {item.name}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </nav>
        </header>
    );
}
