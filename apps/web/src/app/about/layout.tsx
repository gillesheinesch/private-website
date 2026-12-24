import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema, FEED_ALTERNATES, graph, PERSON_ID, SITE_URL } from "@/lib/site";
import type { Metadata } from "next";

const DESCRIPTION =
    "About Gilles Heinesch: airline pilot from Luxembourg, co-founder of Pilotflows, FrëschKëscht, WeConnect and Dahindo, and builder of software for pilots and flight crews.";

export const metadata: Metadata = {
    title: "About",
    description: DESCRIPTION,
    alternates: { canonical: "/about", types: FEED_ALTERNATES },
    openGraph: {
        type: "profile",
        title: "About | Gilles Heinesch",
        description: DESCRIPTION,
        url: "/about",
        firstName: "Gilles",
        lastName: "Heinesch",
    },
    twitter: {
        card: "summary_large_image",
    },
};

/** ProfilePage pointing at the site-wide Person: lets search engines treat this as the page about Gilles */
const aboutSchema = graph(
    {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/about#profile`,
        url: `${SITE_URL}/about`,
        name: "About Gilles Heinesch",
        mainEntity: { "@id": PERSON_ID },
    },
    breadcrumbSchema([
        ["Home", "/"],
        ["About", "/about"],
    ]),
);

export default function AboutLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <JsonLd data={aboutSchema} />
            {children}
        </>
    );
}
