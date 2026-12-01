import type { ContentBlock } from './schema';

const labels: Partial<Record<ContentBlock['type'], string>> = {
  tasks: 'Задачи', cases: 'Кейсы', faq: 'FAQ', contacts: 'Контакты', matrix: 'Подход',
  process: 'Процесс', directions: 'Направления', budget: 'Форматы', cards: 'Площадки',
  metrics: 'Метрики', timeline: 'Этапы', pricing: 'Стоимость', packages: 'Стоимость', blog: 'Статьи', team: 'Отзывы',
};
export function blockEntries(blocks: ContentBlock[]) {
  const counts = new Map<string, number>();
  return blocks.map(block => {
    const count = (counts.get(block.type) ?? 0) + 1; counts.set(block.type, count);
    return { block, id: block.id ?? (count === 1 ? block.type : `${block.type}-${count}`) };
  });
}
export function pageSections(blocks: ContentBlock[]) {
  return blockEntries(blocks).flatMap(({ block, id }) => {
    if (block.type === 'seo-hub') return [
      ['approach','Подход'],['work','Состав работ'],['measurement','Показатели'],['pricing','Стоимость'],['directions','Направления'],
    ].map(([key,label]) => ({ id: block.id ? `${id}-${key}` : key, label }));
    const label = block.navLabel === null ? undefined : block.navLabel ?? labels[block.type];
    return label ? [{ id, label }] : [];
  });
}
