import { profile } from "@/data/about";

/** Absolute site origin: NEXT_PUBLIC_SITE_URL in deployments, production domain otherwise */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://heinesch.com").replace(/\/$/, "");

export const SITE_NAME = profile.name;

/** One-sentence description used for the home page, feeds and as a search-result fallback */
export const SITE_DESCRIPTION =
    "Gilles Heinesch is an airline pilot from Luxembourg and co-founder of Pilotflows. He builds software for pilots and flight crews and writes about flying, aviation software and startups.";

/** Portrait used for social previews and structured data */
export const PROFILE_IMAGE = { path: "/images/gilles-heinesch.jpg", width: 800, height: 800 };

/**
 * RSS discovery link. Next.js replaces (does not merge) `alternates` per route, so every page that
 * sets a canonical URL spreads this in as `alternates.types` to keep the feed discoverable.
 */
export const FEED_ALTERNATES = { "application/rss+xml": [{ url: "/feed.xml", title: "Gilles Heinesch: Blog" }] };

/** Stable schema.org identifiers so every page's structured data points at the same person and site */
export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

/** schema.org Person, reused on every page */
export const personSchema = {
    "@type": "Person",
    "@id": PERSON_ID,
    name: profile.name,
    url: SITE_URL,
    image: `${SITE_URL}${PROFILE_IMAGE.path}`,
    jobTitle: "Airline pilot",
    description: profile.bio,
    address: { "@type": "PostalAddress", addressCountry: "LU" },
    knowsAbout: ["Aviation", "Aviation software", "Flight crew scheduling", "Startups"],
    sameAs: [profile.linkedin, profile.github],
};

/** schema.org WebSite, reused on every page */
export const websiteSchema = {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    inLanguage: "en",
    publisher: { "@id": PERSON_ID },
};

/** BreadcrumbList from [name, path] pairs, home first */
export function breadcrumbSchema(items: [name: string, path: string][]) {
    return {
        "@type": "BreadcrumbList",
        itemListElement: items.map(([name, path], i) => ({
            "@type": "ListItem",
            position: i + 1,
            name,
            item: `${SITE_URL}${path}`,
        })),
    };
}

/** Wraps schema nodes in one JSON-LD graph */
export function graph(...nodes: object[]) {
    return { "@context": "https://schema.org", "@graph": nodes };
}
