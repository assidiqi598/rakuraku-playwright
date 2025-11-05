// @ts-checks

import { test, expect } from "@playwright/test";

test("has title", async ({ page }) => {
  await page.goto("");

  // Expect a title "to contain" a substring.
  await expect(
    page.getByRole("heading", { name: "らくらくエントリー介護", exact: true })
  ).toBeVisible();
});

test("go to company login page", async ({ page }) => {
  await page.goto("");

  await page.getByRole("button", { name: "事業所はこちら" }).click();

  await expect(
    page.getByRole("heading", { name: "事業者ログイン" })
  ).toBeVisible();

  expect(page.url()).toContain("employer_auth");
});

test("go to jobseeker login page by clicking on button in header", async ({
  page,
}) => {
  await page.goto("");

  await page.getByRole("button", { name: "求職者はこちら" }).click();

  await expect(
    page.getByRole("heading", { name: "求職者ログイン" })
  ).toBeVisible();

  expect(page.url()).toContain("jobseeker_auth");
});

test("go to jobseeker login page by clicking on button in hero section", async ({
  page,
}) => {
  await page.goto("");

  await page.getByRole("button", { name: "履歴書を作る" }).click();

  await expect(
    page.getByRole("heading", { name: "求職者ログイン" })
  ).toBeVisible();

  expect(page.url()).toContain("jobseeker_auth");
});

test("go to jobposts page", async ({ page }) => {
  await page.goto("");

  await page.getByRole("button", { name: "求人を探す" }).click();

  await expect(page.getByRole("heading", { name: "検索条件" })).toBeVisible();

  expect(page.url()).toContain("jobposts");
});

test("go to about page", async ({ page }) => {
  await page.goto("");

  await page
    .getByRole("link", { name: "らくエン介護についての説明はこちら" })
    .click();

  await expect(
    page.getByRole("heading", { name: "らくらくエントリー介護とは" })
  ).toBeVisible();

  await expect(
    page.getByRole("heading", { name: "ご利用の流れ" })
  ).toBeVisible();

  expect(page.url()).toContain("about");
});

test("go to request inquiry page", async ({ page }) => {
  await page.goto("");

  // Expects page to have a heading with the name of Installation.
  await expect(
    page.getByRole("button", { name: "お問い合わせ" })
  ).toBeVisible();

  await page.getByRole("button", { name: "お問い合わせ" }).click();

  await expect(
    page.getByRole("heading", { name: "お問い合わせ" }).nth(1)
  ).toBeVisible();

  expect(page.url()).toContain("general_inquiry");
});

test("go to admin login page", async ({ page }) => {
  await page.goto("");

  await page.getByRole("link", { name: "ウェブサイト管理画面" }).click();

  await expect(
    page.getByRole("heading", { name: "ウェブサイト管理" })
  ).toBeVisible();

  await expect(
    page.getByText("このページは管理者のみアクセス可能です")
  ).toBeVisible();

  expect(page.url()).toContain("admin_login");
});
