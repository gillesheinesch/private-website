"use client";

import { profile } from "@/data/about";
import { motion } from "framer-motion";
import Image from "next/image";
import type { CSSProperties } from "react";

/** Main headline uses the site body font (Geist Sans), not the terminal block below. */
const DISPLAY_NAME = profile.name;

/** Fake "shell" lines, typed out one after the other. Monospace only here to keep the aviation × code vibe. */
const CODE_LINES = ["const flight = code.takeoff();", "// Airline pilot · Software for pilots"];

/** Typing starts once the photo and name have settled; each character takes TYPE_SPEED_S */
const TYPE_START_S = 0.7;
const TYPE_SPEED_S = 0.045;
const LINE_PAUSE_S = 0.35;

/** Start time and duration of each line's typing animation, so the lines type in sequence */
const LINE_TIMINGS = CODE_LINES.reduce<{ delay: number; duration: number }[]>((acc, line) => {
    const prev = acc[acc.length - 1];
    const delay = prev ? prev.delay + prev.duration + LINE_PAUSE_S : TYPE_START_S;
    return [...acc, { delay, duration: line.length * TYPE_SPEED_S }];
}, []);

export function TypingHero() {
    return (
        <div className="flex flex-col items-center gap-3 text-center sm:gap-5">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="relative h-24 w-24 overflow-hidden rounded-full ring-2 ring-cyan-500/40 ring-offset-4 ring-offset-zinc-950 sm:h-28 sm:w-28"
            >
                <Image
                    src="/images/gillesheinesch.png"
                    alt={profile.name}
                    fill
                    sizes="112px"
                    priority
                    className="object-cover object-[35%_30%]"
                />
            </motion.div>

            <motion.h1
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="text-4xl font-semibold tracking-tight text-zinc-50 sm:text-5xl md:text-6xl"
            >
                {DISPLAY_NAME}
            </motion.h1>

            {/* The full text is always in the HTML (for search engines and screen readers); CSS reveals it per character */}
            <div className="font-mono text-sm leading-relaxed text-zinc-200 sm:text-lg md:text-xl">
                {CODE_LINES.map((line, i) => (
                    <div key={line} className="flex items-center justify-center gap-2">
                        <span
                            className="code-prompt text-cyan-500"
                            style={{ animationDelay: `${LINE_TIMINGS[i]!.delay}s` }}
                        >
                            &gt;
                        </span>
                        <span
                            className={i === CODE_LINES.length - 1 ? "typed-line typed-line-last" : "typed-line"}
                            style={
                                {
                                    "--chars": line.length,
                                    animationDuration: `${LINE_TIMINGS[i]!.duration}s, 0.8s`,
                                    animationDelay: `${LINE_TIMINGS[i]!.delay}s, ${LINE_TIMINGS[i]!.delay}s`,
                                } as CSSProperties
                            }
                        >
                            {line}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}
