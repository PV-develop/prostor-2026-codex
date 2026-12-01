import type { ContentBlock } from './schema';
import { childServicePages } from '../data/site-pages';

type SeoHub = Extract<ContentBlock, { type: 'seo-hub' }>;
/** The documented SEO composition delegates every section to the same block renderer. */
export function seoHubBlocks(block: SeoHub): ContentBlock[] {
  const id = (key: string) => block.id ? `${block.id}-${key}` : key;
  return [
    { type: 'matrix', id: id('approach'), navLabel: 'Подход', heading: 'Как строится работа и что видит клиент', accent: 'и что видит клиент', description: 'SEO — последовательная работа с сайтом, контентом и аналитикой. До начала фиксируем приоритеты, зоны ответственности и формат отчётности.', items: block.approach },
    { type: 'timeline', id: id('work'), navLabel: 'Состав работ', heading: 'Что делаем от аудита до аналитики', accent: 'от аудита до аналитики', description: 'Объём работ, количество страниц и исключения согласуем в предложении. Внутри месяца приоритеты могут меняться по данным и результатам внедрений.', items: block.work },
    { type: 'tasks', id: id('measurement'), navLabel: 'Показатели', reverse: true, heading: 'Согласовываем то, что считаем результатом', accent: 'то, что считаем результатом', description: 'Позиции и трафик помогают оценить видимость. Для связи SEO с обращениями и продажами нужны корректные цели и данные. Агентство отвечает за согласованные работы; ограничения сайта и обработки заявок фиксируем и обсуждаем совместно.', items: block.metrics.map(item => ({ title: item.title, description: item.description, note: item.required })), photo: { src: '/src/chips/analytics-dashboard-reference.jpg', alt: 'Пример панели с показателями SEO-продвижения' }, caption: 'Видимость · трафик · обращения', cta: { label: 'Согласовать показатели', href: '#contacts' } },
    { type: 'packages', id: id('pricing'), navLabel: 'Стоимость', heading: 'Сколько стоит SEO-продвижение', accent: 'SEO-продвижение', description: 'Подберём пакет по объёму задач и состоянию сайта. Стоимость дополнительных работ согласуем отдельно.', items: block.pricing.map(item => ({ name: item.name, budget: item.budget, price: item.price, detail: item.description })), note: 'Во всех пакетах есть исправление технических ошибок, ежедневная онлайн-отчётность и ежемесячный отчёт со встречей. Работу агентства показываем отдельно от дополнительных задач по контенту, дизайну, разработке и интеграциям; состав, период и обязательные платежи уточняем в предложении.', cta: { label: 'Рассчитать пакет', href: '#contacts' } },
    { type: 'directions', id: id('directions'), navLabel: 'Направления', heading: 'Выбираем направление под задачу', accent: 'под задачу', items: [...block.directions.map(item => ({ title: item.title, href: item.href, description: item.description, tags: item.label })), ...childServicePages('seo').map(({ title, href, description, tags }) => ({ title, href, description, tags }))] },
    { type: 'channel-fit', id: id('not-for'), heading: 'Когда SEO может быть не в приоритете', accent: 'не в приоритете', paragraphs: [block.notFor], cta: { label: 'Обсудить, подходит ли SEO', href: '#contacts' } },
  ];
}
