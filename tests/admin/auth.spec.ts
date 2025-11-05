// @ts-check
import { test, expect } from "@playwright/test";

test.describe("Admin authentication", () => {
  test("login with wrong credentials", async ({ page }) => {
    await page.goto("");

    await page.getByRole("link", { name: "ウェブサイト管理画面" }).click();

    await expect(
      page.getByRole("heading", { name: "ウェブサイト管理" })
    ).toBeVisible();

    await expect(
      page.getByText("このページは管理者のみアクセス可能です")
    ).toBeVisible();

    expect(page.url()).toContain("admin_login");

    const adminEmail = process.env.ADMIN_EMAIL;
    if (!adminEmail) {
      throw new Error("Missing environment variable: ADMIN_EMAIL");
    }

    await page
      .getByRole("textbox", { name: "example@mail.com" })
      .fill(adminEmail);

    await page
      .getByRole("textbox", { name: "パスワードを入力" })
      .fill("adminPass102935894");

    await page.getByRole("button", { name: "ログイン" }).click();

    await expect(
      page.getByText(
        "申し訳ございませんが、お問い合わせの送信に失敗いたしました。"
      )
    ).toBeVisible();

    await expect(page.getByRole("button", { name: "閉じる" })).toBeVisible();

    await expect(page.getByRole("button", { name: "閉じる" })).toBeEnabled();
  });

  test("login with correct credentials then logut", async ({ page }) => {
    await page.goto("");

    await page.getByRole("link", { name: "ウェブサイト管理画面" }).click();

    await expect(
      page.getByRole("heading", { name: "ウェブサイト管理" })
    ).toBeVisible();

    await expect(
      page.getByText("このページは管理者のみアクセス可能です")
    ).toBeVisible();

    expect(page.url()).toContain("admin_login");

    const adminEmail = process.env.ADMIN_EMAIL;
    if (!adminEmail) {
      throw new Error("Missing environment variable: ADMIN_EMAIL");
    }

    await page
      .getByRole("textbox", { name: "example@mail.com" })
      .fill(adminEmail);

    const adminPass = process.env.ADMIN_PASS;
    if (!adminPass) {
      throw new Error("Missing environment variable: ADMIN_PASS");
    }

    await page
      .getByRole("textbox", { name: "パスワードを入力" })
      .fill(adminPass);

    await page.getByRole("button", { name: "ログイン" }).click();

    await expect(
      page.getByRole("heading", { name: "エリア別検索" })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "登録事業者一覧" })
    ).toBeVisible();

    expect(page.url()).toContain("admin/dashboard");

    page.getByRole("button", { name: "ログアウト" }).click();

    await expect(
      page.getByRole("heading", { name: "らくらくエントリー介護", exact: true })
    ).toBeVisible();
  });
});
