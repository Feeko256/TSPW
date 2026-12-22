import { Page, Locator } from "@playwright/test";

export class LoginPractice {
  readonly header: Locator;
  readonly name: string = 'Страница практика \"Логин\"';

  constructor(page: Page) {
    this.header = page.getByRole("heading", {
      name: "Master Login Automation",
    });
  }
}
