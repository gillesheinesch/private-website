import { fireEvent, render, screen } from "@testing-library/react";
import { FlightLogTerminal } from "../flight-log-terminal";

const push = jest.fn();
jest.mock("next/navigation", () => ({ useRouter: () => ({ push }) }));

/** Type a command into the prompt and press Enter */
function type(command: string) {
    const input = screen.getByRole("textbox", { name: "Terminal command" });
    fireEvent.change(input, { target: { value: command } });
    fireEvent.submit(input.closest("form")!);
    return input;
}

const latestPost = { slug: "2026-02-09", title: "Launch of Pilotflows", date: "2026-02-09" };

describe("FlightLogTerminal", () => {
    it("renders whoami with the profile tagline", () => {
        render(<FlightLogTerminal />);
        expect(screen.getByText(/whoami/)).toBeInTheDocument();
        expect(screen.getByText("Airline pilot and software founder")).toBeInTheDocument();
    });

    it("renders home base", () => {
        render(<FlightLogTerminal />);
        expect(screen.getByText("ELLX")).toBeInTheDocument();
    });

    it("renders project titles from projects data", () => {
        render(<FlightLogTerminal />);
        expect(screen.getByText(/ls projects\//)).toBeInTheDocument();
        expect(screen.getByText("Pilotflows")).toBeInTheDocument();
        expect(screen.getByText("RosterX Web Application")).toBeInTheDocument();
    });

    it("links latest blog post when provided", () => {
        render(<FlightLogTerminal latestPost={latestPost} />);
        expect(screen.getByRole("link", { name: "Launch of Pilotflows" })).toHaveAttribute(
            "href",
            "/blog/2026-02-09",
        );
    });

    it("omits blog line without a post", () => {
        render(<FlightLogTerminal />);
        expect(screen.queryByText(/blog\.log/)).not.toBeInTheDocument();
    });

    it("has View projects link to /projects", () => {
        render(<FlightLogTerminal />);
        const link = screen.getByRole("link", { name: /View projects/i });
        expect(link).toHaveAttribute("href", "/projects");
    });

    it("links each project to its own page", () => {
        render(<FlightLogTerminal />);
        expect(screen.getByRole("link", { name: "Pilotflows" })).toHaveAttribute("href", "/projects/pilotflows");
    });

    describe("typed commands", () => {
        beforeEach(() => push.mockClear());

        it("lists the commands on help", () => {
            render(<FlightLogTerminal />);
            const input = type("help");
            expect(screen.getByText("what I'm working on this month")).toBeInTheDocument();
            expect(input).toHaveValue("");
        });

        it("prints the now lines", () => {
            render(<FlightLogTerminal />);
            type("now");
            expect(screen.getByText("December 2026")).toBeInTheDocument();
            expect(screen.getByText(/Flying the line/)).toBeInTheDocument();
        });

        it("shows only LinkedIn and GitHub on contact", () => {
            render(<FlightLogTerminal />);
            type("contact");
            expect(screen.getByRole("link", { name: /linkedin\.com/ })).toHaveAttribute(
                "href",
                "https://www.linkedin.com/in/gillesheinesch/",
            );
            expect(screen.getByRole("link", { name: /github\.com/ })).toBeInTheDocument();
            expect(screen.queryByText(/@/)).not.toBeInTheDocument();
        });

        it("lists recent posts on blog", () => {
            render(<FlightLogTerminal recentPosts={[latestPost]} />);
            type("blog");
            expect(screen.getByRole("link", { name: "Launch of Pilotflows" })).toBeInTheDocument();
        });

        it("opens a project page by name", () => {
            render(<FlightLogTerminal />);
            type("open roster");
            expect(push).toHaveBeenCalledWith("/projects/rosterx");
            expect(screen.getByText(/Opening RosterX Web Application/)).toBeInTheDocument();
        });

        it("opens a site page", () => {
            render(<FlightLogTerminal />);
            type("OPEN blog");
            expect(push).toHaveBeenCalledWith("/blog");
        });

        it("explains an unknown command without navigating", () => {
            render(<FlightLogTerminal />);
            type("takeoff");
            expect(screen.getByText(/Command not found: takeoff/)).toBeInTheDocument();
            expect(push).not.toHaveBeenCalled();
        });

        it("wipes the screen on clear", () => {
            render(<FlightLogTerminal />);
            type("help");
            type("clear");
            expect(screen.queryByText(/whoami/)).not.toBeInTheDocument();
            expect(screen.queryByText(/ls projects\//)).not.toBeInTheDocument();
            expect(screen.getByRole("textbox", { name: "Terminal command" })).toBeInTheDocument();
        });

        it("recalls the previous command with the up arrow", () => {
            render(<FlightLogTerminal />);
            const input = type("now");
            fireEvent.keyDown(input, { key: "ArrowUp" });
            expect(input).toHaveValue("now");
            fireEvent.keyDown(input, { key: "ArrowDown" });
            expect(input).toHaveValue("");
        });
    });
});
