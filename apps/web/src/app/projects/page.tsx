import { projects, type Project } from "@/data/projects";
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
            <Image
                src={project.image}
                alt={`${project.title} app icon`}
                width={96}
                height={96}
                className="h-24 w-24 rounded-[1.3rem]"
            />
        );
    }

    // Landscape images keep their own proportions; portrait ones are cropped to 4:3
    const [width, height] = project.imageSize ?? [3, 2];
    return (
        <Image
            src={project.image}
            alt={`${project.title} product preview`}
            width={width}
            height={height}
            sizes="(max-width: 736px) 100vw, 696px"
            className="w-full rounded-md border border-rule object-cover object-[50%_30%]"
            style={{ aspectRatio: Math.max(width / height, 4 / 3) }}
            priority={priority}
        />
    );
}

export default function ProjectsPage() {
    return (
        <div className="page pt-6 sm:pt-10">
            <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">Projects</h1>
            <p className="mt-4 text-xl leading-relaxed text-muted">
                Companies I co-founded and software I built. Most of it has something to do with flying.
            </p>

            {projects.map((project, i) => (
                <article key={project.slug} id={project.slug} className="mt-14 sm:mt-16">
                    <ProjectImage project={project} priority={i === 0} />
                    <h2 className="mt-5 text-2xl font-semibold sm:text-[1.75rem]">{project.title}</h2>
                    <p className="figures mt-1 text-muted">
                        {project.position}
                        {project.period && `, ${project.period.replace(" — ", " to ").replace("Present", "present")}`}
                    </p>
                    <p className="mt-3">{project.description}</p>
                    <p className="mt-3 text-[0.95rem] text-muted">{project.labels.join(", ")}</p>
                    {(project.website || project.github) && (
                        <p className="mt-3 flex flex-wrap gap-x-6 gap-y-1">
                            {project.website && (
                                <a href={project.website} target="_blank" rel="noopener noreferrer" className="link">
                                    {displayHost(project.website)}
                                </a>
                            )}
                            {project.github && (
                                <a href={project.github} target="_blank" rel="noopener noreferrer" className="link">
                                    Source on GitHub
                                </a>
                            )}
                        </p>
                    )}
                </article>
            ))}
        </div>
    );
}
