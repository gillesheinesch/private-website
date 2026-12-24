/**
 * Integration test: project detail pages rendered from real project data
 */
import { projects } from "@/data/projects";
import { render, screen } from "@testing-library/react";
import ProjectPage, { generateMetadata, generateStaticParams } from "../projects/[slug]/page";

jest.mock("next/navigation", () => ({
    notFound: () => {
        throw new Error("NEXT_NOT_FOUND");
    },
}));

const params = (slug: string) => ({ params: Promise.resolve({ slug }) });

describe("Project page (integration)", () => {
    it("generates one page per project", () => {
        expect(generateStaticParams()).toEqual(projects.map((project) => ({ slug: project.slug })));
    });

    it("tells the story in three parts", async () => {
        render(await ProjectPage(params("pilotflows")));
        expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Pilotflows");
        expect(screen.getByRole("heading", { level: 2, name: /The problem/ })).toBeInTheDocument();
        expect(screen.getByRole("heading", { level: 2, name: /What we built/ })).toBeInTheDocument();
        expect(screen.getByRole("heading", { level: 2, name: /What came of it/ })).toBeInTheDocument();
        expect(screen.getByText(/mass and balance sheet you could fill in/)).toBeInTheDocument();
    });

    it("says 'What I built' for a solo project", async () => {
        render(await ProjectPage(params("rosterx")));
        expect(screen.getByRole("heading", { level: 2, name: /What I built/ })).toBeInTheDocument();
    });

    it("links to the live site and to the other projects", async () => {
        render(await ProjectPage(params("rosterx")));
        expect(screen.getByRole("link", { name: /Visit icalweb\.heinesch\.com/ })).toHaveAttribute(
            "href",
            "https://icalweb.heinesch.com/",
        );
        const others = screen.getByRole("navigation", { name: "Other projects" });
        expect(others.querySelectorAll("a")).toHaveLength(projects.length - 1);
        expect(screen.getByRole("link", { name: /All projects/ })).toHaveAttribute("href", "/projects");
    });

    it("includes CreativeWork and breadcrumb structured data", async () => {
        const { container } = render(await ProjectPage(params("dahindo")));
        const jsonLd = container.querySelector('script[type="application/ld+json"]')?.textContent ?? "";
        expect(jsonLd).toContain('"@type":"CreativeWork"');
        expect(jsonLd).toContain("https://heinesch.com/projects/dahindo");
        expect(jsonLd).toContain('"@type":"BreadcrumbList"');
    });

    it("never names an aircraft type", async () => {
        for (const project of projects) {
            const { container, unmount } = render(await ProjectPage(params(project.slug)));
            expect(container).not.toHaveTextContent(/737|Boeing|Q400/);
            unmount();
        }
    });

    it("builds metadata with a canonical URL and the feed link", async () => {
        const metadata = await generateMetadata(params("rosterx"));
        expect(metadata.title).toBe("RosterX Web Application: Flight crew calendar parser");
        expect(metadata.description).toMatch(/roster PDF/);
        expect(metadata.alternates?.canonical).toBe("/projects/rosterx");
        expect(metadata.alternates?.types).toBeDefined();
    });

    it("returns a noindex title and a 404 for an unknown project", async () => {
        const metadata = await generateMetadata(params("nope"));
        expect(metadata.robots).toEqual({ index: false });
        await expect(ProjectPage(params("nope"))).rejects.toThrow("NEXT_NOT_FOUND");
    });
});
