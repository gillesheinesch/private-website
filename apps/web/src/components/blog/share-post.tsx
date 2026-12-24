"use client";

import { FacebookIcon, LinkedInIcon, XIcon } from "@/components/brand-icons";
import { Check, Link2 } from "lucide-react";
import { useState } from "react";

interface SharePostProps {
    /** Full absolute URL of the post (e.g. https://heinesch.com/blog/slug) */
    url: string;
    title: string;
    description?: string;
}

function ShareLink({
    href,
    label,
    icon: Icon,
}: {
    href: string;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
}) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="flex h-11 w-11 items-center justify-center border border-ink text-ink transition-colors hover:bg-ink hover:text-sheet"
        >
            <Icon className="h-4 w-4" />
        </a>
    );
}

/** Share buttons for Twitter, LinkedIn, Facebook, and copy link */
export function SharePost({ url, title, description }: SharePostProps) {
    const fullUrl = url.startsWith("http") ? url : `https://heinesch.com${url}`;
    const encodedUrl = encodeURIComponent(fullUrl);
    const encodedText = encodeURIComponent(description ? `${title} — ${description}` : title);

    const twitterHref = `https://x.com/intent/post?text=${encodedText}&url=${encodedUrl}`;
    const linkedInHref = `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`;
    const facebookHref = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;

    const [copied, setCopied] = useState(false);

    const copyLink = async () => {
        try {
            await navigator.clipboard.writeText(fullUrl);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 2000);
        } catch {
            /* clipboard unavailable: leave the button as it is */
        }
    };

    return (
        <div className="flex flex-wrap items-center gap-3">
            <span className="text-ink-soft">Share this post</span>
            <div className="flex items-center gap-2">
                <ShareLink href={twitterHref} label="Share on X" icon={XIcon} />
                <ShareLink href={linkedInHref} label="Share on LinkedIn" icon={LinkedInIcon} />
                <ShareLink href={facebookHref} label="Share on Facebook" icon={FacebookIcon} />
                <button
                    type="button"
                    onClick={copyLink}
                    aria-label={copied ? "Link copied" : "Copy link"}
                    className="flex h-11 w-11 items-center justify-center border border-ink text-ink transition-colors hover:bg-ink hover:text-sheet"
                >
                    {copied ? <Check className="h-4 w-4" /> : <Link2 className="h-4 w-4" />}
                </button>
            </div>
        </div>
    );
}
