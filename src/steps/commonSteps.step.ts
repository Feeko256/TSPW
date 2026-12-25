import { expect, Page, test } from "@playwright/test";

export class CommonSteps {
  constructor(private readonly page: Page) {}

  async НажатьКнопку(buttonName: string) {
    await test.step(`Нажимаю кнопку '${buttonName}'`, async () => {
      await this.page.getByRole("link", { name: buttonName }).click();
    });
  }

  async ОткрытьПрактику(practiceName: string) {
    await test.step(`Открываю практику '${practiceName}'`, async () => {
      /* const openBtn = this.page
        .locator('xpath=//*[@class="qa-grid"]/*')
        .filter({
          has: this.page.getByRole("heading", {
            name: `${paracticeName}`,
            exact: true,
          }),
        })
        .getByRole("link", { name: "open site" });*/

      /*await this.page
        .locator(`//article[.//*[.='${paracticeName}']]//a`)
        .click();*/

      // await openBtn.waitFor({ state: "visible" });
      //  await openBtn.click();

      await this.page
      .getByRole("article")
      .filter({ has: this.page.getByRole("heading", { name: practiceName, exact: true }) })
      .getByRole("link", { name: "open site" })
      .click();
    });
  }
}
