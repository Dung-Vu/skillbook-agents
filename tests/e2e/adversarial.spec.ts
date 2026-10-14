import { test, expect } from "@playwright/test";

test.describe("Adversarial Verification of DisplayCards Refactoring", () => {
  // We'll collect console errors to check for hydration mismatches
  let consoleErrors: string[] = [];

  test.beforeEach(({ page }) => {
    consoleErrors = [];
    page.on("pageerror", (err) => {
      consoleErrors.push(err.message);
    });
    page.on("console", (msg) => {
      if (msg.type() === "error") {
        consoleErrors.push(msg.text());
      }
    });
  });

  test("1. Hydration Mismatch & FOUC (Layout Shift) Check", async ({ page }) => {
    // Set mobile viewport size
    await page.setViewportSize({ width: 320, height: 568 });

    // Step A: Load page with JS enabled and check for hydration errors
    await page.goto("/skills", { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(1000);

    const hydrationErrors = consoleErrors.filter(
      (err) =>
        err.includes("hydration") ||
        err.includes("did not match") ||
        err.includes("Server HTML")
    );
    console.log("React Hydration Errors found:", hydrationErrors);
    expect(hydrationErrors.length).toBe(0); // No react hydration errors

    // Step B: Check for FOUC / Layout Shift.
    // We navigate to /skills with JS disabled to see the Server HTML layout.
    const context = await page.context().browser()?.newContext({
      javaScriptEnabled: false,
      viewport: { width: 320, height: 568 },
    });
    const noJsPage = await context?.newPage();
    if (noJsPage) {
      const baseURL = new URL(page.url()).origin;
      await noJsPage.goto(`${baseURL}/skills`, { waitUntil: "domcontentloaded" });

      // Verify that without JS, the server HTML contains the loading spinner
      // (de-opting to Client component due to useSearchParams() suspense fallback)
      const content = await noJsPage.content();
      const hasSpinner = content.includes("animate-spin");
      console.log("Server HTML contains spinner class:", hasSpinner);

      // Verify that the actual cards container is NOT present in the server HTML
      const hasCardsContainer = content.includes("skills-cards-container");
      console.log("Server HTML contains cards container class:", hasCardsContainer);

      expect(hasSpinner).toBe(true);
      expect(hasCardsContainer).toBe(false);

      await noJsPage.close();
      await context?.close();
    }
  });

  test("2. Mobile Responsiveness Boundaries at 320px (Clipping/Overflow)", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    await page.goto("/skills", { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(1000);

    // Check for horizontal overflow (document scrollWidth > viewport width)
    const overflow = await page.evaluate(() => {
      return {
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
        hasOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
      };
    });
    console.log("Horizontal overflow check at 320px:", overflow);
    expect(overflow.hasOverflow).toBe(false); // Should not have horizontal scrollbar

    // Check if card titles are truncated or clipped significantly
    const firstCardTitle = page.locator(".skill-card h3").first();
    if (await firstCardTitle.isVisible()) {
      const titleStyle = await firstCardTitle.evaluate((el) => {
        const computed = window.getComputedStyle(el);
        return {
          textOverflow: computed.textOverflow,
          overflow: computed.overflow,
          webkitLineClamp: computed.webkitLineClamp || (el as HTMLElement).style.webkitLineClamp,
        };
      });
      console.log("First card title style:", titleStyle);
    }
  });

  test("3. Routing Transition & Link Accessibility (useTransitionNavigator)", async ({ page }) => {
    await page.goto("/skills", { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(1000);

    const firstCard = page.locator(".skill-card").first();
    await expect(firstCard).toBeVisible();

    // Verify link href accessibility
    const href = await firstCard.getAttribute("href");
    console.log("First card href attribute value:", href);
    expect(href).not.toBeNull();
    expect(href).toMatch(/\/skills\//);

    // Verify Cmd-click accessibility behavior:
    // When Command/Control-clicking, useTransitionNavigator should NOT intercept it.
    // If it intercepts it, it will prevent default and push the route to the current page.
    const initialUrl = page.url();
    
    // Simulate Meta+Click (Cmd+Click on Mac)
    await firstCard.click({ modifiers: ["Meta"] });
    
    // Wait to see if the current page navigates after the 300ms transition timeout
    await page.waitForTimeout(500);
    const postClickUrl = page.url();
    
    console.log("URL before Cmd-click:", initialUrl);
    console.log("URL after Cmd-click:", postClickUrl);
    
    const interceptedModifierClick = postClickUrl !== initialUrl;
    console.log("Was modifier click intercepted and routed in-tab?", interceptedModifierClick);
    
    // This is an expected failure / test assertion for the bug
    expect(interceptedModifierClick).toBe(false); 
  });
});
