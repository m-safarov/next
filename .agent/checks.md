# Кадр · Проверка 12 декабря 2026

## Экраны

- [Афиша](front.jpg) и [мобильная версия](mobile.jpg). 64 фильма, 359 сеансов, 14 360 мест. Поиск, избранное в браузере, смена языка без изменения адреса, перелистывание, сворачивание постеров. Кнопка входа убрана.
- [Расписание](schedule.jpg). Фильтры и переход сразу к выбранному сеансу.
- [Выбор мест](tier.jpg). Объёмные кресла, экран с кадром фильма, расчёт итога. [Подтверждение](receipt.jpg).
- [Вход](login-desktop.jpg). /login, логин admin. Для смены пароля запустите `npm --prefix D:/bekend run password` и введите пароль дважды. Для локальной версии задан запрошенный тестовый пароль. Не подходит для публикации.
- [Изменение цены и категории](admin.jpg), [бронь в админке](bookings.jpg). Время обновления до 12 секунд при открытой активной вкладке без модальной формы.

## Результаты

- На localhost:3000 и localhost:999 проверены реальные данные, прямой адрес /login и отсутствие кнопки, прокрутка афиши, фильтры, все слайды на RU/TJ/EN и сохранение выбора при смене языка. Edge, ширина от 320 до 1536, без физического телефона.
- npm run build, eslint src, git diff --check пройдены. Node backend — node --test movie.test.js password.test.js, 5 успешных тестов.
- .agent/check.cjs, .agent/admin-check.cjs, .agent/catalog-check.cjs — реальные процессы Node и Next, временные копии JSON. Проверены создание и изменение фильма, удаление, отмена, валидация, авторизация, выбор билетов, 25 + 50 = 75, конфликт 409, изменение категории и цены, приход заявки с тем же номером. Для прототипа проверена блокировка брони. .agent/live.cjs — проверка локальных серверов без записи брони.
- Сеансы на 13–25 декабря учебные. Один сервер на файл JSON. Трейлеры открываются по внешним ссылкам, воспроизведение каждого не проверялось.

## Исходные файлы

- D:/next/next.config.ts
- D:/next/package-lock.json
- D:/next/package.json
- D:/next/src/app/globals.css
- D:/next/src/app/layout.tsx
- D:/next/src/app/page.tsx
- D:/next/src/components/DialogAdd.tsx
- D:/next/src/components/DialogEdit.tsx
- D:/next/src/server/user.server.actions.ts
- D:/next/public/Manrope-OFL.txt
- D:/next/public/Manrope.ttf
- D:/next/src/app/admin/AdminPanel.tsx
- D:/next/src/app/admin/Inventory.tsx
- D:/next/src/app/admin/Tickets.tsx
- D:/next/src/app/admin/admin.module.css
- D:/next/src/app/admin/page.tsx
- D:/next/src/app/loading.tsx
- D:/next/src/app/login/page.tsx
- D:/next/src/components/Cinema.tsx
- D:/next/src/components/Hall.module.css
- D:/next/src/components/Hall.tsx
- D:/next/src/components/Language.tsx
- D:/next/src/components/MovieDetails.tsx
- D:/next/src/components/Poster.tsx
- D:/next/src/components/Spotlight.tsx
- D:/next/src/components/catalog.ts
- D:/next/src/components/ui/Icon.tsx
- D:/next/src/components/ui/button.tsx
- D:/next/src/components/ui/skeleton.tsx
- D:/bekend/package.json
- D:/bekend/src/nodes.json
- D:/bekend/src/server.js
- D:/bekend/src/router.js
- D:/bekend/src/store.js
- D:/bekend/src/password.js
- D:/bekend/src/set-password.js
- D:/bekend/movie.test.js
- D:/bekend/password.test.js

## Источники

- TMDB, адреса изображений в D:/bekend/src/nodes.json. Показы и цены заданы локально.
- Manrope — google/fonts b31870aff700ab7a1d74fa0c6887d95beb9e0037, https://github.com/google/fonts/tree/b31870aff700ab7a1d74fa0c6887d95beb9e0037/ofl/manrope
  - Manrope.ttf SHA256 3ae11c49db0455a3cc33e37d380f20fdb8c7f8b41dc07625c177e3d87a9d6ae6
  - OFL.txt SHA256 58172e0c0fac2cda8a37b348164bb55e44b0e69051e557e92b1d3f6910141f7b
- https://registry.npmjs.org/animejs/-/animejs-4.2.2.tgz SHA256 27a241de6dd465677249bcf2de273d6c7888cbb227b5b2812695e0407cfc5fe4
- shadcn/ui base-nova, адаптированы button и skeleton с существующим Base UI.

## Залы и демо-оплата

- Три типа залов на фильм, оригинальные цены и обе существующие брони сохранены. Новые сеансы и расписание для учебной версии.
- [Демо-карта](payment.jpg), [оборот](flip.jpg), [светлая тема](light.jpg).
- Изменения в D:/next/src/components/Checkout.tsx, Checkout.module.css, Hall.tsx, Hall.module.css, MovieDetails.tsx, Cinema.tsx, CatalogControls.tsx, catalog.ts, ui/Icon.tsx. Стили src/app/catalog.css, layout.tsx, globals.css. Также изменены src/app/page.tsx, login/page.tsx, admin, src/server/user.server.actions.ts, D:/bekend/src/nodes.json, src/router.js, movie.test.js.
- D:/next/.agent/tiers.cjs на работающих localhost:3000 и :999 — 64 ID, страницы, фильтры, обе темы, три зала, переворот и отмена. Реальная запись при тесте только во временные JSON в отдельных процессах.
- D:/next/.agent/check.cjs — фиксация двух билетов после нажатия оплаты, проверка суммы, отсутствие записи при отмене, конфликт, код и возврат на афишу. admin-check.cjs — появление той же демооплаты в админке. catalog-check.cjs — десктоп и мобильная ширина. ESLint, сборка и 5 тестов backend успешно.
- Реквизиты карты остаются в состоянии React, сервер получает только ID сеанса, выбранные места, цены, сумму и признак demo. Денежной операции нет.

### Источники и лицензии карты

- https://codepen.io/Aiyannisar/pen/NWQmKeV — адаптация React по авторскому архиву https://github.com/aiyannisar/animated-visa-card/tree/af17eeabbe9b6eacf65a6d9377459b7e4f49788b
- https://github.com/muhammederdem/credit-card-form/tree/835def221257709cc06975fc3b8f8aeac1c39a52 — оригинальные фоны, чип и логотипы. Обе лицензии в public/card.
- SHA256
- 14.jpeg d613a336c3fc8cb9c71b835627b19d1772c8347b7633f43de97351d31ecc65bf
- 4.jpeg d332249cbefcb7a023ac3aa1520c24764a450101def7d5478e7f59d64068c291
- 9.jpeg bef53fa7f8374497d354c6ee3cc6b1a1fb6aa8ab4baed2263a7bd2b8124e3281
- chip.png 612d3c3f8efad0b9073b164950a2c3b5ed6d73e214fe539e6c21b4f18fed0ad8
- mastercard.png dda8c450653a7eca32409d184148f7cc798b3e4c88f34a590043249fe11455b1
- MIT-card.txt 7385c2999f9556ac1436220b18c25b66a0f384ab7ada8eeeebbda32a927fb772
- MIT-credits.txt 0d1fb982d05ae7012ddb7ccee3b95b58238b7878c004ad8aad8ed904b38c3526
- visa.png 1a9548347c9b338b3168bc5eb94c8206490a3462efc3c674632e9e9236785d54
- visa-reference.zip b23cb96ee5ceadcf6076e43e4d82374ab3fd9665d8a66cf0580ee8f8ae6a4192

## 3D-зал и билет, 12 декабря 2026
Экран фильма, блок выбора места. D:/next/src/components/Hall.tsx, Hall.module.css, Auditorium.tsx, Auditorium.module.css, cinemaScene.ts, cinemaRoom.ts, SeatPass.tsx, SeatPass.module.css. Зависимости в D:/next/package.json и package-lock.json. Без изменений API и данных в этой задаче.
- npm run build, ESLint src и git diff --check прошли.
- D:/next/.agent/experience.cjs прошёл в Edge, 1400×1024 и эмуляция 375×812. Камера, повторный выбор и сброс, перетаскивание мышью и пальцем, переключение зала, 360°, шаг 90° при уменьшении движения. PASS no runtime errors or writes.
- D:/next/.agent/room-check.cjs на локальном dev. PASS fullscreen and exit. PASS WebGL2 unavailable, regular seat selection still works. Данные не менялись.
- D:/next/.agent/check.cjs на настоящем сервере с отдельной копией данных. 25 + 50 = 75, отмена, сброс, демо-карта, бронь, конфликт 409, админка. Оплата остаётся демонстрационной.
- Видео Edge D:/next/.agent/Kadr-360.mp4, 1400×940, 12.87 с. Снимки 3d-luxe.jpg, 3d-seat.jpg, 3d-full.jpg, experience-mobile-seat.jpg.
- https://registry.npmjs.org/three/-/three-0.180.0.tgz SHA256 ad66d724565ee29a2467277fa84daa5ed0211d6b8d446e9ef29f6bae0cd14144
- https://registry.npmjs.org/@types/three/-/three-0.180.0.tgz SHA256 3cf5efbae2977db0b26cbe8a7c0dd80bde07ac45cd2503c39f83dc397dd20401

12.12.2026. Завершено. 124 фильма, 539 сеансов, 5×9 кресел, панорама по клику, SOFTCLUB, /orders, возврат и три раздела админки. Проверено на изолированном Node API и в Edge. Три старых заказа сохранены. Полный отчёт и список изменений D:/next/.agent/Kadr-report.md. Видео D:/next/.agent/Kadr-3D-9.mp4.

## 12.12.2026 · Санҷиши такрории тугмаҳо

| Бахш | Натиҷа | Далел |
|---|---|---|
| Афиша, постерҳо, ҷадвал, филтрҳо, забонҳо, чиптаҳо | PASS | node .agent/buttons.cjs, live.cjs, catalog-check.cjs, tiers.cjs. Ду постери паҳлӯӣ аввал клик намегирифтанд. Пас аз ислоҳи CSS ҳар ду тараф дар 375 ва 1440 px гузаштанд. |
| Толор ва идоракунии 360° | PASS | experience.cjs, room-check.cjs дар нусха. Клавиатура, ламс, муш, экрани пурра дар компютер ва бе WebGL2. |
| Брон ва бекоркунӣ | PASS | node .agent/check.cjs бо нархҳои ҷудошуда. 75 сомонӣ, 409, SOFTCLUB, корт, баргардонидани намоишӣ бо соати пешбурдашуда. |
| Админка | PASS | admin-check.cjs ва санҷишҳои иловагӣ дар хотира. 10 гурӯҳ. Воридшавӣ, филмҳо, фармоишҳо, нарх, навъ, банд ва озод кардан. |
| Сервер | PASS | node --test .agent/order-api.cjs 8/8. 248 суроғаи тасвир бо HTTP 200. |
| Сохтан | PASS | npm run build, git diff --check бо огоҳии LF/CRLF. |
| Телефони ҷисмонӣ, навозиши ҳамаи трейлерҳо | open | Эмулятсияи мобилӣ ва кушодани ду пайванд дар Edge санҷида шуд. |

## Shadcn UI

12.12.2026 · D:/next · exam_B+F+KINO

| Санҷиш | Натиҷа | Далел |
| --- | --- | --- |
| HTML берун аз components/ui | PASS | node .agent/ui-check.cjs · 25 TSX files, 0 native JSX tags |
| Сохтан | PASS | npm run build, TypeScript, eslint src, git diff --check (LF/CRLF) |
| Афиша ва забонҳо | PASS | buttons.cjs, catalog-check.cjs, tiers.cjs, live.cjs. Дар live.cjs интизори пӯшида шудани рӯйхати пешина ва муқоисаи қимат илова шуд. |
| Толор ва чипта | PASS | experience.cjs, room-check.cjs, check.cjs. Edge, интихоби ҷой, тахфиф, 409, бекоркунӣ ва прототип. |
| Админка | PASS | admin-check.cjs 5/5. Dialog ва AlertDialog, санҷиши сабт дар нусхаи JSON. |
| Намуди экран | PASS | 8 ҷуфт акс дар .agent/shadcn-before-* ва shadcn-after-*. Аксҳои ниҳоии shadcn-home.png ва shadcn-mobile.png бе нишонаи Next.js. Телефон дар Edge тақлид шудааст. |

Файлҳои ин гузариш

- components.json, next.config.ts, package.json, package-lock.json, src/lib/utils.ts
- src/components/ui/ — alert-dialog.tsx, alert.tsx, badge.tsx, button-group.tsx, button.tsx, card.tsx, dialog.tsx, empty.tsx, field.tsx, Icon.tsx, input.tsx, label.tsx, layout.tsx, LICENSE.md, Select.tsx, skeleton.tsx, table.tsx, textarea.tsx, typography.tsx
- src/app/ — globals.css, layout.tsx, loading.tsx, admin/AdminPanel.tsx, admin/Inventory.tsx, admin/Tickets.tsx, admin/admin.module.css, login/page.tsx, orders/Tickets.tsx
- src/components/ — Auditorium.tsx, CatalogControls.tsx, Checkout.tsx, Checkout.module.css, Cinema.tsx, DialogAdd.tsx, Hall.tsx, Language.tsx, MovieDetails.tsx, Poster.tsx, SeatPass.tsx, Spotlight.tsx
- .agent/ — ui-check.cjs, admin-check.cjs, live.cjs, check.cjs, graph.md, progress.md, checks.md. Манбаъ ва SHA-256 дар shadcn-registry/sources.json ва shadcn-registry/npm.json.
