import { expect, test } from "@playwright/test";
import { Pages } from "@fixtures/pages.fixture";
import { CommonSteps } from "./commonSteps.step";

export class LoginPracticeSteps {
  constructor(
    private readonly pages: Pages,
    private readonly общиеШаги: CommonSteps,
  ) {}

  async ПроверкаСтраницыПрактикаЛогин() {
    await test.step(`Проверяю страницу '${this.pages.ПрактикаЛогинСтраница.name}'`, async () => {
      await expect(this.pages.ПрактикаЛогинСтраница.header).toBeVisible();
    });
  }

}
