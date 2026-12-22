
import { test as base } from '@playwright/test';
import { Pages } from './pages.fixture';
import { PracticeTransferSteps } from '@steps/practiceTransferSteps.step';
import { CommonSteps } from '@steps/commonSteps.step';
import { LoginPracticeSteps } from '@steps/loginPracticeSteps.step';

type MyFixtures = {
  autoOpen: void;
  pages: Pages;
  ШагиГлавнаяСтраница: PracticeTransferSteps;
  ОбщиеШаги: CommonSteps;
  ПрактикаЛогинШаги: LoginPracticeSteps;
};

export const test = base.extend<MyFixtures>({
  page: async ({ page }, use) => {
    await page.goto('/');
    await use(page);
  },

  pages: async ({ page }, use) => {
    await use(new Pages(page));
  },

  ШагиГлавнаяСтраница: async ({ pages, ОбщиеШаги }, use) => {
    await use(new PracticeTransferSteps(pages, ОбщиеШаги));
  },
  
  ОбщиеШаги: async ({ page }, use) => {
    await use(new CommonSteps(page));
  },
  
  ПрактикаЛогинШаги: async ({ pages, ОбщиеШаги }, use) => {
    await use(new LoginPracticeSteps(pages, ОбщиеШаги));
  },
});

export { expect } from '@playwright/test';
