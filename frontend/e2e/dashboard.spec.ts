import { test, expect } from "@playwright/test"

test.describe("Dashboard Page", () => {
    test("Dashboard Contents", async ({page}) => {
        await page.goto("/");
    
        await expect(page).toHaveTitle("Job Tracker");
        await expect(page.getByTestId("dashboard")).toBeVisible();
        await expect(page.getByRole("link", { name: "+ New Application"}).nth(1)).toBeVisible();
        await expect(page.getByTestId("recent-apps-header")).toBeVisible();
        await expect(page.getByTestId("over-time-line-chart")).toBeVisible();
        await expect(page.getByTestId("by-status-pie-chart")).toBeVisible();
    });

    test("Navigation to '+ New Application'", async ({page}) => {
        await page.goto("/");

        const newApplicationLink = page.getByRole("link", { name: "+ New Application"}).nth(1);

        await newApplicationLink.click();

        await expect(page).toHaveURL("/applications/new");
        await expect(page.getByTestId("new-app-title")).toBeVisible();
    });

    test("Navigation to View All Applications", async ({page}) => {
        await page.goto("/");

        const viewAllAppsLink = page.getByTestId("view-all-apps-link");

        await viewAllAppsLink.click()

        await expect(page).toHaveURL("/applications")
        await expect(page.getByTestId("apps-title")).toBeVisible();
    });

    test("Navigation to Edit Application", async ({page}) => {
        await page.goto("/")

        const appItem = page.getByTestId("app-item").nth(0);

        await appItem.click();

        await expect(page).toHaveURL(/\/applications\/\d+/);
        await expect(page.getByRole("button", { name: "Edit"})).toBeVisible()
        await expect(page.getByRole("button", { name: "Delete"})).toBeVisible()
    });
});


