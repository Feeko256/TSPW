import { LoginPractice } from "@pages/loginPractice.page";
import { MainPage } from "@pages/main.page";
import { PracticeSites } from "@pages/practiceSites.page";
import { Page } from "@playwright/test";

export class Pages {
  readonly page: Page;
  readonly ГлавнаяСтраница: MainPage;
  readonly СтраницаПрактик: PracticeSites;
  readonly ПрактикаЛогинСтраница: LoginPractice;

  constructor(page: Page) {
    this.page = page;
    this.ГлавнаяСтраница = new MainPage(page);
    this.СтраницаПрактик = new PracticeSites(page);
    this.ПрактикаЛогинСтраница = new LoginPractice(page);
  }
}
