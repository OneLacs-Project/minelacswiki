# MineLacs Wiki

![Website](https://img.shields.io/website?url=https%3A%2F%2Fwiki.minelacs.online%2F&up_message=%D0%90%D0%BA%D1%82%D0%B8%D0%B2%D0%BD%D0%BE&down_message=%D0%9D%D0%B5%20%D0%90%D0%BA%D1%82%D0%B8%D0%B2%D0%BD%D0%BE&style=for-the-badge&label=%D0%A1%D1%82%D0%B0%D1%82%D1%83%D1%81&link=https%3A%2F%2Fwiki.minelacs.online%2F)

Официальная вики Minecraft-проекта **MineLacs**: [https://wiki.minelacs.online/](https://wiki.minelacs.online/)  
Основной сайт проекта: [https://minelacs.online/](https://minelacs.online/)

## Структура проекта

- `docs/wiki/` — основная энциклопедия, сезоны, архив и гайды
- `docs/rules/` — правила сервера и терминология
- `docs/brewery/` — механики и рецепты плагина Brewery
- `docs/public/` — статические медиа-ассеты, иконки и `CNAME`
- `docs/.vitepress/` — конфигурация VitePress, сайдбары и кастомная тема

## Локальный запуск

Требуется Node.js `>= 20`.

```bash
npm ci
npm run docs:dev      # запуск локального dev-сервера
npm run docs:build    # сборка в docs/.vitepress/dist
npm run docs:preview  # предпросмотр собранного сайта
```

## Медиа-рекомендации

- Используйте имена файлов в нижнем регистре без пробелов и кириллицы.
- Предпочитайте форматы WebP / AVIF для скриншотов и WebP-анимации вместо тяжёлых GIF.
- Добавляйте `description` в YAML frontmatter новых страниц и осмысленный `alt` к изображениям.
