import { getEntry, getCollection } from 'astro:content';
import { seoHubBlocks } from '../content/seo-hub';
import type { ContentBlock } from '../content/schema';

interface Example {
  block?: ContentBlock;
  source?: string;
  sourceHref?: string;
  slug: string;
  label: string;
  code: string;
}

interface Entry {
  id: string;
  title: string;
  description: string;
  examples: Example[];
}

function example(slug: string, code: string, label = 'Пример'): Example {
  return { slug, label, code };
}

const library: Entry[] = [
  { id: 'hero', title: 'Первый экран', description: 'Заголовок, предложение и основные действия. У обеих композиций общие SiteHeader и HeroContent.', examples: [example('home-hero', '<HeroLight />', 'Главная'), example('service-hero', '<ServiceHero {...hero} />', 'Performance-маркетинг'), example('contextual-hero', '<ServiceHero {...contextualHero} />', 'Контекстная реклама'), example('ai-optimization-hero', '<ServiceHero {...aiOptimizationHero} />', 'AI-оптимизация · песочные часы')] },
  { id: 'header', title: 'Шапка и навигация', description: 'Логотип, меню и переходы между разделами страницы.', examples: [example('header', '<SiteHeader activeSection="services" />')] },
  { id: 'directions', title: 'Каталог направлений', description: 'Список направлений с описаниями, тегами и ссылками. Обе композиции используют DirectionRows.', examples: [example('directions', '<Services items={directions} />', 'Главная'), example('channels', '<ServiceChannels items={subservices} />', 'Услуга')] },
  { id: 'cases', title: 'Кейсы', description: 'Подборка проектов с фотографиями и измеримыми результатами.', examples: [example('cases', '<Cases items={cases} />')] },
  { id: 'process', title: 'Процесс в карточках', description: 'Этапы с длительностью и результатом. На главной используется карусель.', examples: [example('process', '<ProcessCards items={process} inset={false} />', 'Сетка'), example('carousel', '<ProcessCards items={process} carousel />', 'Карусель')] },
  { id: 'expert', title: 'Консультация эксперта', description: 'Форма обсуждения задачи со специалистом.', examples: [example('expert', '<ExpertContactForm id="expert" />')] },
  { id: 'team', title: 'Команда и отзыв', description: 'Карточки специалистов и отзыв клиента.', examples: [example('team', '<TeamReviews />')] },
  { id: 'contacts', title: 'Контакты и заявка', description: 'Форма заявки, бриф, телефоны и мессенджеры.', examples: [example('contacts', '<Contacts />')] },
  { id: 'footer', title: 'Подвал', description: 'Заключительная навигация и сведения об агентстве. Входит в Contacts.', examples: [example('footer', '<Footer />')] },
  { id: 'tasks', title: 'Задачи бизнеса', description: 'Список ситуаций и фотография; доступен зеркальный вариант со списком слева и фотографией справа.', examples: [example('tasks', '<BusinessTasks items={tasks} />', 'Фотография слева'), example('tasks-reversed', '<BusinessTasks reverse items={metrics} />', 'Список слева')] },
  { id: 'matrix', title: 'Матрица решений', description: 'Вопросы и пояснения к критериям выбора.', examples: [example('matrix', '<ServiceDecisionMatrix items={approach} />')] },
  { id: 'budget', title: 'Распределение бюджета', description: 'Принцип распределения и карточки критериев.', examples: [example('budget', '<BudgetCriteria items={budgetCriteria} />')] },
  { id: 'metrics', title: 'Метрики', description: 'Нумерованные показатели с анимацией при прокрутке.', examples: [example('metrics', '<Metrics items={metrics} />')] },
  { id: 'analytics', title: 'Витрина аналитики', description: 'Изображение интерфейса и описание аналитического продукта.', examples: [example('analytics', '<AnalyticsShowcase description="Все показатели проекта в одном кабинете." />')] },
  { id: 'timeline', title: 'Полноэкранный слайдер', description: 'Тёмный закреплённый блок с прокруткой по слайдам, индикатором прогресса, текстом слева и изображением справа.', examples: [example('timeline', '<StageTimeline id="scenarios" navLabel="Сценарии" items={scenarios}>…</StageTimeline>')] },
  { id: 'pricing', title: 'Стоимость', description: 'Статьи расходов или карточки тарифных пакетов.', examples: [example('pricing', '<Pricing items={pricing} extra={pricingExtra} />', 'Структура расходов'), example('package-pricing', '<PackagePricing items={packages} note="Условия уточняются в предложении." />', 'Тарифные пакеты')] },
  { id: 'faq', title: 'Частые вопросы', description: 'Раскрывающиеся ответы и ссылка для связи.', examples: [example('faq', '<Faq items={[{ q: "Как начать?", a: "Оставьте заявку." }]} />')] },
  { id: 'articles', title: 'Статьи', description: 'Основная публикация и дополнительные материалы.', examples: [example('articles', '<BlogArticles heading="Статьи" posts={blogPosts} />')] },
  { id: 'blog', title: 'SEO-статьи из Markdown', description: 'Подборка редакционных материалов страницы с данными из SEO-коллекции.', examples: [example('blog-md', '<BlogArticles heading="Материалы о SEO" posts={posts} />', 'SEO-продвижение')] },
  { id: 'certificates', title: 'Сертификаты', description: 'Подтверждения квалификации и партнёрства.', examples: [example('certificates', '<Certificates />')] },
];

export async function getLibrary() {
  const pilot = await getEntry('seo', 'seo-internet-magazinov');
  const seoPage = await getEntry('seo', 'seo-prodvizhenie');
  const services = await getCollection('services');
  const service = (id: string) => services.find(entry => entry.id === id)!;
  const performance = service('performance-marketing');
  const contextual = service('kontekstnaya-reklama');
  const targeted = service('targetirovannaya-reklama');
  const avito = service('prodvizhenie-na-avito');
  const ai = service('ai-optimizaciya');
  const find = (entry: typeof performance | typeof seoPage, type: ContentBlock['type']) => entry?.data.blocks.find(block => block.type === type);
  const hub = seoPage?.data.blocks.find(block => block.type === 'seo-hub');
  const bindings: Record<string, { block?: ContentBlock; entry: typeof performance | typeof seoPage }> = {
    'service-hero': { block: find(performance,'hero'), entry: performance },
    'contextual-hero': { block: find(contextual,'hero'), entry: contextual },
    'ai-optimization-hero': { block: find(ai,'hero'), entry: ai },
    channels: { block: find(performance,'directions'), entry: performance },
    cases: { block: find(performance,'cases'), entry: performance },
    tasks: { block: find(performance,'tasks'), entry: performance },
    'tasks-reversed': { block: hub?.type === 'seo-hub' ? seoHubBlocks(hub).find(block => block.type === 'tasks') : undefined, entry: seoPage },
    process: { block: find(contextual,'process'), entry: contextual },
    carousel: { block: find(contextual,'process') ? { ...find(contextual,'process')!, type: 'process', carousel: true } as ContentBlock : undefined, entry: contextual },
    expert: { block: find(performance,'expert'), entry: performance },
    matrix: { block: find(performance,'matrix'), entry: performance },
    budget: { block: find(contextual,'budget'), entry: contextual },
    metrics: { block: find(performance,'metrics'), entry: performance },
    analytics: { block: find(performance,'analytics'), entry: performance },
    timeline: { block: find(targeted,'timeline'), entry: targeted },
    pricing: { block: find(performance,'pricing'), entry: performance },
    'package-pricing': { block: find(contextual,'packages'), entry: contextual },
    faq: { block: find(performance,'faq'), entry: performance },
    articles: { block: find(performance,'blog'), entry: performance },
    certificates: { block: find(performance,'certificates'), entry: performance },
    'blog-md': { block: find(seoPage,'blog'), entry: seoPage },
    'seo-hub': { block: hub, entry: seoPage },
    'platform-cards': { block: find(targeted,'cards'), entry: targeted },
    'channel-fit': { block: find(avito,'channel-fit'), entry: avito },
  };
  const entries: Entry[] = [...library,
    { id: 'seo-hub', title: 'SEO-хаб', description: 'Составная SEO-секция использует общий PageBlocks для всех вложенных блоков.', examples: [example('seo-hub','<PageBlocks blocks={[block]} />','SEO-продвижение')] },
    { id: 'cards', title: 'Карточки площадок', description: 'ServiceCardGrid: пояснение, отдельный CTA каждой карточки и сквозной механизм повторного контакта.', examples: [example('platform-cards','<PageBlocks blocks={[block]} />','VK · MAX · Telegram')] },
    { id: 'channel-fit', title: 'Когда канал не подходит', description: 'Общая композиция ChannelFit для ограничений рекламного канала или SEO.', examples: [example('channel-fit','<PageBlocks blocks={[block]} />')] },
  ];
  return entries.map(entry => {
    const examples = entry.examples.map(ex => {
      const binding = bindings[ex.slug];
      if (!binding?.block || !binding.entry) return ex;
      return { ...ex, block: binding.block, source: binding.entry.filePath ?? binding.entry.id,
        sourceHref: `/services/${binding.entry.id}/`, code: JSON.stringify(binding.block,null,2) };
    });
    const mdType = entry.id === 'blog' ? 'blog' : entry.id;
    const contentEntry = ['seo-hub','blog','expert'].includes(entry.id) ? seoPage : pilot;
    const block = contentEntry?.data.blocks.find(item => item.type === mdType);
    if (block && contentEntry) examples.push({ label: 'Из Markdown', slug: `md-${mdType}`, block,
      source: contentEntry.filePath ?? contentEntry.id, sourceHref: `/services/${contentEntry.id}/`, code: JSON.stringify(block,null,2) });
    return { ...entry, examples };
  });
}
