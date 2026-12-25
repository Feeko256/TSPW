import dotenv from "dotenv";
dotenv.config();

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

  async Авторизация() {
    await test.step(`Авторизуйюсь на странице '${this.pages.ПрактикаЛогинСтраница.name}'`, async () => {
      await test.step("Ввожу логин", async () => {
        await this.pages.ПрактикаЛогинСтраница.passwordField.fill(
          process.env.EMAIL!,
        );
      });
      await test.step("Ввожу пароль", async () => {
        await this.pages.ПрактикаЛогинСтраница.passwordField.fill(
          process.env.PASSWORD!,
        );
      });
      await this.pages.ПрактикаЛогинСтраница.signButton.click();
      await expect(this.pages.ПрактикаЛогинСтраница.success.isVisible());
    });
  }
}
