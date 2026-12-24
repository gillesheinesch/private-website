import { profile } from "@/data/about";

const LINKS = [
    { label: "LinkedIn", href: profile.linkedin, external: true },
    { label: "GitHub", href: profile.github, external: true },
    { label: "RSS", href: "/feed.xml", external: false },
];

/** Site-wide footer: copyright, social profiles and the blog feed. */
export default function Footer() {
    const year = new Date().getFullYear();
    return (
        <footer className="page mt-20 pb-[max(2.5rem,env(safe-area-inset-bottom))] sm:mt-24">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t border-rule pt-5 text-[0.95rem] text-muted">
                <p className="figures">&copy; {year} Gilles Heinesch, Luxembourg</p>
                <ul className="-mx-2 flex">
                    {LINKS.map(({ label, href, external }) => (
                        <li key={label}>
                            <a
                                href={href}
                                {...(external ? { target: "_blank", rel: "me noopener noreferrer" } : {})}
                                className="inline-flex min-h-11 items-center px-2 underline underline-offset-[3px] hover:text-link"
                            >
                                {label}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </footer>
    );
}
