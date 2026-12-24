import { projects } from "@/data/projects";
import { render, screen } from "@testing-library/react";
import { DepartureChart } from "../departure-chart";

describe("DepartureChart", () => {
    it("shows base, aircraft and operator from the profile data", () => {
        render(<DepartureChart />);
        expect(screen.getByText("ELLX Luxembourg")).toBeInTheDocument();
        expect(screen.getByText("Boeing 737")).toBeInTheDocument();
        expect(screen.getByText("Luxair")).toBeInTheDocument();
    });

    it("draws one linked fix per project", () => {
        render(<DepartureChart />);
        for (const project of projects) {
            const link = screen.getByRole("link", { name: new RegExp(project.shortName) });
            expect(link).toHaveAttribute("href", `/projects#${project.slug}`);
        }
    });

    it("draws the route line", () => {
        const { container } = render(<DepartureChart />);
        expect(container.querySelector("path.route-line")).toBeInTheDocument();
    });
});
