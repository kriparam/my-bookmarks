import { test, expect } from "@playwright/test";

test.describe("MyBookmarks E2E", () => {
  test("full workflow: browse, add, favorite, search, edit, export, persist", async ({
    page,
  }) => {
    // Fresh state for deterministic run.
    await page.goto("/");
    await page.evaluate(() => localStorage.clear());
    await page.reload();

    // 1. Dashboard loads with seeded data.
    await expect(page.getByText("Total bookmarks")).toBeVisible();
    await expect(page.getByText("Hugging Face").first()).toBeVisible();

    // 2. Navigate to AI & Machine Learning category.
    await page.goto("/categories/cat-ai-ml");
    await expect(page.getByRole("heading", { name: "AI & Machine Learning" })).toBeVisible();
    await expect(page.getByText("Hugging Face").first()).toBeVisible();

    // 3. Open Hugging Face link has secure attributes.
    const hfLink = page.locator('a[href="https://huggingface.co/"]').first();
    await expect(hfLink).toHaveAttribute("target", "_blank");
    await expect(hfLink).toHaveAttribute("rel", /noopener/);

    // 4. Add a custom bookmark via the modal.
    await page.getByRole("button", { name: "Add Bookmark" }).first().click();
    const dialog = page.getByRole("dialog");
    await dialog.getByLabel("Platform name").fill("My Test Tool");
    await dialog.getByLabel("Website URL").fill("https://example.com/tool");
    await dialog.getByLabel("Description").fill("E2E test bookmark");
    await dialog.getByLabel("Add to favorites").check();
    await dialog.getByRole("button", { name: "Add bookmark" }).click();
    await expect(page.getByText("My Test Tool").first()).toBeVisible();

    // 5. It should appear in Favorites.
    await page.goto("/favorites");
    await expect(page.getByText("My Test Tool").first()).toBeVisible();

    // 6. Search for it.
    await page.goto("/bookmarks");
    await page.getByLabel("Search bookmarks").last().fill("My Test Tool");
    await expect(page.getByText("My Test Tool").first()).toBeVisible();
    await expect(page.getByText("Hugging Face")).not.toBeVisible();

    // 7. Edit its description.
    const card = page.locator('[data-testid="bookmark-card"]', { hasText: "My Test Tool" });
    await card.getByLabel("More actions").click();
    await page.getByRole("menu").getByRole("button", { name: "Edit" }).click();
    const editDialog = page.getByRole("dialog");
    await editDialog.getByLabel("Description").fill("Updated E2E description");
    await editDialog.getByRole("button", { name: "Save changes" }).click();
    await expect(page.getByText("Updated E2E description")).toBeVisible();

    // 8. Export produces a downloadable backup.
    await page.goto("/settings");
    const downloadPromise = page.waitForEvent("download");
    await page.getByRole("button", { name: "Export backup" }).click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toContain("mybookmarks-backup");

    // 9. Refresh — data persists.
    await page.reload();
    await page.goto("/bookmarks");
    await page.getByLabel("Search bookmarks").last().fill("My Test Tool");
    await expect(page.getByText("My Test Tool").first()).toBeVisible();
    await expect(page.getByText("Updated E2E description")).toBeVisible();
  });

  test("delete bookmark requires confirmation", async ({ page }) => {
    await page.goto("/");
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    await page.goto("/bookmarks");

    const card = page.locator('[data-testid="bookmark-card"]', { hasText: "GitHub" }).first();
    await card.getByLabel("More actions").click();
    await page.getByText("Delete", { exact: true }).click();
    await expect(page.getByText("Delete bookmark?")).toBeVisible();
    await page.getByRole("button", { name: "Delete", exact: true }).click();
    await expect(card).not.toBeVisible();
  });
});
