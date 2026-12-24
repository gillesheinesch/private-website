import { render, screen, within } from "@testing-library/react";
import HomePage from "../(home)/page";

describe("Home page (integration)", () => {
    it("uses the name as the main heading and introduces Gilles as a pilot", () => {
        render(<HomePage />);
        expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Gilles Heinesch");
        expect(screen.getByText(/airline pilot from Luxembourg/)).toBeInTheDocument();
    });

    it("does not name an aircraft type", () => {
        const { container } = render(<HomePage />);
        expect(container).not.toHaveTextContent(/737|Boeing/);
    });

    it("renders the profile photo with descriptive alt text", () => {
        render(<HomePage />);
        expect(screen.getByRole("img", { name: /Gilles Heinesch/ })).toBeInTheDocument();
    });

    it("lists every project with a link to its section on the Projects page", () => {
        render(<HomePage />);
        const section = screen.getByRole("region", { name: "Projects" });
        expect(within(section).getByRole("link", { name: "Pilotflows" })).toHaveAttribute(
            "href",
            "/projects#pilotflows",
        );
        expect(within(section).getByRole("link", { name: "RosterX" })).toHaveAttribute("href", "/projects#rosterx");
        expect(within(section).getAllByRole("listitem")).toHaveLength(5);
    });

    it("shows the latest blog post", () => {
        render(<HomePage />);
        expect(screen.getByRole("link", { name: "Launch of Pilotflows" })).toHaveAttribute(
            "href",
            "/blog/2026-02-09",
        );
    });
});
