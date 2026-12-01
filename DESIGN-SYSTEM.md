# Дизайн-система «Простор»

Живая библиотека — `/design-system/`. Каждый вариант можно открыть отдельно или внутри iframe. Ссылка с фрагментом сохраняет выбор: `/design-system/#faq`. Примеры услуг получают настоящие записи контента и используют тот же `PageBlocks`, что и публичные страницы. Поле `data-source` примера указывает реальную страницу-источник.

## Основы оформления

| Элемент | Правило |
| --- | --- |
| Цвет | `--color-paper` — фон, `--color-ink` — основной текст, `--color-red` — акцент, `--color-red-deep` — тёмный акцент. Карточки используют `--color-card`, разделители — `--color-border`, примечания — `--color-note` и `--color-note-dark`. |
| Типографика | Steelfish — заголовки, Onest — текст, JetBrains Mono — кнопки и служебные подписи. Используйте `--type-h1` … `--type-h6`, `--type-body`, `--type-label`, `--type-button`. |
| Внешние поля | `--gutter`: минимум 48 px на широком экране (контент до 1600 px), 30 px до 1000 px включительно, 21 px до 680 px включительно. У вложенного блока поле учитывается один раз. |
| Внутренние направляющие | Центр страницы и линии в 80 px слева/справа: `--guide-center`, `--guide-offset`, `--guide-left`, `--guide-right`. При симметричных полях они совпадают с центром окна. `--guide-columns` и `--guide-gap` задают левую колонку до линии `центр − 80` и начало правой на линии `центр + 80`. Дополнительные межколоночные промежутки не прибавляются к этим координатам. |
| Интервалы | `--section-space-y` — внешний ритм, `--section-content-gap` — расстояние от заголовка до содержимого, `--space-*` — внутренние интервалы. |
| Заголовок и пояснение | `section-heading-pair` использует общие направляющие; до 760 px колонки складываются. `HeadingText` выделяет переданный смысловой фрагмент `accent`. У кейсов акцент контурный. |
| Адаптив | Типовые строки направлений складываются до 1000 px; длинные названия, бейджи и CTA переносятся внутри своих компонентов. Крошки занимают собственную высоту в ServiceHero. |
| Интерактивность | FAQ использует `details`. Карусель ProcessCards — отдельный документированный режим с прокруткой на телефоне. StageTimeline сохраняет закрепление и переключение этапов при прокрутке. |

Токены находятся в `src/styles/global.css`; стили общих блоков услуг — в `src/styles/performance.css` и самих компонентах. Оболочка — BaseLayout, клиентское поведение — `src/scripts/home.ts`. В стилях блоков нет условий по slug, URL или ID секции.

## Как сгенерировать ещё одну услугу

1. Скопируйте **только** `src/content/services/kontekstnaya-reklama.md` в `src/content/services/<новый-slug>.md`. Имя файла становится URL `/services/<новый-slug>/`; `.astro`, CSS и JS для новой страницы не нужны.
2. Замените `title`, `description` и содержимое `blocks`. Порядок списка задаёт порядок секций. Уберите ненужные блоки и необязательные CTA. Для тестовой/пилотной страницы задайте `noindex: true`.
3. Обновите якоря в `id`, `aliases` и ссылках. `id` отвечает за адрес, а не оформление. Если его нет, используется тип блока и суффикс повторения. `navLabel` задаёт подпись меню; `null` исключает блок из навигации. Крошки — массив ссылок `breadcrumbs`, текущая подпись — `breadcrumbLabel`. Навигация собирается из фактических секций, включая SEO-хаб.
4. Выберите существующие `caseIds` из `src/content/cases/`. Сохраните ID и контракт `<image-slot>` в материалах кейсов. Изображения разместите в `public/`; пути указывайте от корня сайта. Для нового кейса создайте собственный уникальный `slotId`.
5. Если услуга должна попасть в общие меню и подборки направлений, добавьте декларативную запись в `src/data/site-pages.ts`. Для самого URL и сборки страницы это не требуется.
6. Откройте страницу на 390, 820 и 1440 px; проверьте длинный заголовок, одну карточку, отсутствие CTA, ссылки и навигацию. После законченной группы правок выполните `npm run check` и `npm run build`.

Общий маршрут `src/pages/services/[slug].astro` обслуживает коллекции `services` и `seo`. Два файла с одним slug в этих коллекциях запрещены. Ручной `.astro` с таким же URL создавать нельзя. Схемы — `src/content/schema.ts`, рендерер — `src/components/content/PageBlocks.astro`.

```yaml
---
title: Новая услуга — Простор
description: Описание услуги для поиска.
noindex: true
blocks:
  - type: hero
    heading: Новая услуга
    description: Какую задачу бизнеса решаем.
    visualPreset: static
    primaryCTA: { label: Обсудить задачу, href: '#contacts' }
  - type: process
    id: plan
    navLabel: План
    heading: С чего начнём
    items:
      - title: Диагностика
        description: Уточняем задачу и исходные данные.
        duration: До предложения
        label: На выходе
        detail: Согласованные приоритеты
  - type: cases
    heading: Опыт команды
    caseIds: [legal-company]
  - type: contacts
    heading: Обсудим задачу
    description: Расскажите о проекте.
    serviceRequest: true
---
```

Содержание — текст и смысловые поля. HTML, CSS, классы оформления, размеры и скрипты в данных не допускаются. Схема проверяет неизвестные поля, пустые строки, формат якорей, повторения ID и ложные ссылки `#`. `description` и CTA необязательны у поддерживающих это блоков. Результат с отсутствующим полем обрабатывает компонент, без CSS-исключения на странице.

## Поддержанные типы

У всех типов доступны `id`, `aliases` и `navLabel`. У блоков с заголовком — `heading`, необязательные `description` и смысловой `accent`, где это применимо.

| type | Компонент / композиция | Содержательные поля и пример |
| --- | --- | --- |
| hero | ServiceHero → SiteHeader + HeroContent | `heading`, `accent`, `accentPrefix`, `description`, `primaryCTA`, `secondaryCTA`, `breadcrumbs`, `breadcrumbLabel`, `additionalLabel`, `additionalAccent`. `/design-system/service-hero/` |
| tasks | BusinessTasks | `items` с title/description, необязательными note/noteLabel; `photo`, `caption`, `cta`, `lead`. `description` имеет приоритет над прежним `lead`, пустой абзац не выводится. `reverse` — зеркальная композиция. `/design-system/tasks/`, `/design-system/tasks-reversed/`, `/design-system/md-tasks/` |
| matrix | Section + ServiceDecisionMatrix | `items`, `ariaLabel`, `note`. Общая внешняя обёртка, заголовок и сноска. `/design-system/matrix/` |
| process | Section + ProcessCards | `items`: title/description/duration/label/detail. `carousel` — сетка или карусель; `note`. `/design-system/process/`, `/design-system/carousel/` |
| directions | ServiceChannels → Section + DirectionRows | `items`: title/description/href/tags/badge; необязательная общая строка `featured` с title/description/label/cta. `/design-system/channels/` |
| budget | Section + BudgetCriteria | `principle`, `principleDescription`, `items` с label/title/description/href. Собственная плашка остаётся частью назначения BudgetCriteria. `/design-system/budget/` |
| cards | Section + ServiceCardGrid | `items` с title/description, дополнительным `note`, `cta`, label/detail. `featured` — общий механизм с пояснением и CTA, `note` — примечание к секции. `/design-system/platform-cards/` |
| channel-fit | ChannelFit | `kicker`, `paragraphs`, `cta`. Единая вставка «когда канал не подходит» для Авито, Промостраниц и SEO. `/design-system/channel-fit/` |
| metrics | Metrics | `items` с title/description, `note`; единая тёмная композиция. Число показателей определяет содержимое, slug не меняет тему. `/design-system/metrics/` |
| timeline | StageTimeline | `items` с title/description/short/phase/image, необязательными duration/label/detail; `note`. `/design-system/timeline/` |
| cases | Cases | `caseIds` в нужном порядке, `cta`, `note`; `cardCTA` сохраняет явное действие карточек, например обсуждение смежного опыта на AI-услуге. Материалы без реальной страницы показываются без ссылки. `/design-system/cases/` |
| pricing | Pricing | `items` с label/title/description, необязательный `extra` с пояснением и CTA. `/design-system/pricing/` |
| packages | PackagePricing | `items` с name/budget/price/detail, `note`, необязательный общий `cta`. `/design-system/package-pricing/` |
| faq | Faq | `items` с question/answer и необязательный `cta`. `/design-system/faq/` |
| expert | ExpertContactForm | Заголовок консультации; существующие каналы связи общие для сайта. `/design-system/expert/` |
| contacts | Contacts + Footer | `serviceRequest`, `scenarioOptions`, `submitLabel`, необязательный `brief` с heading/secondLine/description/cta. `/design-system/md-contacts/` |
| blog | Section + BlogArticles | От 1 до 3 `posts` с image/date/title/description/section/href. Ссылка у публикации, `allHref` и `allLabel` необязательны. Без адреса отображается материал без перехода. `/design-system/blog-md/`, `/design-system/articles/` |
| analytics | AnalyticsShowcase | `image`, `imageAlt`, заголовок и описание. `/design-system/analytics/` |
| certificates | Certificates | `items` с src/alt. `/design-system/certificates/` |
| team | TeamReviews | Общая команда и отзыв. `/design-system/team/` |
| seo-hub | SeoHubDetails → PageBlocks | Сохраняет Markdown-контракт approach/work/metrics/pricing/directions/notFor. Вложенные секции используют те же matrix/timeline/tasks/packages/directions/channel-fit. При заданном id их якоря получают его префикс. `/design-system/seo-hub/` |

`hero.visualPreset`: `performance` (иллюстрация из частиц) или `static` (без неё). `particleShape`: `pyramid`, `direct`, `target`, `spiral`, `avito`, `hourglass`. Форма иллюстрации меняет рисунок, но не размеры H1 и области иллюстрации. Формы допускаются схемой и библиотечным компонентом одинаково.

Ссылки имеют поля `label` и `href`. Для `descriptionLinks` у общих секций передавайте ссылку с label, совпадающим с фрагментом description: рендерер сохранит переход внутри текста без HTML.

## Главная, статьи и кейсы

Главная сохраняет свою композицию HeroLight, Services, Cases, Process, TeamReviews и Contacts; её внутренние DirectionRows, ProcessCards, SiteHeader и формы общие с библиотекой. Исторический HTML используется только для сверки главной; runtime `support.js` не подключается.

Статьи остаются в `src/content/articles/`. После frontmatter сохраняется обычное тело Markdown; после него выводятся типизированные блоки. SEO-страницы остаются в `src/content/seo/`. Эталоны — `seo-internet-magazinov.md`, `seo-prodvizhenie.md` и `articles/kategoriya-dlya-seo.md`. Существующие пилоты сохраняют `noindex: true`.

Каждый кейс хранится один раз в `src/content/cases/<ID>.md`. Его `slotId`, изображение, название и результат переиспользуются во всех подборках; `href` добавляется только после появления настоящей страницы кейса.

## Формы и внешние зависимости

Согласованного HTTP-приёмника заявок нет. Contacts и ExpertContactForm проверяют имя, почту или телефон, согласие и вложение; готовят письмо в существующую почту `ork@prosto-r.ru`. Пользователь проверяет и отправляет письмо в своей почтовой программе. Выбранный файл нужно приложить вручную. Поля не очищаются; подготовка письма не обозначается как успешная доставка.

Внешняя отправка зависит от почтовой программы пользователя. Для настоящей серверной отправки необходимо отдельно согласовать приёмник и его контракт; успех разрешён только после положительного ответа сервера. Ссылок на отсутствующую политику или отдельный бриф нет. Существующие общие контакты находятся в `src/data/site-contacts.ts`.

## Как расширять систему

Сначала передавайте новые данные существующему типу. Новый компонент нужен только при конкретном ограничении API. В той же группе изменений обновите схему, PageBlocks, этот документ, запись `src/data/design-system.ts` и живой пример `src/pages/design-system/[example].astro`. Не добавляйте отдельный маршрут, копию сетки или CSS по slug/ID ради новой услуги.

В этом рефакторинге Section объединяет повторные внешние обёртки и сноски; ServiceCardGrid получил индивидуальные ссылки и второе пояснение (BudgetCriteria для этого добавлял бы лишнюю плашку); ChannelFit объединяет три вставки об ограничениях канала. Карта маршрутов и компонентов — [docs/refactor-coverage.md](docs/refactor-coverage.md).
