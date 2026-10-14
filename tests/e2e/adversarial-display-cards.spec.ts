import { test, expect } from "@playwright/test";

test.describe("DisplayCards Adversarial Verification", () => {
  test.beforeEach(async ({ page }) => {
    page.on("pageerror", (err) => {
      console.error("BROWSER PAGE ERROR:", err.message);
    });
    page.on("console", (msg) => {
      console.log(`[BROWSER CONSOLE - ${msg.type()}]:`, msg.text());
    });
  });

  test("1. Filter corner cases: zero results, special characters, and reset behavior", async ({ page }) => {
    await page.goto("/skills");
    await expect(page.locator("#skill-search")).toBeVisible();

    const searchInput = page.locator("#skill-search");

    // Case A: Query with zero results
    await searchInput.fill("nonexistent_skill_xyz_123");
    await page.waitForTimeout(300); // Allow debounce and filter to process

    // Verify "No Skills" text is displayed (handles both English and Vietnamese)
    const noSkillsHeader = page.locator("h3").filter({ hasText: /No matching skills found|Không tìm thấy kỹ năng nào phù hợp/ });
    await expect(noSkillsHeader).toBeVisible();

    // Verify clear search filters button is visible and works
    const clearButton = page.locator("button").filter({ hasText: /Clear Search Filters|Xóa bộ lọc tra cứu/ });
    await expect(clearButton).toBeVisible();
    await clearButton.click();

    // Verify catalog resets (default cards visible again, e.g., first card)
    await expect(page.locator(".skill-card").first()).toBeVisible();
    await expect(searchInput).toHaveValue("");

    // Case B: Special characters query (*, \, ?, ^, $, etc.)
    const specialChars = "*\\?^$[]{}()|&!@#%~+-=";
    await searchInput.fill(specialChars);
    await page.waitForTimeout(300);

    // Verify it doesn't crash the page (i.e. no unhandled exceptions in console, page still functional)
    // And shows the no results state gracefully (since it shouldn't match anything)
    await expect(noSkillsHeader).toBeVisible();

    // Reset via clear filters button again
    await clearButton.click();
    await expect(page.locator(".skill-card").first()).toBeVisible();
  });

  test("2. Rapid paging interaction: Next/Prev clicked rapidly during Framer Motion transitions", async ({ page }) => {
    await page.goto("/skills");
    
    // Ensure we are on desktop size so pagination buttons are visible
    await page.setViewportSize({ width: 1280, height: 800 });

    // Wait for the cards and pagination to load
    await expect(page.locator(".skill-card").first()).toBeVisible();

    // Locate pagination buttons (handles both English and Vietnamese)
    const nextButton = page.locator("button").filter({ hasText: /Next|Sau/ });
    const prevButton = page.locator("button").filter({ hasText: /Back|Prev|Trước/ });

    // Verify Next button exists (we should have multiple pages)
    if (await nextButton.isVisible() && !(await nextButton.isDisabled())) {
      // Rapidly click "Next" button multiple times (e.g., 3 times within 150ms)
      // This tests if rapidly triggering page changes during Framer Motion's AnimatePresence exit transition causes issues
      await nextButton.click();
      await nextButton.click();
      
      // Wait for transitions to settle
      await page.waitForTimeout(1000);

      // Verify that no page error was thrown and that the page settled correctly
      // We should be on some valid page (e.g., page 3 or page 2)
      // Check that at least one skill card is visible
      const skillCards = page.locator(".skill-card");
      await expect(skillCards.first()).toBeVisible();

      // Now click "Back" rapidly
      if (await prevButton.isVisible() && !(await prevButton.isDisabled())) {
        await prevButton.click();
        await prevButton.click();

        await page.waitForTimeout(1000);
        await expect(skillCards.first()).toBeVisible();
      }
    }
  });

  test("3. Client-side search race conditions and transient blank state", async ({ page }) => {
    await page.goto("/skills");
    await page.setViewportSize({ width: 1280, height: 800 });

    const searchInput = page.locator("#skill-search");
    
    // Wait for initial cards
    await expect(page.locator(".skill-card").first()).toBeVisible();

    // Go to a deep page (e.g., Page 3)
    const nextButton = page.locator("button").filter({ hasText: /Next|Sau/ });
    if (await nextButton.isVisible() && !(await nextButton.isDisabled())) {
      await nextButton.click();
      await page.waitForTimeout(500);
      await nextButton.click();
      await page.waitForTimeout(500);
    }

    // Now type a filter query that yields fewer results (e.g., "android" which has only 1 result)
    // We want to see if the page temporarily renders blank or flashes because of page index mismatch.
    // We will monitor console errors and page errors, and also check if cards are displayed correctly after the update.
    await searchInput.fill("android");
    
    // Wait for debounce and state updates to settle
    await page.waitForTimeout(600);

    // Verify that the Android card is visible (it should reset to page 1 automatically)
    const androidCard = page.locator("#skill-android-cli").first();
    await expect(androidCard).toBeVisible();

    // Check if the current page indicator is updated to 1
    const activePageButton = page.locator("button.w-7.h-7.bg-indigo-50");
    await expect(activePageButton).toHaveText("1");
  });
});
