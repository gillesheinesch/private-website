import { profile } from "@/data/about";
import { projects } from "@/data/projects";
import { getAllPosts } from "@/lib/blog";
import { formatDate } from "@/lib/date";
import Image from "next/image";
import Link from "next/link";

/** How many recent posts the home page lists */
const RECENT_POSTS = 5;

export default function Home() {
    const posts = getAllPosts().slice(0, RECENT_POSTS);

    return (
        <div className="page pt-6 sm:pt-10">
            <Image
                src="/images/gillesheinesch.png"
                alt="Gilles Heinesch speaking on stage with a microphone"
                width={908}
                height={580}
                priority
                sizes="(max-width: 736px) 100vw, 696px"
                className="aspect-[16/9] w-full rounded-md object-cover object-[45%_35%]"
            />

            <h1 className="mt-8 text-4xl font-semibold leading-tight sm:text-5xl">Gilles Heinesch</h1>
            <div className="mt-5 space-y-4 text-xl leading-relaxed sm:text-[1.35rem] sm:leading-relaxed">
                <p>
                    Hi, I&apos;m Gilles. I&apos;m an airline pilot from Luxembourg, and when I&apos;m not flying I
                    build software for pilots and flight crews.
                </p>
                <p>
                    Right now most of that time goes into{" "}
                    <Link href="/projects#pilotflows" className="link">
                        Pilotflows
                    </Link>
                    , which I co-founded in 2025. Before that I co-founded{" "}
                    <Link href="/projects#freschkescht" className="link">
                        FrëschKëscht
                    </Link>
                    ,{" "}
                    <Link href="/projects#weconnect" className="link">
                        WeConnect
                    </Link>{" "}
                    and{" "}
                    <Link href="/projects#dahindo" className="link">
                        Dahindo
                    </Link>
                    . You can read{" "}
                    <Link href="/about" className="link">
                        more about me
                    </Link>{" "}
                    or find me on{" "}
                    <a href={profile.linkedin} target="_blank" rel="me noopener noreferrer" className="link">
                        LinkedIn
                    </a>
                    .
                </p>
            </div>

            <section className="mt-16" aria-labelledby="home-projects">
                <h2 id="home-projects" className="text-2xl font-semibold">
                    Projects
                </h2>
                <ul className="mt-3">
                    {projects.map((project) => (
                        <li key={project.slug} className="border-b border-rule py-3 last:border-0">
                            <Link href={`/projects#${project.slug}`} className="link text-lg font-semibold">
                                {project.shortName}
                            </Link>
                            <span className="text-muted">
                                {" "}
                                {project.tagline}
                                {project.period && (
                                    <span className="figures">, {project.period.replace(" — ", " to ").replace("Present", "present")}</span>
                                )}
                            </span>
                        </li>
                    ))}
                </ul>
                <p className="mt-3">
                    <Link href="/projects" className="link">
                        More about each project
                    </Link>
                </p>
            </section>

            <section className="mt-14" aria-labelledby="home-blog">
                <h2 id="home-blog" className="text-2xl font-semibold">
                    Blog
                </h2>
                {posts.length === 0 ? (
                    <p className="mt-3 text-muted">Nothing published yet.</p>
                ) : (
                    <ul className="mt-3">
                        {posts.map((post) => (
                            <li key={post.slug} className="border-b border-rule py-3 last:border-0">
                                <Link href={`/blog/${post.slug}`} className="link text-lg font-semibold">
                                    {post.title}
                                </Link>
                                <span className="text-muted">
                                    {" "}
                                    {post.description}{" "}
                                    <time dateTime={post.date} className="figures whitespace-nowrap">
                                        ({formatDate(post.date)})
                                    </time>
                                </span>
                            </li>
                        ))}
                    </ul>
                )}
                <p className="mt-3">
                    <Link href="/blog" className="link">
                        All posts
                    </Link>
                </p>
            </section>
        </div>
    );
}
