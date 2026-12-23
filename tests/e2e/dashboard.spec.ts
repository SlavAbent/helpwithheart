import { expect, test } from "@playwright/test";

test("search and create a demonstration request", async ({ page }) => {
  await page.goto("/");
  await page
    .getByRole("textbox", { name: "Поиск по имени, району или помощи" })
    .fill("Валентина");
  await expect(
    page.getByRole("heading", { name: "Валентина Михайловна" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Николай Петрович" }),
  ).toHaveCount(0);
  await page.getByRole("button", { name: "Посмотреть карточку" }).click();
  const dialog = page.getByRole("dialog", {
    name: "Карточка: Валентина Михайловна",
  });
  await expect(dialog.getByRole("button", { name: "Закрыть" })).toBeFocused();
  await dialog.getByRole("button", { name: "🛒 Купить продукты" }).click();
  await dialog.getByRole("button", { name: "Выбрать дату и время ↗" }).click();
  await dialog.getByLabel("Дата", { exact: true }).fill("2099-12-30");
  await dialog.getByLabel("Время", { exact: true }).fill("12:00");
  await dialog.getByRole("button", { name: "Создать заявку ↗" }).click();
  await expect(
    dialog.getByRole("heading", { name: "Заявка создана" }),
  ).toBeVisible();
  await dialog.getByRole("button", { name: "Посмотреть мои заявки ↗" }).click();
  await expect(
    page.getByRole("heading", { name: "Валентина Михайловна" }),
  ).toBeVisible();
});

test("keyboard closes the dialog and restores focus", async ({ page }) => {
  await page.goto("/");
  const opener = page
    .getByRole("button", { name: "Посмотреть карточку" })
    .first();
  await opener.click();
  const dialog = page.getByRole("dialog", {
    name: "Карточка: Валентина Михайловна",
  });
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(opener).toBeFocused();
});

test("social service records a check", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Соцслужба" }).click();
  await page
    .getByLabel("Подопечный")
    .selectOption({ label: "Валентина Михайловна" });
  await page.getByLabel("Результат").fill("Всё хорошо");
  await page.getByRole("button", { name: "Сохранить результат ↗" }).click();
  await expect(page.getByText("Всё хорошо")).toBeVisible();
});
