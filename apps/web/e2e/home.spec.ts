import { expect, test } from "@playwright/test";

test.describe("Home page", () => {
    test("loads and shows the introduction", async ({ page }) => {
        await page.goto("/");
        await expect(page.getByRole("heading", { level: 1 })).toContainText("Gilles Heinesch");
        await expect(page.getByText(/airline pilot from Luxembourg/)).toBeVisible();
    });

    test("has nav links", async ({ page }) => {
        await page.goto("/");
        const nav = page.getByRole("navigation", { name: "Main" });
        for (const name of ["Projects", "Blog", "About"]) {
            await expect(nav.getByRole("link", { name })).toBeVisible();
        }
    });

    test("project links jump to the project on the projects page", async ({ page }) => {
        await page.goto("/");
        await page.getByRole("region", { name: "Projects" }).getByRole("link", { name: "RosterX" }).click();
        await expect(page).toHaveURL(/\/projects#rosterx/);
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
