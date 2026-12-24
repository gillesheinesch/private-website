import { render, screen, within } from "@testing-library/react";
import HomePage from "../(home)/page";

describe("Home page (integration)", () => {
    it("renders the headline and intro", () => {
        render(<HomePage />);
        expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
            "I fly the Boeing 737 and build software for pilots.",
        );
        expect(screen.getByText(/First Officer at Luxair/)).toBeInTheDocument();
    });

    it("links to projects and about from the hero", () => {
        render(<HomePage />);
        expect(screen.getByRole("link", { name: "See the projects" })).toHaveAttribute("href", "/projects");
        expect(screen.getByRole("link", { name: "Read about me" })).toHaveAttribute("href", "/about");
    });

    it("lists every project with a link to its section on the Projects page", () => {
        render(<HomePage />);
        const section = screen.getByRole("region", { name: "Projects" });
        expect(within(section).getByRole("link", { name: /Pilotflows/ })).toHaveAttribute(
            "href",
            "/projects#pilotflows",
        );
        expect(within(section).getByRole("link", { name: /RosterX/ })).toHaveAttribute("href", "/projects#rosterx");
        expect(within(section).getAllByRole("listitem")).toHaveLength(5);
    });

    it("shows the latest blog post", () => {
        render(<HomePage />);
        expect(screen.getByRole("link", { name: "Launch of Pilotflows" })).toHaveAttribute(
            "href",
            "/blog/2026-02-09",
        );
    });

    it("renders the profile photo in the about teaser", () => {
        render(<HomePage />);
        expect(screen.getByRole("img", { name: "Gilles Heinesch" })).toBeInTheDocument();
    });
});
