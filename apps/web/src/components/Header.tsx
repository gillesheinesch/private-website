"use client";

import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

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

export default function Header() {
    const [open, setOpen] = useState(false);
    const pathname = usePathname();

    const closeMenu = useCallback(() => setOpen(false), []);

    // Close the mobile menu on Escape
    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === "Escape") closeMenu();
        };
        window.addEventListener("keydown", handleEscape);
        return () => window.removeEventListener("keydown", handleEscape);
    }, [closeMenu]);

    return (
        <header className="sticky top-0 z-50 w-full border-b border-ink bg-paper/95 backdrop-blur-sm supports-[padding:env(safe-area-inset-top)]:pt-[env(safe-area-inset-top)]">
            <div className="page flex h-16 items-center justify-between">
                <Link href="/" onClick={closeMenu} className="display flex min-h-11 items-center text-2xl">
                    Gilles Heinesch
                </Link>
                <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
                    {NAV.map((item) => {
                        const active = isActivePath(pathname, item.href);
                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                aria-current={active ? "page" : undefined}
                                className={cn(
                                    "flex h-16 items-center border-b-[3px] pt-[3px] text-[0.95rem] font-medium transition-colors hover:text-route",
                                    active ? "border-route text-ink" : "border-transparent text-ink-soft",
                                )}
                            >
                                {item.name}
                            </Link>
                        );
                    })}
                </nav>
                <button
                    type="button"
                    className="-mr-2 flex h-11 w-11 items-center justify-center text-ink md:hidden"
                    onClick={() => setOpen(!open)}
                    aria-label={open ? "Close menu" : "Open menu"}
                    aria-expanded={open}
                    aria-controls="mobile-nav"
                >
                    {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </button>
            </div>
            {open && (
                <nav id="mobile-nav" className="border-t border-line md:hidden" aria-label="Mobile">
                    <ul className="page py-2">
                        {NAV.map((item) => {
                            const active = isActivePath(pathname, item.href);
                            return (
                                <li key={item.name} className="border-b border-line last:border-0">
                                    <Link
                                        href={item.href}
                                        onClick={closeMenu}
                                        aria-current={active ? "page" : undefined}
                                        className={cn(
                                            "display flex min-h-14 items-center text-3xl",
                                            active ? "text-route" : "text-ink",
                                        )}
                                    >
                                        {item.name}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </nav>
            )}
        </header>
    );
}
