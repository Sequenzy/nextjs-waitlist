import { test, expect } from "@playwright/test";
for (const width of [390, 1280]) {
  test("signup at " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 820 });
    let calls = 0;
    await page.route("https://api.sequenzy.com/**", (r) => {
      expect(r.request().url()).toBe(
        "https://api.sequenzy.com/api/v1/forms/form_test/embed.js",
      );
      calls++;
      if (calls === 1) return r.abort();
      return r.fulfill({
        contentType: "application/javascript",
        body: 'document.currentScript.parentNode.append("Hosted form loaded")',
      });
    });
    await page.goto("/");
    if (process.env.TEST_DEMO) {
      const input = page.getByRole("textbox");
      await input.fill("broken");
      await page.getByRole("button", { name: /Join waitlist/ }).click();
      await expect(input).toBeVisible();
      await input.fill("demo@example.com");
      await page.getByRole("button", { name: /Join waitlist/ }).click();
      await expect(page.getByText(/Demo complete/)).toBeVisible();
      expect(calls).toBe(0);
    } else {
      await page.getByRole("button", { name: "Try again" }).click();
      await expect(page.getByText("Hosted form loaded")).toBeVisible();
      expect(calls).toBe(2);
    }
    expect(
      await page.evaluate(() => document.body.scrollWidth),
    ).toBeLessThanOrEqual(width);
  });
}
