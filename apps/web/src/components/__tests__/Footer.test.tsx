import { render, screen } from "@testing-library/react";
import Footer from "../Footer";

describe("Footer", () => {
  it("renders copyright and name", () => {
    render(<Footer />);
    expect(screen.getByText(new RegExp(`${new Date().getFullYear()} Gilles Heinesch`))).toBeInTheDocument();
  });

  it("contains link to home", () => {
    render(<Footer />);
    const link = screen.getByRole("link", { name: /Gilles Heinesch/i });
    expect(link).toHaveAttribute("href", "/");
  });

  it("links the main pages", () => {
    render(<Footer />);
    expect(screen.getByRole("link", { name: "Projects" })).toHaveAttribute("href", "/projects");
    expect(screen.getByRole("link", { name: "Blog" })).toHaveAttribute("href", "/blog");
    expect(screen.getByRole("link", { name: "About" })).toHaveAttribute("href", "/about");
  });

  it("links LinkedIn and GitHub profiles in a new tab", () => {
    render(<Footer />);
    expect(screen.getByRole("link", { name: "LinkedIn" })).toHaveAttribute("href", "https://www.linkedin.com/in/gillesheinesch/");
    const github = screen.getByRole("link", { name: "GitHub" });
    expect(github).toHaveAttribute("href", "https://github.com/gillesheinesch");
    expect(github).toHaveAttribute("target", "_blank");
  });
});
