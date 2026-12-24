import { expect, test } from "@playwright/test";

test.describe("Home page", () => {
    test("loads and shows the introduction", async ({ page }) => {
        await page.goto("/");
        await expect(page.getByRole("heading", { level: 1 })).toContainText("Gilles Heinesch");
        await expect(page.getByText(/airline pilot from Luxembourg/)).toBeVisible();
        await expect(page.getByText(/const flight = code\.takeoff/)).toBeVisible();
    });

    test("has nav links", async ({ page }) => {
        await page.goto("/");
        const nav = page.getByRole("navigation", { name: "Main" });
        for (const name of ["Projects", "Blog", "About"]) {
            await expect(nav.getByRole("link", { name })).toBeVisible();
        }
    });

    test("terminal shows projects from data", async ({ page }) => {
        await page.goto("/");
        await expect(page.getByText(/ls projects\//)).toBeVisible();
        await expect(page.getByText("RosterX Web Application")).toBeVisible();
    });

    test("navigates to projects", async ({ page }) => {
        await page.goto("/");
        await page.getByRole("link", { name: "View projects" }).click();
        await expect(page).toHaveURL(/\/projects/);
        await expect(page.getByRole("heading", { level: 1 })).toContainText("Projects");
    });

    test("exposes SEO metadata and structured data", async ({ page }) => {
        await page.goto("/");
        await expect(page).toHaveTitle(/Gilles Heinesch \| Airline pilot/);
        await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://heinesch.com");
        await expect(page.locator('link[type="application/rss+xml"]')).toHaveAttribute("href", /feed\.xml/);
        const jsonLd = await page.locator('script[type="application/ld+json"]').first().textContent();
        expect(jsonLd).toContain('"@type":"Person"');
    });

    test("serves the RSS feed", async ({ request }) => {
        const res = await request.get("/feed.xml");
        expect(res.ok()).toBe(true);
        expect(await res.text()).toContain("<rss");
    });
});

test.describe("Home terminal", () => {
    test("answers typed commands", async ({ page }) => {
        await page.goto("/");
        const prompt = page.getByRole("textbox", { name: "Terminal command" });
        await prompt.fill("help");
        await prompt.press("Enter");
        await expect(page.getByText("what I'm working on this month")).toBeVisible();
        await prompt.fill("takeoff");
        await prompt.press("Enter");
        await expect(page.getByText(/Command not found: takeoff/)).toBeVisible();
    });

    test("opens a project page from the prompt", async ({ page }) => {
        await page.goto("/");
        const prompt = page.getByRole("textbox", { name: "Terminal command" });
        await prompt.fill("open rosterx");
        await prompt.press("Enter");
        await expect(page).toHaveURL(/\/projects\/rosterx$/);
        await expect(page.getByRole("heading", { level: 1 })).toContainText("RosterX");
    });

    test("shows the Now section", async ({ page }) => {
        await page.goto("/");
        await expect(page.getByRole("heading", { level: 2, name: "Now" })).toBeVisible();
    });
});
