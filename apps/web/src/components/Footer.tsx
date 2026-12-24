import { GitHubIcon, LinkedInIcon } from "@/components/brand-icons";
import { profile } from "@/data/about";
import Link from "next/link";

const SOCIAL = [
    { label: "LinkedIn", href: profile.linkedin, icon: LinkedInIcon },
    { label: "GitHub", href: profile.github, icon: GitHubIcon },
];

const PAGES = [
    { name: "Projects", href: "/projects" },
    { name: "Blog", href: "/blog" },
    { name: "About", href: "/about" },
];

/** Site-wide footer: name, page links, social profiles and copyright. */
export default function Footer() {
    const year = new Date().getFullYear();
    return (
        <footer className="mt-24 bg-ink pb-[max(2rem,env(safe-area-inset-bottom))] pt-12 text-sheet sm:mt-32">
            <div className="page">
                <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <Link href="/" className="display text-4xl hover:text-white sm:text-5xl">
                            Gilles Heinesch
                        </Link>
                        <p className="mt-3 max-w-sm text-sheet/70">
                            Based at {profile.homeBase}, {profile.location}.
                        </p>
                    </div>
                    <nav aria-label="Footer">
                        <ul className="flex flex-wrap gap-x-6 gap-y-1">
                            {PAGES.map((page) => (
                                <li key={page.href}>
                                    <Link
                                        href={page.href}
                                        className="flex min-h-11 items-center font-medium underline decoration-transparent decoration-2 underline-offset-4 transition-colors hover:decoration-[#e24aa9]"
                                    >
                                        {page.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </div>
                <div className="mt-10 flex items-center justify-between border-t border-sheet/25 pt-4 text-sm text-sheet/70">
                    <p className="figures">&copy; {year} Gilles Heinesch</p>
                    <ul className="-mr-3 flex items-center" aria-label="Social profiles">
                        {SOCIAL.map(({ label, href, icon: Icon }) => (
                            <li key={label}>
                                <a
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={label}
                                    className="flex h-11 w-11 items-center justify-center transition-colors hover:text-white"
                                >
                                    <Icon className="h-5 w-5" />
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </footer>
    );
}
