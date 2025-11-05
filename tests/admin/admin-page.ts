import { test as base, expect } from "@playwright/test";

export const test = base.extend({
  page: async ({ page }, use) => {
    await page.goto("/admin_login");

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

    await use(page);
  },
});
export { expect };
