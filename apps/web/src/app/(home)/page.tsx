import { DepartureChart } from "@/components/landing/departure-chart";
import { profile } from "@/data/about";
import { projects } from "@/data/projects";
import { getAllPosts, getReadingTimeMinutes } from "@/lib/blog";
import { formatDate } from "@/lib/date";
import Image from "next/image";
import Link from "next/link";

/** How many recent posts the landing page lists */
const RECENT_POSTS = 3;

export default function Home() {
    const posts = getAllPosts().slice(0, RECENT_POSTS);

    return (
        <>
            {/* Hero: who Gilles is, next to the projects drawn as a departure chart */}
            <section className="page grid items-center gap-10 pb-16 pt-10 sm:pt-16 lg:grid-cols-12 lg:gap-12 lg:pb-24">
                <div className="lg:col-span-7">
                    <h1 className="display text-[clamp(3.25rem,10.5vw,7.25rem)]">
                        I fly the Boeing 737 and build software for pilots.
                    </h1>
                    <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-ink-soft sm:text-xl">
                        First Officer at Luxair, based in Luxembourg. Between flights I co-founded Pilotflows and
                        build tools for pilots and flight crews.
                    </p>
                    <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-lg">
                        <Link href="/projects" className="text-link">
                            See the projects
                        </Link>
                        <Link href="/about" className="text-link">
                            Read about me
                        </Link>
                    </div>
                </div>
                <div className="lg:col-span-5">
                    <DepartureChart />
                </div>
            </section>

            {/* Projects index */}
            <section className="page" aria-labelledby="home-projects">
                <div className="flex items-baseline justify-between gap-4 border-b-[1.5px] border-ink pb-3">
                    <h2 id="home-projects" className="display text-4xl sm:text-5xl">
                        Projects
                    </h2>
                    <Link href="/projects" className="text-link">
                        All projects
                    </Link>
                </div>
                <ul>
                    {projects.map((project) => (
                        <li key={project.slug} className="border-b border-line">
                            <Link
                                href={`/projects#${project.slug}`}
                                className="group grid gap-x-8 gap-y-1 py-5 sm:grid-cols-12 sm:items-baseline sm:py-6"
                            >
                                <span className="display text-3xl transition-colors group-hover:text-route sm:col-span-4 sm:text-4xl">
                                    {project.shortName}
                                </span>
                                <span className="text-lg text-ink-soft sm:col-span-5">{project.tagline}</span>
                                <span className="figures text-sm text-ink-soft sm:col-span-3 sm:text-right">
                                    {project.position}
                                    {project.period && `, ${project.period.replace(" — ", " to ")}`}
                                </span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </section>

            <div className="page mt-20 grid gap-16 sm:mt-28 lg:grid-cols-12 lg:gap-12">
                {/* Recent writing */}
                <section className="lg:col-span-7" aria-labelledby="home-blog">
                    <div className="flex items-baseline justify-between gap-4 border-b-[1.5px] border-ink pb-3">
                        <h2 id="home-blog" className="display text-4xl sm:text-5xl">
                            From the blog
                        </h2>
                        <Link href="/blog" className="text-link">
                            All posts
                        </Link>
                    </div>
                    {posts.length === 0 ? (
                        <p className="py-6 text-ink-soft">Nothing published yet.</p>
                    ) : (
                        <ul>
                            {posts.map((post) => (
                                <li key={post.slug} className="border-b border-line py-6">
                                    <p className="figures text-sm text-ink-soft">
                                        {formatDate(post.date)}, {getReadingTimeMinutes(post.content)} min read
                                    </p>
                                    <h3 className="mt-1 text-2xl font-semibold leading-snug">
                                        <Link href={`/blog/${post.slug}`} className="transition-colors hover:text-route">
                                            {post.title}
                                        </Link>
                                    </h3>
                                    <p className="mt-2 max-w-[38rem] leading-relaxed text-ink-soft">
                                        {post.description}
                                    </p>
                                </li>
                            ))}
                        </ul>
                    )}
                </section>

                {/* About teaser */}
                <section className="lg:col-span-5" aria-labelledby="home-about">
                    <div className="border-b-[1.5px] border-ink pb-3">
                        <h2 id="home-about" className="display text-4xl sm:text-5xl">
                            About
                        </h2>
                    </div>
                    <div className="mt-6 flex gap-5">
                        <div className="relative h-28 w-28 shrink-0 overflow-hidden border border-ink">
                            <Image
                                src="/images/gillesheinesch.png"
                                alt={profile.name}
                                fill
                                sizes="112px"
                                className="object-cover object-[38%_30%]"
                            />
                        </div>
                        <div>
                            <p className="leading-relaxed text-ink-soft">
                                Line pilot since 2024, first on the Q400 and now on the 737. Founder since school.
                            </p>
                            <Link href="/about" className="text-link mt-3 inline-block">
                                Career and ventures
                            </Link>
                        </div>
                    </div>
                </section>
            </div>
        </>
    );
}
