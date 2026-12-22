import { Page, Locator } from "@playwright/test";

export class MainPage {
  readonly header: Locator;
  readonly name: string = "Главная страница";

  constructor(page: Page) {
    this.header = page.getByRole("heading", {
      name: "Pages built to be automated.",
    });
  }
}
