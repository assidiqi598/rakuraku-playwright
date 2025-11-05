// @ts-check
import { getNextMonthOn15, getTodayLocatorName } from "../../utils/date";
import { test, expect } from "./admin-page";

test.describe.serial("Company Management", () => {
  test("create a company record", async ({ page }) => {
    await page.goto("/admin/dashboard");
    await expect(
      page.getByRole("heading", { name: "エリア別検索" })
    ).toBeVisible({ timeout: 10000 });
    await expect(
      page.getByRole("heading", { name: "登録事業者一覧" })
    ).toBeVisible();
    await expect(page.getByRole("cell", { name: "法人名" })).toBeVisible();

    expect(page.url()).toContain("admin/dashboard");

    page.getByRole("button", { name: "新規事業者登録" }).click();

    await expect(
      page.getByRole("heading", { name: "連絡先情報" })
    ).toBeVisible();

    await expect(page.getByRole("button", { name: "登録" })).toBeVisible();

    expect(page.url()).toContain("admin/create_edit_employer");

    await page.waitForTimeout(5000);

    const prefecturesCities = await page.evaluate(() =>
      localStorage.getItem("prefectures-cities-store")
    );
    expect(prefecturesCities).not.toBeNull();

    await page.getByRole("textbox", { name: "法人名 *" }).fill("E2E Company");

    const companyEmail = process.env.COMPANY_E2E_EMAIL;
    if (!companyEmail) {
      throw new Error("Missing environment variable: COMPANY_E2E_EMAIL");
    }

    await page
      .getByRole("textbox", { name: "電子メール *" })
      .fill(companyEmail);

    await page
      .getByRole("textbox", { name: "電話番号 *" })
      .fill("08471047394739");

    await page.getByRole("textbox", { name: "担当者名 *" }).fill("E2E Person");

    await page.getByRole("combobox").first().click();

    await page.getByRole("option", { name: "千葉県" }).click();

    await page.getByRole("combobox").filter({ hasText: /^$/ }).click();

    await page.getByRole("option", { name: "いすみ市" }).click();

    await page.getByRole("textbox", { name: "住所 *" }).fill("E2E-address 32");

    await page.getByRole("button", { name: "登録" }).click();

    await expect(page.getByText("開始日を選択してください。")).toBeVisible();

    await expect(page.getByText("終了日を選択してください。")).toBeVisible();

    await page.getByRole("button", { name: "契約開始日 *" }).click();

    const todayFormatted = getTodayLocatorName();

    await page
      .getByRole("button", {
        name: new RegExp(`Today,\\s*${todayFormatted}`),
      })
      .click();

    await page.getByRole("button", { name: "契約終了日 *" }).click();

    await page
      .getByRole("button", { name: "Go to the Next Month" })
      .nth(1)
      .click();

    const nextMonthOn15 = getNextMonthOn15();

    await page.getByRole("button", { name: nextMonthOn15 }).click();

    await page.getByRole("button", { name: "登録" }).click();

    await expect(
      page.getByRole("heading", { name: "エリア別検索" })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "登録事業者一覧" })
    ).toBeVisible();

    expect(page.url()).toContain("admin/dashboard");

    await expect(page.getByText("E2E Company")).toBeVisible();
  });

  test("filter", async ({ page }) => {
    await page.goto("/admin/dashboard");

    await expect(page.getByRole("cell", { name: "法人名" })).toBeVisible();

    await page.getByRole("combobox").first().click();

    await page.getByRole("option", { name: "千葉県" }).click();

    await page.getByRole("button", { name: "検索" }).click();

    await page.waitForTimeout(2000);
    await expect(page.getByRole("cell", { name: "法人名" })).toBeVisible();

    await expect(page.getByText("E2E Company")).toBeVisible();

    await page.getByRole("combobox").filter({ hasText: /^$/ }).click();

    await page.getByRole("option", { name: "いすみ市" }).click();

    await page.getByRole("button", { name: "検索" }).click();

    await page.waitForTimeout(2000);
    await expect(page.getByRole("cell", { name: "法人名" })).toBeVisible();

    await expect(page.getByText("E2E Company")).toBeVisible();

    await page.getByRole("button", { name: "フィルタークリア" }).click();

    await page.waitForTimeout(2000);
    await expect(page.getByRole("cell", { name: "法人名" })).toBeVisible();

    await expect(page.getByText("E2E Company")).toBeVisible();

    await page.getByRole("textbox").fill("e2e");

    await page.waitForTimeout(2000);
    await expect(page.getByRole("cell", { name: "法人名" })).toBeVisible();

    await expect(page.getByText("E2E Company")).toBeVisible();

    await page.getByRole("textbox").fill("test");

    await page.waitForTimeout(2000);

    await expect(page.getByText("E2E Company")).not.toBeVisible();

    await page.getByRole("button").filter({ hasText: /^$/ }).nth(1).click();

    await page.waitForTimeout(2000);
    await expect(page.getByRole("cell", { name: "法人名" })).toBeVisible();

    await expect(page.getByText("E2E Company")).toBeVisible();

    await page.getByRole("combobox").first().click();

    await page.getByRole("option", { name: "北海道" }).click();

    await page.getByRole("button", { name: "検索" }).click();

    await page.waitForTimeout(2000);
    await expect(page.getByRole("cell", { name: "法人名" })).toBeVisible();

    await expect(page.getByText("E2E Company")).not.toBeVisible();
  });

  test("create a company record with an existing email address", async ({
    page,
  }) => {
    await page.goto("/admin/dashboard");
    await expect(
      page.getByRole("heading", { name: "エリア別検索" })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "登録事業者一覧" })
    ).toBeVisible();
    await expect(page.getByRole("cell", { name: "法人名" })).toBeVisible();

    expect(page.url()).toContain("admin/dashboard");

    page.getByRole("button", { name: "新規事業者登録" }).click();

    await expect(
      page.getByRole("heading", { name: "連絡先情報" })
    ).toBeVisible();

    await expect(page.getByRole("button", { name: "登録" })).toBeVisible();

    expect(page.url()).toContain("admin/create_edit_employer");

    await page.waitForTimeout(2000);

    const prefecturesCities = await page.evaluate(() =>
      localStorage.getItem("prefectures-cities-store")
    );
    expect(prefecturesCities).not.toBeNull();

    await page.getByRole("textbox", { name: "法人名 *" }).fill("E2E Company");

    const companyEmail = process.env.COMPANY_E2E_EMAIL;
    if (!companyEmail) {
      throw new Error("Missing environment variable: COMPANY_E2E_EMAIL");
    }

    await page
      .getByRole("textbox", { name: "電子メール *" })
      .fill(companyEmail);

    await page
      .getByRole("textbox", { name: "電話番号 *" })
      .fill("08471047394739");

    await page.getByRole("textbox", { name: "担当者名 *" }).fill("E2E Person");

    await page.getByRole("combobox").first().click();

    await page.getByRole("option", { name: "千葉県" }).click();

    await page.getByRole("combobox").filter({ hasText: /^$/ }).click();

    await page.getByRole("option", { name: "いすみ市" }).click();

    await page.getByRole("textbox", { name: "住所 *" }).fill("E2E-address 32");

    await page.getByRole("button", { name: "登録" }).click();

    await expect(page.getByText("開始日を選択してください。")).toBeVisible();

    await expect(page.getByText("終了日を選択してください。")).toBeVisible();

    await page.getByRole("button", { name: "契約開始日 *" }).click();

    const todayFormatted = getTodayLocatorName();

    await page
      .getByRole("button", {
        name: new RegExp(`Today,\\s*${todayFormatted}`),
      })
      .click();

    await page.getByRole("button", { name: "契約終了日 *" }).click();

    await page
      .getByRole("button", { name: "Go to the Next Month" })
      .nth(1)
      .click();

    const nextMonthOn15 = getNextMonthOn15();

    await page.getByRole("button", { name: nextMonthOn15 }).click();

    await page.getByRole("button", { name: "登録" }).click();

    await expect(
      page.getByText(
        "メールアドレス 'generale2e102025@gmail.com' を持つ雇用主は既に存在します。別のメールアドレスを使用してください。"
      )
    ).toBeVisible();
  });

  test("edit a company record", async ({ page }) => {
    await page.goto("/admin/dashboard");
    await expect(
      page.getByRole("heading", { name: "エリア別検索" })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "登録事業者一覧" })
    ).toBeVisible();
    await expect(page.getByRole("cell", { name: "法人名" })).toBeVisible();

    expect(page.url()).toContain("admin/dashboard");

    page.getByRole("button", { name: "編集" }).first().click();

    await expect(page.getByRole("heading", { name: "連絡先情報" })).toBeVisible(
      { timeout: 10000 }
    );

    await expect(page.getByRole("button", { name: "登録" })).toBeVisible();

    expect(page.url()).toContain("/admin/create_edit_employer?id=");

    await page
      .getByRole("textbox", { name: "法人名 *" })
      .fill("E2E Company (Edited)");

    await page.getByRole("textbox", { name: "施設名" }).fill("E2E Facility");

    await page.getByRole("button", { name: "登録" }).click();

    await expect(
      page.getByRole("heading", { name: "エリア別検索" })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "登録事業者一覧" })
    ).toBeVisible();

    expect(page.url()).toContain("admin/dashboard");

    await expect(page.getByText("E2E Company (Edited)")).toBeVisible();
    await expect(page.getByText("E2E Facility")).toBeVisible();
  });

  test("delete a company record", async ({ page }) => {
    await page.goto("/admin/dashboard");
    await expect(
      page.getByRole("heading", { name: "エリア別検索" })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "登録事業者一覧" })
    ).toBeVisible();

    await expect(page.getByRole("cell", { name: "法人名" })).toBeVisible();

    expect(page.url()).toContain("admin/dashboard");

    await expect(page.getByText("E2E Company (Edited)")).toBeVisible();

    page.getByRole("button", { name: "削除" }).first().click();

    page.getByRole("button", { name: "削除する" }).click();

    await expect(page.getByRole("cell", { name: "法人名" })).toBeVisible();

    await expect(page.getByText("E2E Company (Edited)")).not.toBeVisible();
  });
});
