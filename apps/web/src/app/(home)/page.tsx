import { CockpitGrid } from "@/components/landing/cockpit-grid";
import { ContrailBg } from "@/components/landing/contrail-bg";
import { FlightLogTerminal } from "@/components/landing/flight-log-terminal";
import { Hero } from "@/components/landing/hero";
import { NowSection } from "@/components/landing/now-section";
import { getAllPosts } from "@/lib/blog";

export default function Home() {
    const recentPosts = getAllPosts()
        .slice(0, 3)
        .map((post) => ({ slug: post.slug, title: post.title, date: post.date }));
    const latestPost = recentPosts[0] ?? null;

    return (
        <div className="landing-noise relative min-h-[calc(100vh-8rem)] overflow-hidden">
            <CockpitGrid />
            <ContrailBg />

            <Hero />

            {/* Terminal — synced from profile, projects and blog data, and it takes typed commands */}
            <section className="relative px-4 pb-12 sm:px-6 sm:pb-16 lg:px-8">
                <FlightLogTerminal latestPost={latestPost} recentPosts={recentPosts} />
            </section>

            <div className="relative px-4 pb-16 sm:px-6 sm:pb-24 lg:px-8">
                <NowSection />
            </div>
        </div>
    );
}
