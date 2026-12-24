import { JsonLd } from "@/components/json-ld";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { getProjectBySlug, projects } from "@/data/projects";
import { breadcrumbSchema, FEED_ALTERNATES, graph, PERSON_ID, PROFILE_IMAGE, SITE_URL } from "@/lib/site";
import { cn } from "@/lib/utils";
import { ExternalLink } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

/** One static page per project */
export function generateStaticParams() {
    return projects.map((project) => ({ slug: project.slug }));
}

export const dynamicParams = false;

/** SEO metadata per project: title, description, canonical URL and preview image */
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const project = getProjectBySlug(slug);
    if (!project) return { title: "Project not found", robots: { index: false } };

    const title = `${project.title}: ${project.tagline}`;
    // App icons are too small for a link preview, so those pages fall back to the profile photo
    const image = project.image && project.imageKind !== "icon" ? project.image : PROFILE_IMAGE.path;
    return {
        title,
        description: project.summary,
        alternates: { canonical: `/projects/${slug}`, types: FEED_ALTERNATES },
        openGraph: {
            title: `${title} | Gilles Heinesch`,
            description: project.summary,
            url: `/projects/${slug}`,
            images: [{ url: image, alt: project.title }],
        },
        twitter: {
            card: "summary_large_image",
            title,
            description: project.summary,
            images: [image],
        },
    };
}

const SECTIONS = [
    { key: "problem", heading: "The problem" },
    { key: "built", heading: "What we built" },
    { key: "outcome", heading: "What came of it" },
] as const;

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const project = getProjectBySlug(slug);
    if (!project) notFound();

    const canonicalUrl = `${SITE_URL}/projects/${slug}`;
    const others = projects.filter((other) => other.slug !== slug);

    const projectSchema = graph(
        {
            "@type": "CreativeWork",
            "@id": canonicalUrl,
            name: project.title,
            headline: `${project.title}: ${project.tagline}`,
            description: project.summary,
            url: canonicalUrl,
            mainEntityOfPage: canonicalUrl,
            inLanguage: "en",
            ...(project.image ? { image: `${SITE_URL}${project.image}` } : {}),
            ...(project.website ? { sameAs: project.website } : {}),
            keywords: project.labels.join(", "),
            creator: { "@id": PERSON_ID },
        },
        breadcrumbSchema([
            ["Home", "/"],
            ["Projects", "/projects"],
            [project.title, `/projects/${slug}`],
        ]),
    );

    return (
        <article className="container mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
            <JsonLd data={projectSchema} />
            <Link
                href="/projects"
                className="mb-6 inline-flex min-h-[44px] items-center rounded-md pr-2 text-sm text-cyan-400 transition-colors hover:text-cyan-300 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
            >
                ← All projects
            </Link>

            <header className="project-rise">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                    <span className="font-medium uppercase tracking-wider text-cyan-500/80">{project.position}</span>
                    {project.period && <span className="text-zinc-500">{project.period}</span>}
                </div>
                <h1 className="mt-1 font-mono text-2xl font-bold tracking-tight text-zinc-100 sm:text-3xl md:text-4xl">
                    {project.title}
                </h1>
                <p className="mt-4 text-lg leading-relaxed text-zinc-400">{project.summary}</p>
            </header>

            {project.image && project.imageKind === "icon" && (
                <div className="project-rise project-rise-2 mt-8 flex aspect-[16/7] w-full items-center justify-center overflow-hidden rounded-xl bg-zinc-950 bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.08),transparent_70%)] ring-1 ring-inset ring-zinc-700/50">
                    <Image
                        src={project.image}
                        alt={`${project.title} app icon`}
                        width={128}
                        height={128}
                        className="h-28 w-28 rounded-2xl shadow-xl shadow-black/50 sm:h-32 sm:w-32"
                        priority
                    />
                </div>
            )}
            {project.image && project.imageKind !== "icon" && (
                // Shown at its own proportions; only a tall image is cropped, from the bottom
                <div className="project-rise project-rise-2 mt-8 overflow-hidden rounded-xl ring-1 ring-zinc-700/50">
                    <Image
                        src={project.image}
                        alt={`${project.title} product preview`}
                        width={project.imageSize?.[0] ?? 1024}
                        height={project.imageSize?.[1] ?? 682}
                        sizes="(max-width: 768px) 100vw, 720px"
                        className="h-auto max-h-[30rem] w-full object-cover object-top"
                        priority
                    />
                </div>
            )}

            <div className="project-rise project-rise-3 mt-10 space-y-10">
                {SECTIONS.map((section) => (
                    <section key={section.key}>
                        <h2 className="font-mono text-lg font-semibold text-zinc-100 sm:text-xl">
                            <span aria-hidden className="mr-2 text-cyan-400">
                                $
                            </span>
                            {section.key === "built" && project.position === "Developer"
                                ? "What I built"
                                : section.heading}
                        </h2>
                        <div className="mt-3 space-y-4 text-base leading-relaxed text-zinc-300 sm:text-lg">
                            {project.story[section.key].map((paragraph) => (
                                <p key={paragraph}>{paragraph}</p>
                            ))}
                        </div>
                    </section>
                ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-zinc-800 pt-8">
                {project.website && (
                    <a
                        href={project.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(
                            buttonVariants({ variant: "outline", size: "lg" }),
                            "gap-2 border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10 hover:text-cyan-300",
                        )}
                    >
                        <ExternalLink className="h-4 w-4" />
                        Visit {project.website.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
                    </a>
                )}
                <div className="flex flex-wrap gap-1">
                    {project.labels.map((label) => (
                        <Badge key={label} variant="secondary" className="border-zinc-700 bg-zinc-800/50 text-zinc-300">
                            {label}
                        </Badge>
                    ))}
                </div>
            </div>

            <nav aria-label="Other projects" className="mt-12">
                <h2 className="font-mono text-sm text-zinc-500">Other projects</h2>
                <ul className="mt-3 divide-y divide-zinc-800/80 border-y border-zinc-800/80">
                    {others.map((other) => (
                        <li key={other.slug}>
                            <Link
                                href={`/projects/${other.slug}`}
                                className="group flex flex-wrap items-baseline justify-between gap-x-4 py-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded"
                            >
                                <span className="font-mono text-sm text-zinc-200 transition-colors group-hover:text-cyan-400">
                                    {other.title}
                                </span>
                                <span className="text-sm text-zinc-500">{other.tagline}</span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </nav>
        </article>
    );
}
