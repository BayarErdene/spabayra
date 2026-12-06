# spabayra — Mongolian Food Composition Database (SPA)

Хүнсний найрлагын мэдээллийн сангийн Single Page Application. Номын 2-р бүлгийн 2.1–2.5 хэсгийг хэрэгжүүлсэн:

| Хэсэг | Агуулга |
|-------|---------|
| 2.1 | Router бүхий SPA суурь (`index.html`, `app.js`, `router.js`, `routes.js`) |
| 2.2 | Page файлуудыг `pages/` хавтсанд салгах |
| 2.3 | `renderPageLayout` (layouts/pageLayout.js) |
| 2.4 | Navbar (Bulma + Sass) |
| 2.5 | i18n — Монгол / Англи хэл солих |

## Ажиллуулах

```bash
npm install          # bulma, sass, fontawesome, http-server суулгана
npm run build:css    # src/scss/main.scss -> src/css/main.css (эсвэл npm run sass — watch)
npm start            # http://localhost:8080
```

> ES module (`type="module"`) ашигласан тул `index.html`-ийг шууд (file://) нээж болохгүй, заавал local server-ээр нээнэ.

## Бүтэц

```
spabayra/
├── package.json
└── src/
    ├── index.html
    ├── css/main.css          (compile хийгдсэн)
    ├── scss/main.scss
    ├── img/icon/icon.png
    └── js/
        ├── app.js  router.js  routes.js  fontawesomeall.min.js
        ├── pages/        overview, search, calculation, books, contact, notFound
        ├── layouts/      pageLayout.js
        ├── components/   navbar.js
        └── i18n/         i18n.js, translations.js
```
