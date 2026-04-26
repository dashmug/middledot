import { expect, test } from "@playwright/test";

test("starts practice after choosing a multiplication table", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { name: /choose your times table/i })).toBeVisible();
  await expect(page.getByRole("button", { name: "Choose 1 times table" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Choose 12 times table" })).toHaveText("12");
  await expect(page.getByRole("button", { name: "Choose 7 times table" })).toHaveCSS(
    "min-height",
    "56px",
  );

  const viewport = page.viewportSize();
  if (viewport && viewport.height > viewport.width) {
    await expect(page.locator(".hero-card").first()).toHaveCSS("overflow", "hidden");
    const decorationDisplay = await page
      .locator(".hero-card")
      .first()
      .evaluate((element) => getComputedStyle(element, "::after").display);
    expect(decorationDisplay).toBe("none");
  }

  await page.getByRole("button", { name: "Choose 7 times table" }).click();

  const practiceCard = page.locator(".practice-card");
  const practiceCardBox = await practiceCard.boundingBox();
  const practicePromptBox = await page.locator(".practice-prompt").boundingBox();
  const backButtonBox = await page.getByRole("button", { name: /back to tables/i }).boundingBox();

  expect(practiceCardBox).not.toBeNull();
  expect(practicePromptBox).not.toBeNull();
  expect(backButtonBox).not.toBeNull();
  expect(practiceCardBox?.width).toBeGreaterThan(680);
  if (practiceCardBox) {
    expect(practiceCardBox.width / practiceCardBox.height).toBeGreaterThan(1.25);
    expect(practiceCardBox.width / practiceCardBox.height).toBeLessThan(1.42);
  }
  if (practiceCardBox && practicePromptBox && backButtonBox) {
    expect(practicePromptBox.width / practiceCardBox.width).toBeGreaterThan(0.32);
    expect(backButtonBox.width / practiceCardBox.width).toBeLessThan(0.35);
  }

  await expect(page.getByRole("heading", { name: /7 times table/i })).toHaveCount(0);
  await expect(page.getByText(/easy round/i)).toBeVisible();
  await expect(page.getByLabel("Current practice question")).toContainText("7 ×");
  await expect(page.getByRole("progressbar", { name: /practice completion/i })).toHaveAttribute(
    "aria-valuenow",
    "0",
  );
  await expect(page.getByText(/table progress/i)).toHaveCount(0);
  await expect(page.getByText(/0\s*\/\s*39/i)).toHaveCount(0);
  await expect(page.getByRole("button", { name: /choose answer/i })).toHaveCount(2);

  const questionText = await page.getByLabel("Current practice question").textContent();
  const multiplicand = Number(questionText?.match(/7 × (\d+)/)?.[1]);
  const correctAnswer = 7 * multiplicand;

  await page.getByRole("button", { name: `Choose answer ${correctAnswer}` }).click();

  await expect(page.getByRole("status")).toHaveText(/nice work/i);
  await expect(page.getByRole("progressbar", { name: /practice completion/i })).toHaveAttribute(
    "aria-valuenow",
    "1",
  );
  await expect(page.getByRole("button", { name: /back to tables/i })).toBeVisible();
});
