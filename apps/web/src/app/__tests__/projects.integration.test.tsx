import { render, screen } from "@testing-library/react";
import ProjectsPage from "../projects/page";

describe("Projects page (integration)", () => {
  it("renders projects heading", () => {
    render(<ProjectsPage />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Projects");
  });

  it("renders preview images when configured", () => {
    render(<ProjectsPage />);
    expect(screen.getByRole("img", { name: /Pilotflows product preview/i })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: /FrëschKëscht S\.à r\.l\. product preview/i })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: /WeConnect S\.à r\.l\. product preview/i })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: /Dahindo a\.s\.b\.l\. product preview/i })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: /RosterX Web Application app icon/i })).toBeInTheDocument();
  });

  it("renders project cards", () => {
    render(<ProjectsPage />);
    expect(screen.getByText("Pilotflows")).toBeInTheDocument();
    expect(screen.getByText("FrëschKëscht S.à r.l.")).toBeInTheDocument();
    expect(screen.getByText("RosterX Web Application")).toBeInTheDocument();
  });

  it("links each card to the project's own page", () => {
    render(<ProjectsPage />);
    expect(screen.getByRole("link", { name: "Pilotflows" })).toHaveAttribute("href", "/projects/pilotflows");
    expect(screen.getByRole("link", { name: "Read the story of RosterX Web Application" })).toHaveAttribute(
      "href",
      "/projects/rosterx",
    );
  });
});
