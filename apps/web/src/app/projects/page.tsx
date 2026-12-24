import { GitHubIcon } from "@/components/brand-icons";
import { projects, type Project } from "@/data/projects";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

/** "https://www.pilotflows.com/" → "pilotflows.com" for link text */
function displayHost(url: string): string {
    try {
        return new URL(url).hostname.replace(/^www\./, "");
    } catch {
        return url;
    }
}

function ProjectImage({ project, priority }: { project: Project; priority: boolean }) {
    if (!project.image) return null;

    if (project.imageKind === "icon") {
        return (
            <div className="flex aspect-[3/2] items-center justify-center border border-ink bg-terrain">
                <Image
                    src={project.image}
                    alt={`${project.title} app icon`}
                    width={128}
                    height={128}
                    className="h-28 w-28 rounded-[1.75rem] shadow-[0_12px_28px_-10px_rgba(16,35,58,0.55)] sm:h-32 sm:w-32"
                />
            </div>
        );
    }

    // Landscape images keep their own proportions; portrait ones are cropped to a square
    const [width, height] = project.imageSize ?? [3, 2];
    return (
        <div
            className="relative overflow-hidden border border-ink bg-sheet"
            style={{ aspectRatio: Math.max(width / height, 1) }}
        >
            <Image
                src={project.image}
                alt={`${project.title} product preview`}
                fill
                sizes="(max-width: 1024px) 100vw, 640px"
                className="object-cover object-[50%_30%]"
                priority={priority}
            />
        </div>
    );
}

export default function ProjectsPage() {
    return (
        <div className="page pt-10 sm:pt-16">
            <header className="border-b-[1.5px] border-ink pb-8 sm:pb-10">
                <h1 className="display text-[clamp(3.25rem,10vw,6.5rem)]">Projects</h1>
                <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink-soft sm:text-xl">
                    Companies I co-founded and software I built, most of it for people who fly.
                </p>
            </header>

            {projects.map((project, i) => (
                <article
                    key={project.slug}
                    id={project.slug}
                    className="grid items-center gap-x-12 gap-y-6 border-b border-line py-10 sm:py-14 lg:grid-cols-12"
                >
                    <div className={cn("lg:col-span-7", i % 2 === 1 && "lg:order-2")}>
                        <ProjectImage project={project} priority={i === 0} />
                    </div>
                    <div className="lg:col-span-5">
                        <p className="figures text-sm text-ink-soft">
                            {project.position}
                            {project.period && `, ${project.period.replace(" — ", " to ")}`}
                        </p>
                        <h2 className="display mt-2 text-4xl sm:text-5xl">{project.title}</h2>
                        <p className="mt-4 max-w-[34rem] text-lg leading-relaxed text-ink-soft">
                            {project.description}
                        </p>
                        <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm font-medium text-chart">
                            {project.labels.map((label) => (
                                <li key={label}>{label}</li>
                            ))}
                        </ul>
                        <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-lg">
                            {project.website && (
                                <a
                                    href={project.website}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-link inline-flex items-center gap-1"
                                >
                                    Visit {displayHost(project.website)}
                                    <ArrowUpRight className="h-5 w-5" aria-hidden />
                                </a>
                            )}
                            {project.github && (
                                <a
                                    href={project.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-link inline-flex items-center gap-2"
                                >
                                    <GitHubIcon className="h-4 w-4" />
                                    Source on GitHub
                                </a>
                            )}
                        </div>
                    </div>
                </article>
            ))}
        </div>
    );
}
