import { experience, experienceGroups, profile } from "@/data/about";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

export default function AboutPage() {
    return (
        <div className="page pt-10 sm:pt-16">
            {/* Introduction */}
            <section className="grid gap-x-12 gap-y-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                    <h1 className="display text-[clamp(3.25rem,10vw,6.5rem)]">{profile.name}</h1>
                    <p className="mt-4 text-xl font-medium text-chart sm:text-2xl">{profile.tagline}</p>
                    <p className="mt-6 max-w-[38rem] text-lg leading-relaxed text-ink-soft">{profile.bio}</p>
                    <p className="mt-6 text-lg">
                        <a
                            href={profile.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-link inline-flex items-center gap-1"
                        >
                            View LinkedIn
                            <ArrowUpRight className="h-5 w-5" aria-hidden />
                        </a>
                    </p>
                </div>
                <div className="lg:col-span-5">
                    <div className="relative aspect-[4/3] overflow-hidden border-[1.5px] border-ink lg:aspect-[5/4]">
                        <Image
                            src="/images/gillesheinesch.png"
                            alt={profile.name}
                            fill
                            priority
                            sizes="(max-width: 1024px) 100vw, 460px"
                            className="object-cover object-[40%_30%]"
                        />
                    </div>
                    <p className="mt-2 text-sm text-ink-soft">
                        Based at {profile.homeBase}, {profile.location}
                    </p>
                </div>
            </section>

            {/* Experience, laid out like logbook pages: one ruled table per group */}
            <section className="mt-20 sm:mt-28" aria-labelledby="experience">
                <h2 id="experience" className="display border-b-[1.5px] border-ink pb-3 text-4xl sm:text-5xl">
                    Experience
                </h2>
                {experienceGroups.map((group) => {
                    const jobs = experience.filter((job) => job.group === group.id);
                    if (jobs.length === 0) return null;
                    return (
                        <div key={group.id} className="grid gap-x-12 border-b border-ink pt-8 lg:grid-cols-12">
                            <h3 className="display text-3xl text-chart lg:col-span-2">{group.label}</h3>
                            <ul className="mt-4 lg:col-span-10 lg:mt-0">
                                {jobs.map((job) => (
                                    <li
                                        key={`${job.company}-${job.role}`}
                                        className="grid gap-x-8 gap-y-1 border-t border-line py-5 first:border-t-0 first:pt-1 sm:grid-cols-10"
                                    >
                                        <p className="figures text-sm leading-7 text-ink-soft sm:col-span-3">
                                            {job.period.replace(" — ", " to ")}
                                        </p>
                                        <div className="sm:col-span-7">
                                            <p className="text-xl font-semibold leading-7">
                                                {job.role},{" "}
                                                {job.url ? (
                                                    <a
                                                        href={job.url}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="text-link font-semibold"
                                                    >
                                                        {job.company}
                                                    </a>
                                                ) : (
                                                    job.company
                                                )}
                                            </p>
                                            {job.description && (
                                                <p className="mt-2 max-w-[38rem] leading-relaxed text-ink-soft">
                                                    {job.description}
                                                </p>
                                            )}
                                            <p className="mt-2 text-sm text-ink-soft">
                                                {[job.location.replace(" · ", ", "), job.employment].filter(Boolean).join(", ")}
                                            </p>
                                        </div>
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
