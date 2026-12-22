import { Page, Locator } from "@playwright/test";

export class PracticeSites {
  readonly header: Locator;
  readonly name: string = "Страница практик";

  constructor(page: Page) {
    this.header = page.getByRole("heading", {
      name: "Practice sites",
    });
  }
}
