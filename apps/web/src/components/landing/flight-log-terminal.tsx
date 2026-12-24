"use client";

import { Card, CardContent } from "@/components/ui/card";
import { profile } from "@/data/about";
import { formatNowMonth, now } from "@/data/now";
import { projects } from "@/data/projects";
import { motion, type Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from "react";

export interface LatestPost {
    slug: string;
    title: string;
    date: string;
}

interface Block {
    command: string;
    output: ReactNode[];
}

interface Entry extends Block {
    id: number;
}

const LINK_CLASS =
    "text-emerald-400 underline-offset-4 hover:text-emerald-300 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded";

/** Pages a visitor can jump to with `open <name>` */
const PAGES: Record<string, string> = { home: "/", projects: "/projects", blog: "/blog", about: "/about" };

const HELP: [string, string][] = [
    ["whoami", "who this is"],
    ["projects", "what I've built"],
    ["open <name>", "open a project, e.g. open rosterx"],
    ["blog", "latest posts"],
    ["now", "what I'm working on this month"],
    ["contact", "where to find me"],
    ["clear", "clear the screen"],
];

function projectLines(): ReactNode[] {
    return projects.map((project) => (
        <>
            <Link href={`/projects/${project.slug}`} className={LINK_CLASS}>
                {project.title}
            </Link>{" "}
            · {project.tagline}
        </>
    ));
}

function postLine(post: LatestPost): ReactNode {
    return (
        <>
            <span className="text-zinc-500">{post.date}</span>{" "}
            <Link href={`/blog/${post.slug}`} className={LINK_CLASS}>
                {post.title}
            </Link>
        </>
    );
}

/** The lines printed when the terminal first appears */
function buildBlocks(latestPost: LatestPost | null): Block[] {
    const blocks: Block[] = [
        { command: "whoami", output: [<span key="tagline" className="text-emerald-400">{profile.tagline}</span>] },
        {
            command: "cat base.txt",
            output: [
                <>
                    <span className="text-emerald-400">{profile.homeBase}</span> · {profile.location}
                </>,
            ],
        },
        { command: "ls projects/", output: projectLines() },
    ];

    if (latestPost) {
        blocks.push({ command: "tail -1 blog.log", output: [postLine(latestPost)] });
    }

    return blocks;
}

/** Find a project by slug or by the start of its title, so `open roster` works too */
function findProject(name: string) {
    return projects.find((project) => project.slug === name || project.title.toLowerCase().startsWith(name));
}

/**
 * Answer a typed command. Returns the lines to print, plus a path when the command opens a page.
 * `clear` is handled by the component because it wipes the screen instead of printing.
 */
export function runCommand(input: string, posts: LatestPost[]): { output: ReactNode[]; navigate?: string } {
    const [name = "", ...args] = input.trim().toLowerCase().split(/\s+/);
    const arg = args.join(" ");

    switch (name) {
        case "help":
        case "?":
            return {
                output: HELP.map(([command, description]) => (
                    <span key={command} className="grid grid-cols-[6.5rem_1fr] gap-x-2 sm:grid-cols-[8rem_1fr]">
                        <span className="text-emerald-400">{command}</span>
                        <span>{description}</span>
                    </span>
                )),
            };
        case "whoami":
            return {
                output: [
                    <span key="tagline" className="text-emerald-400">
                        {profile.tagline}
                    </span>,
                    profile.bio,
                ],
            };
        case "about":
            return {
                output: [
                    profile.bio,
                    <Link key="about" href="/about" className={LINK_CLASS}>
                        Read more on the about page
                    </Link>,
                ],
            };
        case "projects":
        case "ls":
            return { output: [...projectLines(), "Type open and a name to read the story, e.g. open pilotflows"] };
        case "blog":
            return { output: posts.length > 0 ? posts.map(postLine) : ["No posts yet."] };
        case "now":
            return {
                output: [
                    <span key="month" className="text-zinc-500">
                        {formatNowMonth(now.updated)}
                    </span>,
                    ...now.items,
                ],
            };
        case "contact":
            return {
                output: [
                    <>
                        LinkedIn{" "}
                        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
                            linkedin.com/in/gillesheinesch
                        </a>
                    </>,
                    <>
                        GitHub{" "}
                        <a href={profile.github} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
                            github.com/gillesheinesch
                        </a>
                    </>,
                ],
            };
        case "open":
        case "cd": {
            if (!arg) return { output: ["Open what? Try open pilotflows, or open blog."] };
            const target = arg.replace(/^projects\//, "").replace(/\/$/, "");
            if (PAGES[target]) return { output: [`Opening ${target}…`], navigate: PAGES[target] };
            const project = findProject(target);
            if (project) return { output: [`Opening ${project.title}…`], navigate: `/projects/${project.slug}` };
            return { output: [`Nothing here is called "${arg}". Type projects to see the list.`] };
        }
        case "sudo":
            return { output: ["Permission denied. The captain has the controls."] };
        default:
            return { output: [`Command not found: ${name}. Type help to see what works.`] };
    }
}

/** The card fades up once it scrolls into view, then its lines print one after another */
const CARD: Variants = {
    hidden: { opacity: 0, y: 24 },
    shown: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1], staggerChildren: 0.09, delayChildren: 0.25 },
    },
};

const LINE: Variants = {
    hidden: { opacity: 0, x: -8 },
    shown: { opacity: 1, x: 0, transition: { duration: 0.3 } },
};

/** Keep the screen from growing without end */
const MAX_ENTRIES = 12;

/**
 * Terminal-style flight log. It prints a summary from profile, project and blog data,
 * then takes typed commands (`help` lists them).
 */
export function FlightLogTerminal({
    latestPost = null,
    recentPosts,
}: {
    latestPost?: LatestPost | null;
    recentPosts?: LatestPost[];
}) {
    const router = useRouter();
    const inputRef = useRef<HTMLInputElement>(null);
    const nextId = useRef(0);
    const [value, setValue] = useState("");
    const [entries, setEntries] = useState<Entry[]>([]);
    const [cleared, setCleared] = useState(false);
    const [history, setHistory] = useState<string[]>([]);
    const [historyIndex, setHistoryIndex] = useState<number | null>(null);

    const blocks = cleared ? [] : buildBlocks(latestPost);
    const posts = recentPosts ?? (latestPost ? [latestPost] : []);

    function submit(event: FormEvent) {
        event.preventDefault();
        const input = value.trim();
        setValue("");
        setHistoryIndex(null);
        if (!input) return;
        setHistory((previous) => [...previous, input]);

        if (input.toLowerCase() === "clear") {
            setCleared(true);
            setEntries([]);
            return;
        }

        const { output, navigate } = runCommand(input, posts);
        setEntries((previous) => [...previous, { id: nextId.current++, command: input, output }].slice(-MAX_ENTRIES));
        if (navigate) router.push(navigate);
    }

    /** Arrow keys walk back and forth through earlier commands, as in a real shell */
    function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
        if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
        if (history.length === 0) return;
        event.preventDefault();
        const last = history.length - 1;
        const index =
            event.key === "ArrowUp"
                ? Math.max(0, (historyIndex ?? history.length) - 1)
                : Math.min(history.length, (historyIndex ?? last) + 1);
        setHistoryIndex(index > last ? null : index);
        setValue(index > last ? "" : history[index]!);
    }

    return (
        <motion.div
            initial="hidden"
            whileInView="shown"
            viewport={{ once: true, margin: "-80px" }}
            variants={CARD}
            className="container mx-auto max-w-3xl px-0 sm:px-4"
        >
            <Card className="group overflow-hidden border-zinc-800 bg-zinc-900/80 backdrop-blur-sm transition-all duration-300 focus-within:border-cyan-500/40 hover:border-cyan-500/20 focus-within:hover:border-cyan-500/40">
                <div className="flex items-center justify-between border-b border-zinc-800 bg-zinc-900/90 px-3 py-2.5 sm:px-4">
                    <div className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-red-500/80" />
                        <span className="h-2 w-2 rounded-full bg-amber-500/80" />
                        <span className="h-2 w-2 rounded-full bg-emerald-500/80" />
                        <span className="ml-2 font-mono text-xs text-zinc-500">flight-log --recent</span>
                    </div>
                    <Link
                        href="/projects"
                        className="flex min-h-[44px] min-w-[44px] items-center justify-center gap-1 text-xs font-medium text-cyan-500/80 transition-colors hover:text-cyan-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-inset rounded sm:min-h-0 sm:min-w-0"
                    >
                        View projects <ArrowRight className="h-3 w-3" />
                    </Link>
                </div>
                {/* A click anywhere on the screen puts the cursor in the prompt, unless the visitor is selecting text or following a link */}
                <CardContent
                    className="cursor-text p-3 font-mono text-xs sm:p-4 sm:text-sm"
                    onClick={(event) => {
                        if ((event.target as HTMLElement).closest("a")) return;
                        if (window.getSelection()?.toString()) return;
                        inputRef.current?.focus({ preventScroll: true });
                    }}
                >
                    <div className="space-y-3">
                        {blocks.map((block) => (
                            <div key={block.command} className="space-y-1">
                                <motion.p variants={LINE}>
                                    <span className="text-cyan-400">$</span> {block.command}
                                </motion.p>
                                {block.output.map((out, i) => (
                                    <motion.p key={i} variants={LINE} className="text-zinc-400">
                                        {out}
                                    </motion.p>
                                ))}
                            </div>
                        ))}
                        <div aria-live="polite" className="space-y-3 empty:hidden">
                            {entries.map((entry) => (
                                <motion.div
                                    key={entry.id}
                                    initial={{ opacity: 0, y: 4 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.2 }}
                                    className="space-y-1"
                                >
                                    <p>
                                        <span className="text-cyan-400">$</span> {entry.command}
                                    </p>
                                    {entry.output.map((out, i) => (
                                        <p key={i} className="text-zinc-400">
                                            {out}
                                        </p>
                                    ))}
                                </motion.div>
                            ))}
                        </div>
                        <motion.form variants={LINE} onSubmit={submit} className="flex items-center gap-[1ch]">
                            <span aria-hidden className="text-cyan-400">
                                $
                            </span>
                            {/* 16px on phones so iOS does not zoom the page when the field takes focus */}
                            <input
                                ref={inputRef}
                                value={value}
                                onChange={(event) => setValue(event.target.value)}
                                onKeyDown={onKeyDown}
                                aria-label="Terminal command"
                                placeholder="type help and press Enter"
                                autoComplete="off"
                                autoCapitalize="none"
                                autoCorrect="off"
                                spellCheck={false}
                                enterKeyHint="go"
                                maxLength={60}
                                className="min-w-0 flex-1 bg-transparent font-mono text-base text-zinc-100 caret-cyan-400 outline-none placeholder:text-zinc-600 sm:text-sm"
                            />
                        </motion.form>
                    </div>
                </CardContent>
            </Card>
        </motion.div>
    );
}
