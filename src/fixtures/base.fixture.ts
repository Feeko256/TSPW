import { test as base } from '@playwright/test';
import { Pages } from './pages.fixture';
import { MainPageStep } from '@steps/mainPageSteps.step';

type MyFixtures = {
  autoOpen: void;
  pages: Pages;
  ШагиГлавнаяСтраница: MainPageStep;
};

export const test = base.extend<MyFixtures>({
  page: async ({ page }, use) => {
    await page.goto('/');
    await use(page);
  },

  pages: async ({ page }, use) => {
    await use(new Pages(page));
  },

  ШагиГлавнаяСтраница: async ({ pages }, use) => {
    await use(new MainPageStep(pages));
  },
});

export { expect } from '@playwright/test';
