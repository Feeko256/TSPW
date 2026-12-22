import { Page, Locator } from "@playwright/test";

export class LoginAutomationPractice {
  readonly header: Locator;
  readonly name: string = "Практика: Логин";

  constructor(page: Page) {
    this.header = page.getByRole("heading", {
      name: "Master Login Automation",
    });
  }
}
