import { homeDirectionPages } from './site-pages';

export const directions = [
  ...homeDirectionPages(),
  {
    "title": "AI-продвижение",
    "description": "Повышать видимость компании и сайта в ответах нейросетей и ИИ-поиске",
    "tags": "GEO / AEO · Нейросети",
    "badge": "NEW",
  },
  {
    "title": "Управление репутацией",
    "description": "Работать с отзывами и информацией о компании, которые влияют на доверие и выбор клиента",
    "tags": "SERM · ORM · Аудит",
  },
  {
    "title": "Разработка и дизайн",
    "description": "Создать или улучшить сайт на любой CMS: структура, дизайн, функциональность и удобство",
    "tags": "Сайты · UX/UI · Поддержка",
  }
];
