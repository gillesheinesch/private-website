import { expect, test } from "@playwright/test";

test.describe("Home page", () => {
    test("loads and shows hero content", async ({ page }) => {
        await page.goto("/");
        await expect(page.getByRole("heading", { level: 1 })).toContainText("I fly the Boeing 737");
        await expect(page.getByText("Projects departure")).toBeVisible();
    });

    test("has nav links", async ({ page }) => {
        await page.goto("/");
        await expect(page.getByRole("link", { name: /projects/i }).first()).toBeVisible();
        await expect(page.getByRole("link", { name: /blog/i }).first()).toBeVisible();
        await expect(page.getByRole("link", { name: /about/i }).first()).toBeVisible();
    });

    test("chart links each project to the projects page", async ({ page }) => {
        await page.goto("/");
        await page.getByRole("figure").getByRole("link", { name: /RosterX/ }).click();
        await expect(page).toHaveURL(/\/projects#rosterx/);
    });

    test("navigates to projects", async ({ page }) => {
        await page.goto("/");
        await page.getByRole("link", { name: "See the projects" }).click();
        await expect(page).toHaveURL(/\/projects/);
        await expect(page.getByRole("heading", { level: 1 })).toContainText("Projects");
    });
});
