import { test, expect } from "@playwright/test";

test("happy path: load characters and view details", async ({ page }) => {
  // 1. Go to the homepage
  await page.goto("/");

  // 2. Wait for character cards (use the bold name selector)
  await page.waitForSelector("p.font-bold", { timeout: 15000 });

  // 3. Pick the first card's name
  const firstCardName = await page.locator("p.font-bold").first().innerText();

  // 4. Click the parent card container
  await page.locator("p.font-bold").first().locator("..").click();

  // 5. Wait for navigation to detail page
  await expect(page).toHaveURL(/\/items\/\d+/, { timeout: 15000 });

  // 6. Assert the heading matches
  await expect(page.locator("h1")).toContainText(firstCardName);
});
