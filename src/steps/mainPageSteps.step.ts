import { expect, test } from "@playwright/test";
import { Pages } from "@fixtures/pages.fixture";

export class MainPageStep {
  constructor(private readonly pages: Pages) {}

  async ПроверкаГлавнойСтраницы() {
    await test.step(`Проверить главную страницу`, async () => {
      await expect(this.pages.ГлавнаяСтраница.header).toBeVisible();
    });
  }
}
