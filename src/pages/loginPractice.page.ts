import { Page, Locator } from "@playwright/test";

export class LoginPractice {
  readonly header: Locator;
  readonly name: string = 'Страница практика \"Логин\"';
  readonly page: Page;

  readonly emailField: Locator;
  readonly passwordField: Locator;
  readonly signButton: Locator;
  readonly success: Locator;

  constructor(page: Page) {
    this.page = page;
    this.header = page.getByRole("heading", {
      name: "Master Login Automation",
    });
    this.emailField = page.getByTestId("login-email");
    this.passwordField = page.getByTestId("login-password");
    this.signButton = page.getByTestId("login-submit");
    this.success = page.getByTestId("login-success");
  }
}
