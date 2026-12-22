import { expect, test } from "@playwright/test";
import { Pages } from "@fixtures/pages.fixture";
import { CommonSteps } from "./commonSteps.step";

export class PracticeTransferSteps {
  constructor(
    private readonly pages: Pages,
    private readonly общиеШаги: CommonSteps,
  ) {}

  async ПроверкаГлавнойСтраницы() {
    await test.step(`Проверяю страницу '${this.pages.ГлавнаяСтраница.name}'`, async () => {
      await expect(this.pages.ГлавнаяСтраница.header).toBeVisible();
    });
  }

  async ПерейтиНаСтраницуПрактик() {
    await test.step(`Перехожу на страницу практик '${this.pages.СтраницаПрактик.name}' `, async () => {
      await this.общиеШаги.НажатьКнопку("start practising");
      await expect(this.pages.СтраницаПрактик.header).toBeVisible();
    });
  }

  async ВыбратьПрактику(practiceName: string) {
    await test.step(`открываю практику '${practiceName}' `, async () => {
      await this.общиеШаги.ОткрытьПрактику(practiceName);
    });
  }
}
