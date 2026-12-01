/**
 * Registered routes and their information-architecture placements.
 * Add a page here once; menu groups and parent service link lists are built
 * from these relations instead of duplicating route strings in components.
 */
export type PageId =
  | 'home'
  | 'performance'
  | 'contextual-advertising'
  | 'seo'
  | 'seo-internet-store'
  | 'targeted-advertising'
  | 'yandex-promostranitsy'
  | 'avito'
  | 'seo-category-article'
  | 'ai-optimization';

export interface SitePage {
  id: PageId;
  title: string;
  href: string;
  kind: 'page' | 'service' | 'article';
  parent?: PageId;
  menuGroup?: 'promotion' | 'blog';
  homeDirection?: boolean;
  description?: string;
  tags?: string;
}

export const sitePages: SitePage[] = [
  {
    id: 'home', title: 'Главная', href: '/', kind: 'page',
  },
  {
    id: 'performance', title: 'Performance-маркетинг', href: '/services/performance-marketing/',
    kind: 'service', menuGroup: 'promotion', homeDirection: true,
    description: 'Привлекаем целевые обращения с помощью рекламы и управляем стоимостью привлечения.',
    tags: 'Контекст · Таргет · Авито',
  },
  {
    id: 'contextual-advertising', title: 'Контекстная реклама', href: '/services/kontekstnaya-reklama/',
    kind: 'service', parent: 'performance', menuGroup: 'promotion',
    description: 'Запускаем и развиваем рекламу в Яндекс Директе с согласованными целями и аналитикой.',
    tags: 'Яндекс Директ · Поиск · РСЯ',
  },
  {
    id: 'seo', title: 'SEO-продвижение', href: '/services/seo-prodvizhenie/',
    kind: 'service', menuGroup: 'promotion', homeDirection: true,
    description: 'Развиваем видимость сайта в поиске и привлекаем тех, кто уже ищет ваши товары и услуги.',
    tags: 'Яндекс · Google · Зарубеж',
  },
  {
    id: 'ai-optimization', title: 'AI-оптимизация', href: '/services/ai-optimizaciya/',
    kind: 'service', menuGroup: 'promotion', homeDirection: true,
    description: 'Помогаем бренду быть точнее представленным в ответах ИИ и измерять динамику видимости.',
    tags: 'AI-поиск · GEO/AEO · аудит',
  },
  {
    id: 'seo-internet-store', title: 'SEO для интернет-магазинов', href: '/services/seo-internet-magazinov/',
    kind: 'service', parent: 'seo',
    description: 'Работаем с каталогом, страницами товаров и технической основой магазина.',
    tags: 'Каталог · Товары · Техническое SEO',
  },
  {
    id: 'targeted-advertising', title: 'Таргетированная реклама', href: '/services/targetirovannaya-reklama/',
    kind: 'service', parent: 'performance', menuGroup: 'promotion',
    description: 'Настраиваем продвижение в VK, MAX и Telegram под аудитории и задачи проекта.',
    tags: 'VK · MAX · Telegram',
  },
  {
    id: 'yandex-promostranitsy', title: 'Яндекс Промостраницы', href: '/services/yandeks-promostranitsy/',
    kind: 'service', parent: 'performance', menuGroup: 'promotion',
    description: 'Готовим и продвигаем статьи, чтобы объяснять продукт и привлекать заинтересованную аудиторию.',
    tags: 'Контент · Промо',
  },
  {
    id: 'avito', title: 'Продвижение на Авито', href: '/services/prodvizhenie-na-avito/',
    kind: 'service', parent: 'performance', menuGroup: 'promotion',
    description: 'Оформляем профиль и объявления, настраиваем продвижение и оцениваем обращения.',
    tags: 'Объявления · Авито Ads',
  },
  {
    id: 'seo-category-article', title: 'Как выбрать категорию каталога для SEO', href: '/articles/kategoriya-dlya-seo/',
    kind: 'article', parent: 'seo', menuGroup: 'blog',
  },
];

const pagesById = new Map(sitePages.map((page) => [page.id, page]));

export function pageHref(id: PageId): string {
  const page = pagesById.get(id);
  if (!page) throw new Error(`Unknown page id: ${id}`);
  return page.href;
}

export function menuPages(group: NonNullable<SitePage['menuGroup']>): SitePage[] {
  return sitePages.filter((page) => page.menuGroup === group);
}

export function homeDirectionPages(): Required<Pick<SitePage, 'id' | 'title' | 'href' | 'description' | 'tags'>>[] {
  return sitePages
    .filter((page) => page.kind === 'service' && page.homeDirection && page.description && page.tags)
    .map((page) => ({
      id: page.id,
      title: page.title,
      href: page.href,
      description: page.description!,
      tags: page.tags!,
    }));
}

export function childServicePages(parent: PageId): Required<Pick<SitePage, 'id' | 'title' | 'href' | 'description' | 'tags'>>[] {
  return sitePages
    .filter((page) => page.kind === 'service' && page.parent === parent && page.description && page.tags)
    .map((page) => ({
      id: page.id,
      title: page.title,
      href: page.href,
      description: page.description!,
      tags: page.tags!,
    }));
}
