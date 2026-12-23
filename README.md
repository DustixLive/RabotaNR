# RabotaNR — сайт «Шабашка Новороссия»

Статический сайт https://rabotanr.online (GitHub Pages и клон на VDS `/home/shabashka/site`).

## Страницы

- `index.html` — главная: возможности бота, роли, биржа, тарифы, безопасность, FAQ, кнопки Telegram / VK / MAX и ссылки на каналы новостей
- `rules.html` — правила сервиса и безопасность
- `privacy.html` — политика конфиденциальности

## Файлы

- `styles.css` — общие стили (тёмная тема, адаптив, анимации)
- `app.js` — мобильное меню, анимации появления, счётчики, переключатель срока тарифа, FAQ
- `LogoRabotaNR.png` — исходный логотип 1024×1024
- `logo-512.png`, `logo-192.png`, `logo-32.png`, `apple-touch-icon.png` — иконки из логотипа
- `og-image.png` — превью для соцсетей 1200×630
- `manifest.json`, `robots.txt`, `sitemap.xml`

## Деплой

Изменения — только через Git: коммит и пуш в `DustixLive/RabotaNR` (ветка `main`).
На VDS обновление: `cd /home/shabashka/site && git pull --ff-only`.
