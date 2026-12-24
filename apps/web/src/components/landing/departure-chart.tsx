import { experience, profile } from "@/data/about";
import { projects } from "@/data/projects";
import Link from "next/link";

/** Current flying job = first experience entry whose role starts with "First Officer"/"Captain" */
const currentFlying = experience.find((e) => /^(First Officer|Captain)/.test(e.role) && e.period.includes("Present"));

/** Aircraft type from the role, e.g. "First Officer B737" → "Boeing 737" */
const aircraft = currentFlying?.role.match(/B(\d{3})/)?.[1];

/** Runway 06 at ELLX: the threshold the route leaves from, drawn on a 060° heading (up and to the right) */
const RUNWAY = { x: 62, y: 392, heading: 60 };

/** Where each project's fix sits on the plan view, first project nearest the runway */
const FIX_POSITIONS: [number, number][] = [
    [122, 318],
    [156, 252],
    [130, 186],
    [160, 120],
    [134, 54],
];

/** Smooth path through the runway end and every fix (Catmull-Rom converted to cubic Béziers) */
function routePath(points: [number, number][]): string {
    let d = `M ${points[0]![0]} ${points[0]![1]}`;
    for (let i = 0; i < points.length - 1; i++) {
        const p0 = points[Math.max(i - 1, 0)]!;
        const p1 = points[i]!;
        const p2 = points[i + 1]!;
        const p3 = points[Math.min(i + 2, points.length - 1)]!;
        const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
        const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
        d += ` C ${c1[0]!.toFixed(1)} ${c1[1]!.toFixed(1)}, ${c2[0]!.toFixed(1)} ${c2[1]!.toFixed(1)}, ${p2[0]} ${p2[1]}`;
    }
    return d;
}

/**
 * Landing-page figure: the projects drawn as a departure chart out of the home airport.
 * Each fix on the route is a project and links to it on the Projects page.
 */
export function DepartureChart() {
    const fixes = projects.slice(0, FIX_POSITIONS.length).map((project, i) => ({
        project,
        x: FIX_POSITIONS[i]![0],
        y: FIX_POSITIONS[i]![1],
    }));

    // Runway is 64 units long, centred on RUNWAY; the route starts at its far (departure) end
    const rad = ((90 - RUNWAY.heading) * Math.PI) / 180;
    const departureEnd: [number, number] = [RUNWAY.x + Math.cos(rad) * 32, RUNWAY.y - Math.sin(rad) * 32];
    const last = fixes[fixes.length - 1];
    const exit: [number, number] = last ? [last.x + 26, -6] : departureEnd;
    const route = routePath([departureEnd, ...fixes.map((f): [number, number] => [f.x, f.y]), exit]);

    const cells = [
        { label: "Base", value: `${profile.homeBase} ${profile.location}` },
        ...(aircraft ? [{ label: "Aircraft", value: `Boeing ${aircraft}` }] : []),
        ...(currentFlying ? [{ label: "Operator", value: currentFlying.company }] : []),
    ];

    return (
        <figure className="border-[1.5px] border-ink bg-sheet">
            <figcaption className="border-b-[1.5px] border-ink">
                <div className="flex items-baseline justify-between gap-4 px-4 py-3">
                    <p className="display text-2xl sm:text-[1.7rem]">Projects departure</p>
                    <p className="text-sm text-ink-soft">Not for navigation</p>
                </div>
                <dl className="grid grid-cols-3 border-t border-ink text-sm">
                    {cells.map((cell) => (
                        <div key={cell.label} className="border-l border-ink px-4 py-2 first:border-l-0">
                            <dt className="text-ink-soft">{cell.label}</dt>
                            <dd className="font-semibold">{cell.value}</dd>
                        </div>
                    ))}
                </dl>
            </figcaption>

            <svg
                viewBox="0 0 400 440"
                role="group"
                aria-label="Chart of a departure route from Luxembourg airport. Each point on the route is a project."
                className="block h-auto w-full"
            >
                {/* Terrain contours */}
                <g fill="none" stroke="var(--color-terrain)" strokeWidth="1.5" aria-hidden>
                    <path d="M -10 150 C 40 120, 70 170, 60 230 S 10 300, -10 290" />
                    <path d="M -10 185 C 20 170, 40 195, 34 232 S 8 268, -10 262" />
                    <path d="M 250 450 C 240 400, 290 360, 340 370 S 400 340, 410 300" />
                    <path d="M 290 450 C 286 420, 318 398, 350 404 S 396 384, 410 360" />
                    <path d="M 330 450 C 332 436, 352 428, 372 430 S 400 420, 410 410" />
                    <path d="M 300 -10 C 310 30, 350 40, 410 30" />
                </g>

                {/* Graticule: one parallel and one meridian near the airport */}
                <g stroke="var(--color-line)" strokeWidth="1" aria-hidden>
                    <line x1="0" y1="354" x2="400" y2="354" strokeDasharray="2 6" />
                    <line x1="40" y1="0" x2="40" y2="440" strokeDasharray="2 6" />
                </g>
                <g fill="var(--color-ink-soft)" fontSize="10" aria-hidden>
                    <text x="394" y="349" textAnchor="end">
                        N49°40′
                    </text>
                    <text x="46" y="14">E006°10′</text>
                </g>

                {/* North arrow */}
                <g transform="translate(362 76)" aria-hidden>
                    <circle r="20" fill="none" stroke="var(--color-chart)" strokeWidth="1" />
                    <path d="M 0 -28 L 6 6 L 0 1 L -6 6 Z" fill="var(--color-chart)" />
                    <text y="-33" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--color-chart)">
                        N
                    </text>
                </g>

                {/* Runway 06/24 */}
                <g transform={`translate(${RUNWAY.x} ${RUNWAY.y}) rotate(${RUNWAY.heading - 90})`} aria-hidden>
                    <rect x="-32" y="-4" width="64" height="8" fill="var(--color-ink)" />
                    <line x1="-26" y1="0" x2="26" y2="0" stroke="var(--color-sheet)" strokeWidth="1" strokeDasharray="5 4" />
                </g>
                <g fill="var(--color-ink)" aria-hidden>
                    <text x={RUNWAY.x + 14} y={RUNWAY.y + 22} fontSize="15" fontWeight="700">
                        {profile.homeBase}
                    </text>
                    <text x={RUNWAY.x + 14} y={RUNWAY.y + 36} fontSize="11" fill="var(--color-ink-soft)">
                        Runway 06
                    </text>
                </g>

                {/* Route */}
                <path
                    d={route}
                    pathLength={1}
                    fill="none"
                    stroke="var(--color-route)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    className="route-line"
                    aria-hidden
                />

                {/* Fixes: one per project */}
                {fixes.map(({ project, x, y }, i) => (
                    <Link
                        key={project.slug}
                        href={`/projects#${project.slug}`}
                        className="route-fix group"
                        style={{ animationDelay: `${0.55 + i * 0.4}s` }}
                    >
                        {/* Generous invisible hit area for touch */}
                        <rect x={x - 16} y={y - 22} width={270 - (x - 122)} height="44" fill="transparent" />
                        <path
                            d={`M ${x} ${y - 9} L ${x + 8.5} ${y + 6} H ${x - 8.5} Z`}
                            fill="var(--color-ink)"
                            stroke="var(--color-sheet)"
                            strokeWidth="2"
                            className="transition-colors group-hover:fill-route"
                        />
                        <text
                            x={x + 18}
                            y={y + 1}
                            fontSize="16"
                            fontWeight="700"
                            fill="var(--color-ink)"
                            className="transition-colors group-hover:fill-route"
                        >
                            {project.shortName}
                        </text>
                        <text x={x + 18} y={y + 16} fontSize="11.5" fill="var(--color-ink-soft)">
                            {project.tagline}
                        </text>
                    </Link>
                ))}
            </svg>
        </figure>
    );
}
