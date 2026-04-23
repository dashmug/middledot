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

  await page.getByRole("button", { name: "Choose 7 times table" }).click();

  await expect(page.getByRole("heading", { name: /7 times table/i })).toBeVisible();
  await expect(page.getByLabel("First practice question")).toHaveText("7 x 1 = ?");
  await expect(page.getByRole("button", { name: /choose another table/i })).toBeVisible();
});
