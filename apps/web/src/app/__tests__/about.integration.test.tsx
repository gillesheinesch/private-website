import { render, screen } from "@testing-library/react";
import AboutPage from "../about/page";

describe("About page (integration)", () => {
  it("renders profile name", () => {
    render(<AboutPage />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Gilles Heinesch"
    );
  });

  it("renders experience section", () => {
    render(<AboutPage />);
    expect(screen.getByText(/Experience/)).toBeInTheDocument();
    expect(screen.getAllByText(/Luxair/).length).toBeGreaterThan(0);
    expect(screen.getByText(/Airline pilot and software founder/)).toBeInTheDocument();
  });

  it("groups experience into Flying, Ventures and Earlier", () => {
    render(<AboutPage />);
    for (const label of ["Flying", "Ventures", "Earlier"]) {
      expect(screen.getByRole("heading", { level: 3, name: label })).toBeInTheDocument();
    }
    expect(screen.getByText(/GT FIDUCIAIRES/)).toBeInTheDocument();
  });

  it("does not name an aircraft type", () => {
    const { container } = render(<AboutPage />);
    expect(container).not.toHaveTextContent(/737|Boeing|Q400/);
  });

  it("has LinkedIn link", () => {
    render(<AboutPage />);
    const link = screen.getByRole("link", { name: /View LinkedIn/i });
    expect(link).toHaveAttribute("href", "https://www.linkedin.com/in/gillesheinesch/");
  });
});
