# TSPW - Playwright + TypeScript

Фреймворк автотестирования на базе **Playwright** и **TypeScript** (Page Object + Steps + Fixtures).

## Установка и запуск

* **Установка зависимостей:** `npm install -D @playwright/test @types/node typescript dotenv`
* **Запуск всех тестов:** `npx playwright test`
* **Запуск smoke-тестов:** `npx playwright test --grep "@smoke"`
* **Режим отладки:** `npx playwright test --debug`
* **Открыть отчёт:** `npx playwright show-report`

## Структура

* `src/pages` - локаторы страниц (Page Object)
* `src/steps` - бизнес-шаги сценариев
* `src/fixtures` - фикстуры и инициализация зависимостей
* `src/tests` - тест-кейсы
