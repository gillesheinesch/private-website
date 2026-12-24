import { JsonLd } from "@/components/json-ld";
import { ProjectsGrid } from "@/components/projects/projects-grid";
import { projects } from "@/data/projects";
import { breadcrumbSchema, FEED_ALTERNATES, graph, PERSON_ID, SITE_URL } from "@/lib/site";
import type { Metadata } from "next";

const DESCRIPTION =
    "Projects by Gilles Heinesch: Pilotflows, an aviation management platform for pilots and flight schools, the RosterX crew roster parser, FrëschKëscht, WeConnect and Dahindo.";

export const metadata: Metadata = {
    title: "Projects",
    description: DESCRIPTION,
    alternates: { canonical: "/projects", types: FEED_ALTERNATES },
    openGraph: {
        title: "Projects | Gilles Heinesch",
        description: DESCRIPTION,
        url: "/projects",
    },
    twitter: {
        card: "summary_large_image",
    },
};

/** Projects as an ordered list of things Gilles created, so search engines can show them individually */
const projectsSchema = graph(
    {
        "@type": "ItemList",
        name: "Projects by Gilles Heinesch",
        itemListElement: projects.map((project, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
                "@type": "CreativeWork",
                "@id": `${SITE_URL}/projects/${project.slug}`,
                name: project.title,
                description: project.description,
                url: `${SITE_URL}/projects/${project.slug}`,
                ...(project.website ? { sameAs: project.website } : {}),
                ...(project.image ? { image: `${SITE_URL}${project.image}` } : {}),
                creator: { "@id": PERSON_ID },
            },
        })),
    },
    breadcrumbSchema([
        ["Home", "/"],
        ["Projects", "/projects"],
    ]),
);

export default function ProjectsPage() {
    return (
        <>
            <JsonLd data={projectsSchema} />
            <ProjectsGrid />
        </>
    );
}
