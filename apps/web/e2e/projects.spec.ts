import { expect, test } from "@playwright/test";

test.describe("Project pages", () => {
    test("a card leads to the project's own page", async ({ page }) => {
        await page.goto("/projects");
        await page.getByRole("link", { name: "Read the story of Pilotflows" }).click();
        await expect(page).toHaveURL(/\/projects\/pilotflows$/);
        await expect(page.getByRole("heading", { level: 1 })).toContainText("Pilotflows");
        await expect(page.getByRole("heading", { level: 2, name: /The problem/ })).toBeVisible();
    });

    test("has its own SEO metadata and structured data", async ({ page }) => {
        await page.goto("/projects/rosterx");
        await expect(page).toHaveTitle(/RosterX Web Application: Flight crew calendar parser \| Gilles Heinesch/);
        await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
            "href",
            "https://heinesch.com/projects/rosterx",
        );
        await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /roster PDF/);
        const jsonLd = await page.locator('script[type="application/ld+json"]').allTextContents();
        expect(jsonLd.join("")).toContain('"@type":"CreativeWork"');
    });

    test("an unknown project returns 404", async ({ page }) => {
        const response = await page.goto("/projects/does-not-exist");
        expect(response?.status()).toBe(404);
    });

    test("project pages are in the sitemap", async ({ request }) => {
        const res = await request.get("/sitemap.xml");
        expect(await res.text()).toContain("https://heinesch.com/projects/dahindo");
    });
});
