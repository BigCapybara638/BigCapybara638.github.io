# Семён Павлов · портфолио

[Открыть сайт](https://bigcapybara638.github.io/) · [Проекты](https://bigcapybara638.github.io/#projects) · [Android](https://bigcapybara638.github.io/Pavlov-RU-Android.pdf) · [Java / Backend](https://bigcapybara638.github.io/Pavlov-RU.pdf) · [English CV](https://bigcapybara638.github.io/Pavlov-EN.pdf)

Портфолио на React, TypeScript и Vite. В карточках проектов есть скриншоты, разборы решений и ссылки на исходники. Можно переключаться между русским и английским.

## Локальный запуск

Используйте Node.js 24 и npm.

```sh
npm ci
npm run dev
```

Для сборки и проверки обеих языковых версий в Chromium выполните:

```sh
npx playwright install chromium
npm run build
npm test
```

Тест проверяет сайт и автономный HTML на пяти ширинах окна от 320 до 1440 пикселей, открывает карточки и сертификаты, скачивает резюме.

## Обновление

- [data.ts](data.ts) и [cases.ts](cases.ts) — тексты и проекты.
- [public](public) — скриншоты, сертификаты, локальные шрифты и PDF. Команда `npm run resume` пересоздаёт только английский PDF через Chromium. Обе русские версии обновляются вручную из экспортов hh.ru.
- [Сборка](offline.mjs) дополнительно создаёт локальную копию `Semyon-Pavlov.html` с вложенными ресурсами.

После отправки изменений в `main` [GitHub Actions](.github/workflows/pages.yml) собирает сайт и публикует содержимое `dist` на GitHub Pages.
