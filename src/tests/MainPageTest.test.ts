import { test } from '@fixtures/base.fixture';

test(
  "Проверка стартовой страницы qapractice.com",
  {
    tag: "@smoke"
  },
  async ({ ШагиГлавнаяСтраница }) => {
    await ШагиГлавнаяСтраница.ПроверкаГлавнойСтраницы();
  },
);
