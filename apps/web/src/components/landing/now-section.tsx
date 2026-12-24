import { formatNowMonth, now } from "@/data/now";

/** "Now" — a few lines on what Gilles is working on this month, edited in `src/data/now.ts` */
export function NowSection() {
    return (
        <section id="now" aria-labelledby="now-heading" className="container mx-auto max-w-3xl scroll-mt-20 px-0 sm:px-4">
            <div className="flex items-baseline justify-between gap-4 border-b border-zinc-800 pb-3">
                <h2 id="now-heading" className="font-mono text-lg font-semibold text-zinc-100">
                    Now
                </h2>
                <time dateTime={now.updated} className="font-mono text-xs text-zinc-500">
                    {formatNowMonth(now.updated)}
                </time>
            </div>
            <ul className="mt-4 space-y-3">
                {now.items.map((item) => (
                    <li key={item} className="flex gap-3 text-base leading-relaxed text-zinc-300">
                        <span aria-hidden className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400/80" />
                        {item}
                    </li>
                ))}
            </ul>
        </section>
    );
}
