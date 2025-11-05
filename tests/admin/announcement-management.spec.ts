// @ts-check
import { test, expect } from "./admin-page";

test.describe.serial("Announcement Management", () => {
  test("click cancel returns to admin dashboard", async ({ page }) => {
    await page.goto("/admin/dashboard");
    await expect(
      page.getByRole("heading", { name: "エリア別検索" })
    ).toBeVisible({ timeout: 10000 });
    await expect(
      page.getByRole("heading", { name: "登録事業者一覧" })
    ).toBeVisible();

    await page.getByRole("button", { name: "お知らせの管理" }).click();

    await expect(
      page.getByRole("heading", { name: "お知らせの管理" })
    ).toBeVisible();

    await page.getByRole("button", { name: "戻る" }).click();

    await expect(
      page.getByRole("heading", { name: "エリア別検索" })
    ).toBeVisible({ timeout: 10000 });
    await expect(
      page.getByRole("heading", { name: "登録事業者一覧" })
    ).toBeVisible();
  });

  test("create an announcement", async ({ page }) => {
    await page.goto("/admin/dashboard");
    await expect(
      page.getByRole("heading", { name: "エリア別検索" })
    ).toBeVisible({ timeout: 10000 });
    await expect(
      page.getByRole("heading", { name: "登録事業者一覧" })
    ).toBeVisible();

    await page.getByRole("button", { name: "お知らせの管理" }).click();

    await expect(
      page.getByRole("heading", { name: "お知らせの管理" })
    ).toBeVisible();

    await page
      .getByRole("textbox", { name: "タイトル *" })
      .fill("E2E Announcement");

    await page.getByRole("button", { name: "送信" }).click();

    await expect(page.getByText("内容を入力してください。")).toBeVisible();

    await page
      .getByRole("textbox", { name: "説明 *" })
      .fill("E2E description for the announcement");

    await page.getByRole("button", { name: "送信" }).click();

    await expect(
      page.getByRole("heading", { name: "E2E Announcement" })
    ).toBeVisible();

    await expect(
      page.getByText("E2E description for the announcement")
    ).toBeVisible();
  });

  test("delete an announcement", async ({ page }) => {
    await page.goto("/admin/dashboard");
    await expect(
      page.getByRole("heading", { name: "エリア別検索" })
    ).toBeVisible({ timeout: 10000 });
    await expect(
      page.getByRole("heading", { name: "登録事業者一覧" })
    ).toBeVisible();

    await page.getByRole("button", { name: "お知らせの管理" }).click();

    await expect(
      page.getByRole("heading", { name: "お知らせの管理" })
    ).toBeVisible();

    await page.getByRole("button", { name: "削除" }).first().click();

    await page.getByRole("button", { name: "削除" }).click();

    await expect(
      page.getByRole("button", { name: "削除" }).first()
    ).toBeVisible();

    await expect(
      page.getByRole("heading", { name: "E2E Announcement" })
    ).not.toBeVisible();

    await expect(
      page.getByText("E2E description for the announcement")
    ).not.toBeVisible();
  });
});
