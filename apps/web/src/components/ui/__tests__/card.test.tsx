import { render, screen } from "@testing-library/react";
import { Card, CardContent } from "../card";

describe("Card", () => {
    it("renders children", () => {
        render(<Card>Card content</Card>);
        expect(screen.getByText("Card content")).toBeInTheDocument();
    });

    it("merges custom className", () => {
        const { container } = render(<Card className="custom-class">Card</Card>);
        expect(container.firstChild).toHaveClass("custom-class");
    });

    it("CardContent renders children", () => {
        render(<CardContent>Content</CardContent>);
        expect(screen.getByText("Content")).toBeInTheDocument();
    });
});
