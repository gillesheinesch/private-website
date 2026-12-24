import { render, screen } from "@testing-library/react";
import { TypingHero } from "../typing-hero";

describe("TypingHero", () => {
    it("renders name heading and both monospace code lines", () => {
        render(<TypingHero />);
        expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Gilles Heinesch");
        expect(screen.getByText(/const flight = code\.takeoff\(\)/)).toBeInTheDocument();
        expect(screen.getByText(/Airline pilot · Software for pilots/)).toBeInTheDocument();
    });

    it("renders profile photo", () => {
        render(<TypingHero />);
        expect(screen.getByRole("img", { name: "Gilles Heinesch" })).toBeInTheDocument();
    });

    // Shell prefixes use text-cyan-500 (one per CODE_LINES row).
    it("renders > prefix for each code line", () => {
        const { container } = render(<TypingHero />);
        const prefixes = container.querySelectorAll(".font-mono .text-cyan-500");
        expect(prefixes.length).toBe(2);
    });
});
