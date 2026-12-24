/** Single source of truth for projects — used by Projects page and landing terminal */

export interface Project {
  /** URL fragment on the Projects page (e.g. `/projects#pilotflows`) */
  slug: string;
  title: string;
  /** Everyday name without the legal form — used where space is tight */
  shortName: string;
  tagline: string;
  description: string;
  labels: string[];
  position: string;
  period: string;
  website: string;
  github: string;
  /** Optional hero screenshot under `public/` (e.g. `/images/projects/foo.png`) */
  image?: string;
  /** Pixel size of `image` as [width, height] — lets the page reserve the right space */
  imageSize?: [number, number];
  /** "icon" renders the image as a centred app icon instead of a full-bleed screenshot */
  imageKind?: "screenshot" | "icon";
}

export const projects: Project[] = [
  {
    slug: "pilotflows",
    title: "Pilotflows",
    shortName: "Pilotflows",
    tagline: "Aviation management platform",
    description:
      "Complete aviation management platform for pilots, skydivers, flight schools, and aviation organizations. EASA & FAA compliant logbooks, aircraft management, and dropzone operations — one connected platform.",
    labels: ["Next.js", "React", "Aviation"],
    position: "Co-Founder",
    period: "Jan 2025 — Present",
    website: "https://pilotflows.com",
    github: "",
    image: "/images/projects/pilotflows-hero.png",
    imageSize: [1024, 485],
  },
  {
    slug: "freschkescht",
    title: "FrëschKëscht S.à r.l.",
    shortName: "FrëschKëscht",
    tagline: "Luxembourgish gift boxes",
    description:
      "Founded from a school project (Kontest 2020 winner). Curated gift boxes with 100% Luxembourgish products — from produce to Christmas boxes for companies and private customers.",
    labels: ["Odoo", "Business", "E-commerce"],
    position: "Co-Founder",
    period: "Oct 2019 — Jan 2025",
    website: "https://www.freschkescht.lu",
    github: "",
    image: "/images/projects/freschkescht-hero.png",
    imageSize: [1024, 682],
  },
  {
    slug: "weconnect",
    title: "WeConnect S.à r.l.",
    shortName: "WeConnect",
    tagline: "Student housing platform",
    description:
      "Platform connecting students seeking affordable housing with local hosts who have spare rooms, fostering meaningful intergenerational cohabitation and social support.",
    labels: ["Wordpress", "Business"],
    position: "Co-Founder",
    period: "Sep 2022 — Jan 2025",
    website: "https://www.weconnect.lu",
    github: "",
    image: "/images/projects/weconnect-hero.png",
    imageSize: [1024, 682],
  },
  {
    slug: "dahindo",
    title: "Dahindo a.s.b.l.",
    shortName: "Dahindo",
    tagline: "Fighting hunger, education access",
    description:
      "Nonprofit fighting hunger and improving education access for underprivileged communities in Indonesia. Fundraising, team building.",
    labels: ["Wordpress", "Non-profit"],
    position: "Co-Founder",
    period: "Oct 2022 — Present",
    website: "https://www.dahindo.com",
    github: "",
    image: "/images/projects/dahindo-hero.png",
    imageSize: [767, 1024],
  },
  {
    slug: "rosterx",
    title: "RosterX Web Application",
    shortName: "RosterX",
    tagline: "Flight crew calendar parser",
    description:
      "Parses flight crew schedules into .ics files, allowing users to import their rosters into their preferred calendar application.",
    labels: ["React", "Tailwind CSS", "Node.js"],
    position: "Developer",
    period: "",
    website: "https://icalweb.heinesch.com/",
    github: "",
    image: "/images/projects/rosterx-icon.png",
    imageSize: [400, 400],
    imageKind: "icon",
  },
];
