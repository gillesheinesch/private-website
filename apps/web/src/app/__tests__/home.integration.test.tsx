import { getAllPosts } from "@/lib/blog";
import { render, screen } from "@testing-library/react";
import HomePage from "../(home)/page";

jest.mock("next/navigation", () => ({ useRouter: () => ({ push: jest.fn() }) }));

describe("Home page (integration)", () => {
    it("renders hero name and monospace tag line", () => {
        render(<HomePage />);
        expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/Gilles Heinesch/);
        expect(screen.getByText(/Airline pilot · Software for pilots/)).toBeInTheDocument();
    });

    it("does not name an aircraft type", () => {
        const { container } = render(<HomePage />);
        expect(container).not.toHaveTextContent(/737|Boeing/);
    });

    it("renders typing line const flight = code.takeoff()", () => {
        render(<HomePage />);
        expect(screen.getByText(/const flight = code\.takeoff\(\)/)).toBeInTheDocument();
    });

    it("renders Projects, Blog, About links", () => {
        render(<HomePage />);
        expect(screen.getByRole("link", { name: /^projects$/i })).toBeInTheDocument();
        expect(screen.getByRole("link", { name: /^blog$/i })).toBeInTheDocument();
        expect(screen.getByRole("link", { name: /^about$/i })).toBeInTheDocument();
    });

    it("renders flight log with projects and latest blog post", () => {
        render(<HomePage />);
        expect(screen.getByText("Pilotflows")).toBeInTheDocument();
        expect(screen.getByText("RosterX Web Application")).toBeInTheDocument();
        const [latest] = getAllPosts();
        expect(screen.getByRole("link", { name: latest!.title })).toHaveAttribute("href", `/blog/${latest!.slug}`);
    });

    it("renders the Now section", () => {
        render(<HomePage />);
        expect(screen.getByRole("heading", { level: 2, name: "Now" })).toBeInTheDocument();
        expect(screen.getByText(/Flying the line/)).toBeInTheDocument();
    });
});
