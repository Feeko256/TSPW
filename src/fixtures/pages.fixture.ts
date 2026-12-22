import { MainPage } from "@pages/main.page";
import { Page } from "@playwright/test";

export class Pages {
  readonly ГлавнаяСтраница: MainPage;

  constructor(page: Page) {
    this.ГлавнаяСтраница = new MainPage(page);
  }
}
