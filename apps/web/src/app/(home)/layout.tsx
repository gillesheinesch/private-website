import { FEED_ALTERNATES } from "@/lib/site";
import type { Metadata } from "next";

/** Home page SEO: canonical URL for the root (title and description come from the root layout) */
export const metadata: Metadata = {
    alternates: { canonical: "/", types: FEED_ALTERNATES },
};

export default function HomeLayout({ children }: { children: React.ReactNode }) {
    return children;
}
