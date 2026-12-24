import { experience, experienceGroups, profile } from "@/data/about";
import Image from "next/image";

export default function AboutPage() {
    return (
        <div className="page pt-6 sm:pt-10">
            <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">{profile.name}</h1>
            <p className="mt-3 text-xl text-muted">
                {profile.tagline}, {profile.location}
            </p>

            <Image
                src="/images/gillesheinesch.png"
                alt="Gilles Heinesch speaking on stage with a microphone"
                width={908}
                height={580}
                priority
                sizes="(max-width: 736px) 100vw, 696px"
                className="mt-8 aspect-[16/9] w-full rounded-md object-cover object-[45%_35%]"
            />

            <p className="mt-8 text-xl leading-relaxed">{profile.bio}</p>
            <p className="mt-4">
                <a href={profile.linkedin} target="_blank" rel="me noopener noreferrer" className="link">
                    View LinkedIn
                </a>
            </p>

            <section className="mt-16" aria-labelledby="experience">
                <h2 id="experience" className="text-[1.75rem] font-semibold">
                    Experience
                </h2>
                {experienceGroups.map((group) => {
                    const jobs = experience.filter((job) => job.group === group.id);
                    if (jobs.length === 0) return null;
                    return (
                        <div key={group.id} className="mt-8">
                            <h3 className="border-b border-ink pb-1 text-lg font-semibold">{group.label}</h3>
                            <ul>
                                {jobs.map((job) => (
                                    <li key={`${job.company}-${job.role}`} className="border-b border-rule py-4">
                                        <div className="flex flex-wrap items-baseline justify-between gap-x-6">
                                            <p className="text-lg font-semibold">
                                                {job.role},{" "}
                                                {job.url ? (
                                                    <a
                                                        href={job.url}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="link"
                                                    >
                                                        {job.company}
                                                    </a>
                                                ) : (
                                                    job.company
                                                )}
                                            </p>
                                            <p className="figures text-[0.95rem] text-muted">
                                                {job.period.replace(" — ", " to ").replace("Present", "present")}
                                            </p>
                                        </div>
                                        {job.description && <p className="mt-1">{job.description}</p>}
                                        <p className="mt-1 text-[0.95rem] text-muted">
                                            {[job.location.replace(" · ", ", "), job.employment]
                                                .filter(Boolean)
                                                .join(", ")}
                                        </p>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    );
                })}
            </section>
        </div>
    );
}
