/** Single source of truth for projects — used by Projects page and landing terminal */

export interface Project {
  /** URL segment of the project's own page (e.g. `/projects/pilotflows`) */
  slug: string;
  title: string;
  tagline: string;
  description: string;
  labels: string[];
  position: string;
  period: string;
  website: string;
  github: string;
  /** Optional hero screenshot under `public/` (e.g. `/images/projects/foo.jpg`) */
  image?: string;
  /** Pixel width and height of `image`, so the project page can show it uncropped */
  imageSize?: [number, number];
  /** "icon" renders the image as a centred app icon instead of a full-bleed screenshot */
  imageKind?: "screenshot" | "icon";
  /** One-sentence summary for search results and link previews on the project's own page */
  summary: string;
  /** The short story told on the project's own page */
  story: ProjectStory;
}

export interface ProjectStory {
  problem: string[];
  built: string[];
  outcome: string[];
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export const projects: Project[] = [
  {
    slug: "pilotflows",
    title: "Pilotflows",
    tagline: "Aviation management platform",
    description:
      "Complete aviation management platform for pilots, skydivers, flight schools, and aviation organizations. EASA & FAA compliant logbooks, aircraft management, and dropzone operations — one connected platform.",
    labels: ["Next.js", "React", "Aviation"],
    position: "Co-Founder",
    period: "Jan 2025 — Present",
    website: "https://pilotflows.com",
    github: "",
    image: "/images/projects/pilotflows-hero.jpg",
    imageSize: [1024, 485],
    summary:
      "How Pilotflows grew from a mass and balance sheet into one platform for pilot logbooks, flight schools, aircraft and dropzones.",
    story: {
      problem: [
        "Ted Staggs and I are both pilots, and we kept running into the same annoyances. Paper logbooks get lost or soaked. Digital ones often miss proper EASA and FAA currency tracking. Flight schools run student progress and scheduling across chat groups, shared calendars and folders of signed PDFs, and aircraft owners chase maintenance due dates by hand.",
        "The worst part was that none of these tools talk to each other. A student finishes a lesson and somebody still has to update the logbook. An aircraft gets booked and the maintenance reminders know nothing about it.",
      ],
      built: [
        "It started in early 2024 with a single tool: a mass and balance sheet you could fill in, print or save as a PDF. From there it grew into one connected platform with a pilot logbook that shows currency at a glance, a skydiving logbook, flight school tools where a lesson feeds straight into the student's logbook, aircraft management that ties scheduling to maintenance, and dropzone manifests with gear tracking and invoicing.",
        "Pilotflows runs on the web, iOS and Android, and we build it under TEGI, our company in Luxembourg.",
      ],
      outcome: [
        "Pilots, flight schools and dropzones used it on real work during a private beta from late 2025, and we launched publicly in February 2026. The mobile apps followed in 2026, along with Aeroflows, the iOS app for organizations.",
        "We are still shipping, and the product keeps changing with what pilots, instructors and dropzone managers tell us.",
      ],
    },
  },
  {
    slug: "freschkescht",
    title: "FrëschKëscht S.à r.l.",
    tagline: "Luxembourgish gift boxes",
    description:
      "Founded from a school project (Kontest 2020 winner). Curated gift boxes with 100% Luxembourgish products — from produce to Christmas boxes for companies and private customers.",
    labels: ["Odoo", "Business", "E-commerce"],
    position: "Co-Founder",
    period: "Oct 2019 — Jan 2025",
    website: "https://www.freschkescht.lu",
    github: "",
    image: "/images/projects/freschkescht-hero.jpg",
    imageSize: [1024, 682],
    summary:
      "FrëschKëscht started as a school project and became a Luxembourg company selling gift boxes filled with local products.",
    story: {
      problem: [
        "Luxembourg has plenty of good local producers, but buying from several of them at once was awkward. You had to know who they were and collect everything yourself. We wanted one box that did the choosing for you.",
      ],
      built: [
        "FrëschKëscht began in 2019 as a school project and won the Kontest in 2020. We started with boxes of 100% Luxembourgish produce, and in 2022 we moved to curated gift boxes for companies and private customers, Christmas boxes included.",
        "The shop and the orders ran on Odoo.",
      ],
      outcome: [
        "What began as a classroom exercise became a registered company that I helped run for more than five years, until January 2025.",
      ],
    },
  },
  {
    slug: "weconnect",
    title: "WeConnect S.à r.l.",
    tagline: "Student housing platform",
    description:
      "Platform connecting students seeking affordable housing with local hosts who have spare rooms, fostering meaningful intergenerational cohabitation and social support.",
    labels: ["Wordpress", "Business"],
    position: "Co-Founder",
    period: "Sep 2022 — Jan 2025",
    website: "https://www.weconnect.lu",
    github: "",
    image: "/images/projects/weconnect-hero.jpg",
    imageSize: [1024, 682],
    summary:
      "WeConnect matched students looking for an affordable room in Luxembourg with local hosts who had space to spare.",
    story: {
      problem: [
        "Affordable student housing is hard to find in Luxembourg. At the same time, many local residents live in homes with rooms they no longer use, and some of them would welcome company and a little help around the house.",
      ],
      built: [
        "WeConnect was a platform that brought the two together: students looking for a room, and hosts with a spare one. The idea was cohabitation between generations, where both sides get more than a rental contract out of it.",
        "I co-founded the company in 2022. The website ran on WordPress.",
      ],
      outcome: [
        "I was part of WeConnect as a co-founder until January 2025.",
      ],
    },
  },
  {
    slug: "dahindo",
    title: "Dahindo a.s.b.l.",
    tagline: "Fighting hunger, education access",
    description:
      "Nonprofit fighting hunger and improving education access for underprivileged communities in Indonesia. Fundraising, team building.",
    labels: ["Wordpress", "Non-profit"],
    position: "Co-Founder",
    period: "Oct 2022 — Present",
    website: "https://www.dahindo.com",
    github: "",
    image: "/images/projects/dahindo-hero.jpg",
    imageSize: [767, 1024],
    summary:
      "Dahindo is a nonprofit I co-founded that fights hunger and improves access to education for communities in Indonesia.",
    story: {
      problem: [
        "Hunger and missing access to education still hold back many communities in Indonesia.",
      ],
      built: [
        "Dahindo is a nonprofit association that fights hunger and improves access to education for underprivileged communities in Indonesia. I co-founded it in 2022. My part is fundraising and building the team.",
      ],
      outcome: [
        "Dahindo is still running today, and I am still part of it.",
      ],
    },
  },
  {
    slug: "rosterx",
    title: "RosterX Web Application",
    tagline: "Flight crew calendar parser",
    description:
      "Parses flight crew schedules into .ics files, allowing users to import their rosters into their preferred calendar application.",
    labels: ["React", "Tailwind CSS", "Node.js"],
    position: "Developer",
    period: "",
    website: "https://icalweb.heinesch.com/",
    github: "",
    image: "/images/projects/rosterx-icon.png",
    imageKind: "icon",
    summary:
      "RosterX turns an airline crew roster PDF into a calendar file, so flight crews see their duties in the calendar app they already use.",
    story: {
      problem: [
        "Airline crews get their roster as a PDF from the crew planning system. It is a fine document to read, but it is no use to a calendar. To see your duties next to the rest of your life, or to share them with family, you end up typing every flight in by hand each month.",
      ],
      built: [
        "RosterX is a small web app that does the typing for you. You drop the roster PDF onto the page and get back an .ics file that Apple Calendar, Google Calendar or Outlook can import.",
        "You can choose whether check-in times appear as their own events, whether you get alerts before a duty, and whether the flights of one duty are merged into a single entry. It reads Luxair and LOT rosters today, with airBaltic, GOL and Portugália in beta.",
      ],
      outcome: [
        "RosterX runs as a subscription for crew members. It now reads rosters from five airlines, three of them still in beta.",
      ],
    },
  },
];
